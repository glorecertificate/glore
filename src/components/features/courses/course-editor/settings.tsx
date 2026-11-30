'use client'

import { useEffect, useId, useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { type Locale, useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { checkSlugAvailable } from '@/actions/courses/management'
import { useCourses } from '@/components/features/courses/context'
import { courseIconVariants } from '@/components/features/courses/course-list/icon-variants'
import { GroupFieldTranslate } from '@/components/features/courses/skill-framework/group-field-translate'
import { GroupLanguageTabs } from '@/components/features/courses/skill-framework/group-language-tabs'
import { LucideIcon } from '@/components/icons/lucide'
import { CircleCheckIcon, Link2Icon, LoaderCircleIcon, XIcon } from '@/components/icons/registry'
import { useI18n } from '@/components/providers/i18n'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { IconPicker } from '@/components/ui/icon-picker'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { queryError } from '@/db/helpers'
import { COURSE_SLUG_MIN_LENGTH, COURSE_TYPES, type Course, type CourseSummary } from '@/db/queries/course'
import { OUTCOMES_MAX, parseOutcomesText, sanitizeOutcomes } from '@/db/queries/course-editing'
import { useDebounce } from '@/hooks/use-debounce'
import { SLUG_REGEX } from '@/lib/constants'
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n'
import { hasText } from '@/lib/translate'
import { type IconName } from '@/lib/types'
import { cn } from '@/lib/utils'

const COURSE_PATH_PREFIX = '/courses/'

const courseSettingsSchema = z.object({
  icon: z.string().nullable(),
  outcomes: z.record(z.enum(LOCALES), z.string()),
  type: z.enum(COURSE_TYPES),
  skillGroupId: z.number().nullable(),
  slug: z.string(),
})

const onSlugChange = (onChange: (slug: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const { value } = e.target
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9-]/gu, '-')
    .replace(/-+/gu, '-')
  onChange(slug)
}

export interface CourseSettingsValues extends Pick<
  CourseSummary,
  'icon' | 'id' | 'outcomes' | 'skillGroup' | 'slug' | 'type'
> {}

export const CourseSettings = ({
  className,
  course,
  onError,
  onSuccess,
  ...props
}: Omit<React.ComponentProps<'form'>, 'onError' | 'onSubmit'> & {
  course?: CourseSettingsValues
  onError?: (error: { code: string; message: string }) => void
  onSuccess?: (course: Course) => void
}) => {
  const { skillGroups, createCourse, updateCourse } = useCourses()

  const { localize } = useI18n()
  const t = useTranslations('CourseEditor')
  const tCommon = useTranslations('CourseCommon')
  const tEditor = useTranslations('Learning.editor')

  const formSchema = courseSettingsSchema.extend({
    slug: courseSettingsSchema.shape.slug
      .regex(SLUG_REGEX, t('invalidSlugFormat'))
      .min(COURSE_SLUG_MIN_LENGTH, t('courseSlugTooShort', { min: String(COURSE_SLUG_MIN_LENGTH) })),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      icon: course?.icon ?? null,
      outcomes: LOCALES.reduce(
        (outcomes, locale) => ({ ...outcomes, [locale]: (course?.outcomes?.[locale] ?? []).join('\n') }),
        {} as Record<(typeof LOCALES)[number], string>
      ),
      type: course?.type ?? 'intro',
      skillGroupId: course?.skillGroup?.id ?? null,
      slug: course?.slug ?? '',
    },
  })
  form.watch()

  const slugValue = form.getValues('slug')
  const debouncedSlug = useDebounce(slugValue, 500)
  const [slugStatus, setSlugStatus] = useState<'available' | 'checking' | 'idle' | 'taken'>('idle')

  useEffect(() => {
    if (
      !debouncedSlug ||
      debouncedSlug.length < COURSE_SLUG_MIN_LENGTH ||
      !SLUG_REGEX.test(debouncedSlug) ||
      course?.slug === debouncedSlug
    ) {
      setSlugStatus('idle')
      return
    }

    let cancelled = false
    setSlugStatus('checking')

    const doCheck = async () => {
      try {
        const available = await checkSlugAvailable(debouncedSlug, course?.id)
        if (cancelled) return
        setSlugStatus(available ? 'available' : 'taken')
        if (!available) {
          form.setError('slug', { message: t('courseSlugTaken') })
        }
      } catch {
        if (!cancelled) setSlugStatus('idle')
      }
    }

    void doCheck()

    return () => {
      cancelled = true
    }
  }, [course?.id, course?.slug, debouncedSlug, form, t])

  const slugId = useId()
  const outcomesId = useId()
  const [outcomesLanguage, setOutcomesLanguage] = useState<Locale>(DEFAULT_LOCALE)
  const [translatingOutcomes, setTranslatingOutcomes] = useState(false)
  const outcomeValues = form.getValues('outcomes')
  const outcomesStatus = Object.fromEntries(
    LOCALES.map(locale => [
      locale,
      { complete: hasText(outcomeValues[locale]), hasUpdates: Boolean(form.formState.dirtyFields.outcomes?.[locale]) },
    ])
  )

  const applyOutcomes = (_field: string, locale: Locale, value: string, seen: string) => {
    const current = form.getValues(`outcomes.${locale}`)
    if (hasText(current) && current !== seen) return
    form.setValue(`outcomes.${locale}`, value, { shouldDirty: true, shouldValidate: true })
  }
  const isIntro = form.getValues('type') === 'intro'
  const errors = Object.values(form.formState.errors).flatMap(error => (error.message ? [error.message] : []))

  const { isValid, isDirty, isSubmitting } = form.formState
  const disabled =
    !(isValid && isDirty) || isSubmitting || (form.getValues('type') === 'skill' && !form.getValues('skillGroupId'))

  const submitMessage = (() => {
    if (course && !form.formState.isDirty) return t('noChangesToSave')
    if (form.formState.isSubmitting) return course ? t('savingChange') : t('creatingCourse')
    return course ? t('saveChanges') : tCommon('createCourse')
  })()

  const onSubmit = async (schema: z.infer<typeof formSchema>) => {
    try {
      const payload = {
        ...schema,
        outcomes: sanitizeOutcomes(
          LOCALES.reduce(
            (outcomes, locale) => ({ ...outcomes, [locale]: parseOutcomesText(schema.outcomes[locale]) }),
            {}
          )
        ),
      }
      const { data, error } = course ? await updateCourse(course.id, payload) : await createCourse(payload)
      if (error) {
        if (error.code === 'CONFLICT') {
          form.setError('slug', { message: t('courseSlugTaken') })
          form.setFocus('slug')
          return
        }
        onError?.(error)
        return
      }
      if (data) onSuccess?.(data)
    } catch (e) {
      const error = queryError(e)
      console.error(error.code)
    }
  }

  return (
    <Form {...form}>
      <form className={cn('grid gap-10', className)} method="post" onSubmit={form.handleSubmit(onSubmit)} {...props}>
        <div className="space-y-6">
          <FormField
            control={form.control}
            name="icon"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <div className="flex flex-col gap-y-1">
                  <FormLabel>{t('icon')}</FormLabel>
                  <FormDescription>{t('iconDescription')}</FormDescription>
                </div>
                <div className="flex items-center gap-2">
                  <IconPicker value={field.value as IconName} onValueChange={icon => field.onChange(icon)}>
                    <Button className="w-fit font-normal" type="button" variant="outline">
                      {field.value && (
                        <div>
                          <LucideIcon
                            className={cn('size-4', courseIconVariants({ type: form.getValues('type') }))}
                            name={field.value as IconName}
                          />
                        </div>
                      )}
                      <span className="transition-colors duration-100">
                        {field.value ? tCommon('updateIcon') : t('iconPlaceholder')}
                      </span>
                    </Button>
                  </IconPicker>
                  {field.value && (
                    <Button
                      aria-label={t('removeIcon')}
                      className="text-muted-foreground transition-colors hover:text-destructive-text"
                      size="icon-xs"
                      type="button"
                      variant="ghost"
                      onClick={() => form.setValue('icon', null, { shouldDirty: true })}
                    >
                      <XIcon className="size-3.5" />
                    </Button>
                  )}
                </div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <div className="flex flex-col gap-y-1">
                  <FormLabel>{tCommon('courseType')}</FormLabel>
                  <FormDescription>{t('courseTypeDescription')}</FormDescription>
                </div>
                <div className="space-y-1.5">
                  <Tabs
                    onValueChange={(value: string) => {
                      form.setValue('skillGroupId', null)
                      field.onChange(value)
                    }}
                    {...field}
                  >
                    <TabsList className="grid min-w-1/3 grid-cols-3">
                      {COURSE_TYPES.map(type => (
                        <TabsTrigger key={type} size="sm" value={type}>
                          {tCommon(`courseType-${type}`)}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                  <p className="text-xs text-muted-foreground">
                    {t(`courseTypeDescription-${form.getValues('type')}`)}
                  </p>
                </div>
              </FormItem>
            )}
          />
          {form.getValues('type') === 'skill' && (
            <FormField
              control={form.control}
              name="skillGroupId"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <div className="flex flex-col gap-y-1">
                    <FormLabel>{tCommon('skillGroup')}</FormLabel>
                    <FormDescription>{t('skillGroupDescription')}</FormDescription>
                  </div>
                  <Select
                    onValueChange={value => form.setValue('skillGroupId', value ? Number(value) : null)}
                    value={field.value ? String(field.value) : ''}
                  >
                    <SelectTrigger className="w-fit" disabled={isIntro}>
                      <SelectValue placeholder={t('selectSkillGroup')} />
                    </SelectTrigger>
                    <SelectContent>
                      {skillGroups.map(group => (
                        <SelectItem key={group.id} value={group.id.toString()}>
                          {localize(group.name)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
          )}
          <FormField
            control={form.control}
            name="slug"
            render={({ field: { onChange, ...field } }) => (
              <FormItem className="space-y-1">
                <div className="flex flex-col gap-y-1">
                  <Label htmlFor={slugId}>{t('courseSlug')}</Label>
                  <FormDescription>{t('courseSlugDescription')}</FormDescription>
                </div>
                <div className="space-y-1.5">
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText className="gap-0 font-mono text-sm text-muted-foreground pointer-coarse:text-base">
                        <span className="max-sm:hidden">{window.location.origin}</span>
                        <span>{COURSE_PATH_PREFIX}</span>
                      </InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                      className="pl-0.5! font-mono text-sm pointer-coarse:text-base"
                      disabled={form.formState.isSubmitting}
                      id={slugId}
                      onChange={onSlugChange(onChange)}
                      {...field}
                    />
                    <InputGroupAddon align="inline-end">
                      {slugStatus === 'checking' ? (
                        <LoaderCircleIcon className="animate-spin text-muted-foreground" />
                      ) : slugStatus === 'available' ? (
                        <CircleCheckIcon className="text-success-text" />
                      ) : (
                        <Link2Icon className="cursor-default" />
                      )}
                    </InputGroupAddon>
                  </InputGroup>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <div className="space-y-3">
            <div className="flex flex-col gap-y-1">
              <Label htmlFor={outcomesId}>{tEditor('outcomesLabel')}</Label>
              <FormDescription>{tEditor('outcomesDescription', { max: OUTCOMES_MAX })}</FormDescription>
            </div>
            <Tabs
              className="gap-3"
              onValueChange={value => setOutcomesLanguage(value as Locale)}
              value={outcomesLanguage}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <GroupLanguageTabs className="max-sm:w-full" status={outcomesStatus} />
                <GroupFieldTranslate
                  field="outcomes"
                  language={outcomesLanguage}
                  onApply={applyOutcomes}
                  onRunningChange={setTranslatingOutcomes}
                  values={outcomeValues}
                />
              </div>
              <FormField
                control={form.control}
                key={outcomesLanguage}
                name={`outcomes.${outcomesLanguage}`}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        aria-busy={translatingOutcomes}
                        className="min-h-24 resize-none"
                        id={outcomesId}
                        onBlur={field.onBlur}
                        onChange={field.onChange}
                        placeholder={tEditor('outcomesPlaceholder')}
                        readOnly={translatingOutcomes}
                        value={field.value}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </Tabs>
          </div>
        </div>
        <div className="sticky -bottom-8 -mx-8 -mb-8 flex flex-col gap-2 border-t bg-background px-8 py-4">
          {(errors.length > 0 || !(isIntro || form.getValues('skillGroupId'))) && (
            <output className="flex flex-col gap-0.5 text-sm text-muted-foreground">
              {errors.length > 0
                ? errors.map(error => <p key={error}>{error}</p>)
                : !(isIntro || form.getValues('skillGroupId')) && <p>{t('selectSkillGroupToSave')}</p>}
            </output>
          )}
          <Button
            className="w-full [&_svg]:size-4"
            disabled={disabled}
            effect="gooeyLeft"
            loading={form.formState.isSubmitting}
            type="submit"
            variant="brand"
          >
            {submitMessage}
          </Button>
        </div>
      </form>
    </Form>
  )
}
