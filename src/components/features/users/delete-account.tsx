'use client'

import Link from 'next/link'
import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { deleteAccount, getDeletionBlockers } from '@/actions/account/delete'
import { ImpersonationLockNote } from '@/components/features/admin/impersonation-lock-note'
import { SettingsSection } from '@/components/features/users/settings-section'
import { TriangleAlertIcon } from '@/components/icons/registry'
import { useSession } from '@/components/providers/session'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Banner } from '@/components/ui/banner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { toast } from '@/components/ui/toast'
import { useActionError } from '@/hooks/use-action-error'
import { usePoll } from '@/hooks/use-poll'

const REFRESH_INTERVAL = 5 * 60_000

export const DeleteAccount = () => {
  const { impersonating, user } = useSession()
  const t = useTranslations('Users')
  const actionError = useActionError()
  const [open, setOpen] = useState(false)
  const { data } = usePoll(getDeletionBlockers, { interval: REFRESH_INTERVAL })

  const blockers = data?.data?.blockers ?? []
  const passwordRequired = data?.data?.passwordRequired ?? true

  const schema = z.object({
    confirmation: z.string(),
    password: passwordRequired ? z.string().min(1, { message: t('deleteAccountPasswordRequired') }) : z.string(),
  })

  const form = useForm<z.infer<typeof schema>>({
    defaultValues: { confirmation: '', password: '' },
    mode: 'onTouched',
    resolver: zodResolver(schema),
  })

  const deleting = form.formState.isSubmitting
  const matches = form.watch('confirmation').trim().toLowerCase() === user.email.toLowerCase()
  const filled = !passwordRequired || form.watch('password').length > 0

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    form.reset()
  }

  const onSubmit = async (values: z.infer<typeof schema>) => {
    const result = await deleteAccount(values.confirmation, values.password)
    if (!result?.error) return
    if (result.error.code === 'INVALID_PASSWORD') {
      form.setError('password', { message: t('deleteAccountPasswordIncorrect') })
      return
    }
    toast.error(
      result.error.code === 'SOLE_ORG_ADMIN'
        ? t('deleteAccountBlockedAdmin')
        : actionError(result.error, t('deleteAccountError'))
    )
  }

  const handleDelete = (event: React.MouseEvent) => {
    event.preventDefault()
    void form.handleSubmit(onSubmit)()
  }

  return (
    <SettingsSection description={t('dangerZoneDescription')} title={t('dangerZone')}>
      <AlertDialog onOpenChange={handleOpenChange} open={open}>
        <Card className="border-danger-border bg-danger-subtle">
          <CardHeader>
            <CardTitle className="type-heading text-danger-text">{t('deleteAccountTitle')}</CardTitle>
            <CardDescription className="text-danger-text">{t('deleteAccountDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ImpersonationLockNote />
            {blockers.length > 0 && (
              <Banner data-testid="delete-blocked" className="bg-transparent" role="alert" variant="destructive">
                <div className="space-y-1">
                  <p className="flex items-center gap-1 font-medium text-danger-text">
                    <TriangleAlertIcon className="size-4" />
                    {t('deleteAccountTransferTitle')}
                  </p>
                  <p className="text-danger-text">
                    {t('deleteAccountTransferDescription', {
                      organizations: blockers.map(({ name }) => name).join(', '),
                    })}
                  </p>
                  <Link className="text-danger-text underline underline-offset-4" href="/organization?tab=settings">
                    {t('deleteAccountTransferLink')}
                  </Link>
                </div>
              </Banner>
            )}
            <AlertDialogTrigger asChild>
              <Button disabled={blockers.length > 0 || impersonating} type="button" variant="destructive">
                {t('deleteAccount')}
              </Button>
            </AlertDialogTrigger>
          </CardContent>
        </Card>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteAccountConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('deleteAccountConfirmDescription')}</AlertDialogDescription>
          </AlertDialogHeader>
          <Form {...form}>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="confirmation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('deleteAccountConfirmLabel', { email: user.email })}</FormLabel>
                    <FormControl>
                      <Input autoComplete="off" disabled={deleting} {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              {passwordRequired && (
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('deleteAccountPasswordLabel')}</FormLabel>
                      <FormControl>
                        <PasswordInput
                          autoComplete="current-password"
                          disabled={deleting}
                          placeholder={t('deleteAccountPasswordPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>
          </Form>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction
              disabled={!matches || !filled}
              loading={deleting}
              loadingText={t('deleting')}
              onClick={handleDelete}
              variant="destructive"
            >
              {t('deleteAccount')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SettingsSection>
  )
}
