'use client'

import dynamic from 'next/dynamic'

import { useTranslations } from 'next-intl'

import { type CourseSettingsValues } from '@/components/features/courses/course-editor/settings'
import { FilePlusCornerIcon, SettingsIcon } from '@/components/icons/registry'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from '@/components/ui/toast'
import { type Course } from '@/db/queries/course'
import { useProgressRouter } from '@/hooks/use-progress-router'

const CourseSettings = dynamic(
  async () => (await import('@/components/features/courses/course-editor/settings')).CourseSettings,
  { loading: () => <LoadingFallback className="h-96" /> }
)

export const CourseDialog = ({
  children,
  course,
  onOpenChange,
  onSuccess,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  course?: CourseSettingsValues
  onSuccess?: (course: Course) => void
}) => {
  const { push } = useProgressRouter()
  const t = useTranslations('CourseCommon')

  const isEdit = !!course
  const DialogIcon = isEdit ? SettingsIcon : FilePlusCornerIcon
  const title = isEdit ? t('settings') : t('newCourse')
  const description = isEdit ? t('courseSettingsDescription') : t('newCourseDescription')

  const handleSuccess = (updated: Course) => {
    onOpenChange?.(false)
    if (isEdit) {
      toast.success(t('courseSettingsUpdated'))
      onSuccess?.(updated)
      return
    }
    push(`/courses/${updated.slug}`, { transitionTypes: ['course-created'] })
    onSuccess?.(updated)
  }

  return (
    <Dialog onOpenChange={onOpenChange} {...props}>
      {children}
      <DialogContent
        onCloseAutoFocus={e => e.preventDefault()}
        className="max-h-[90svh] gap-6 overflow-y-auto p-8"
        size="lg"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DialogIcon className="size-5" />
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CourseSettings
          course={course}
          onError={() => {
            toast.error(isEdit ? t('courseUpdateFailed') : t('courseCreationFailed'))
          }}
          onSuccess={handleSuccess}
        />
      </DialogContent>
    </Dialog>
  )
}
