'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { correctCertificate } from '@/actions/certificates/correction'
import { ExperienceFields, TaskFields } from '@/components/features/certificates/experience-fields'
import { FieldError } from '@/components/features/certificates/field-error'
import {
  type CorrectionFormValues,
  MAX_CERTIFICATE_TASKS,
  correctionFormSchema,
} from '@/components/features/certificates/schemas'
import { Banner } from '@/components/ui/banner'
import { Button } from '@/components/ui/button'
import { CountrySelect } from '@/components/ui/country-select'
import { DatePicker } from '@/components/ui/date-picker'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from '@/components/ui/toast'
import { type Certificate } from '@/db/queries/certificate'
import { useActionError } from '@/hooks/use-action-error'
import { useFormDisabled } from '@/hooks/use-form-disabled'

const ERROR_KEYS: Record<string, 'correctActivityError' | 'correctConflict' | 'correctUnchanged'> = {
  ACTIVITY_TOO_SHORT: 'correctActivityError',
  CONFLICT: 'correctConflict',
  INVALID_INPUT: 'correctUnchanged',
}

const defaultsOf = (certificate: Certificate): CorrectionFormValues => {
  const holder = certificate.snapshot?.holder
  const activity = certificate.snapshot?.activity
  return {
    activityDuration: activity?.duration ?? certificate.activityDuration,
    activityEndDate: activity?.endDate ?? certificate.activityEndDate,
    activityLocation: activity?.location ?? certificate.activityLocation,
    activityStartDate: activity?.startDate ?? certificate.activityStartDate,
    birthPlace: holder?.birthPlace ?? '',
    birthday: holder?.birthday ?? '',
    firstName: holder?.firstName ?? '',
    lastName: holder?.lastName ?? '',
    nationality: holder?.nationality ?? '',
    reason: '',
    tasks: (activity?.tasks ?? certificate.tasks).map(text => ({ text })),
  }
}

export const CorrectCertificateDialog = ({
  certificate,
  onOpenChange,
  open,
}: {
  certificate: Certificate
  onOpenChange: (open: boolean) => void
  open: boolean
}) => {
  const t = useTranslations('CertificateDetail')
  const tWizard = useTranslations('CertificateWizard')
  const actionError = useActionError()
  const { refresh } = useRouter()
  const [pending, startTransition] = useTransition()

  const form = useForm<CorrectionFormValues>({
    defaultValues: defaultsOf(certificate),
    mode: 'onTouched',
    resolver: zodResolver(correctionFormSchema),
  })
  const disabled = useFormDisabled(form.control)

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset(defaultsOf(certificate))
    onOpenChange(next)
  }

  const submit = (values: CorrectionFormValues) =>
    startTransition(async () => {
      const { data, error } = await correctCertificate(certificate.id, {
        activityDuration: values.activityDuration,
        activityEndDate: values.activityEndDate,
        activityLocation: values.activityLocation,
        activityStartDate: values.activityStartDate,
        birthPlace: values.birthPlace || null,
        birthday: values.birthday || null,
        firstName: values.firstName,
        lastName: values.lastName || null,
        nationality: values.nationality || null,
        reason: values.reason,
        tasks: values.tasks.map(({ text }) => text),
      })
      if (error) {
        const key = ERROR_KEYS[error.code ?? '']
        return void toast.error(actionError(error, key ? t(key) : t('correctError')))
      }
      toast.success(t('corrected', { version: data.version }))
      onOpenChange(false)
      form.reset({ ...form.getValues(), reason: '' })
      return refresh()
    })

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('correctTitle')}</DialogTitle>
          <DialogDescription>{t('correctDescription')}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            className="flex min-w-0 flex-col gap-6"
            id="correct-certificate"
            method="post"
            noValidate
            onSubmit={form.handleSubmit(submit)}
          >
            <Banner>
              <p>{t('correctLocked')}</p>
            </Banner>

            {/* Holder */}
            <section aria-labelledby="correct-holder" className="flex flex-col gap-4">
              <h3 className="text-sm font-medium" id="correct-holder">
                {t('correctHolder')}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('correctFirstName')}</FormLabel>
                      <FormControl>
                        <Input autoComplete="off" {...field} />
                      </FormControl>
                      <FieldError />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tWizard('lastName')}</FormLabel>
                      <FormControl>
                        <Input autoComplete="off" {...field} />
                      </FormControl>
                      <FieldError />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthday"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tWizard('birthday')}</FormLabel>
                      <DatePicker onBlur={field.onBlur} onChange={field.onChange} value={field.value} />
                      <FieldError />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthPlace"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tWizard('birthPlace')}</FormLabel>
                      <FormControl>
                        <Input autoComplete="off" {...field} />
                      </FormControl>
                      <FieldError />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nationality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tWizard('nationality')}</FormLabel>
                      <FormControl>
                        <CountrySelect onChange={field.onChange} value={field.value} />
                      </FormControl>
                      <FieldError />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* Volunteering */}
            <section aria-labelledby="correct-activity" className="flex flex-col gap-4">
              <h3 className="text-sm font-medium" id="correct-activity">
                {t('correctActivity')}
              </h3>
              <ExperienceFields />
            </section>

            <TaskFields description={t('correctTasksDescription', { max: MAX_CERTIFICATE_TASKS })} />

            {/* Reason */}
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('correctReason')}</FormLabel>
                  <FormControl>
                    <Textarea maxLength={2000} placeholder={t('correctReasonPlaceholder')} {...field} />
                  </FormControl>
                  <p className="text-xs text-muted-foreground">{t('correctReasonHint')}</p>
                  <FieldError />
                </FormItem>
              )}
            />
          </form>
        </Form>
        <DialogFooter className="sticky -bottom-6 -mx-6 -mb-6 border-t bg-background px-6 py-4">
          <Button onClick={() => handleOpenChange(false)} type="button" variant="outline">
            {t('cancel')}
          </Button>
          <Button
            disabled={disabled}
            form="correct-certificate"
            loading={pending}
            loadingText={t('correcting')}
            type="submit"
          >
            {t('correctConfirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
