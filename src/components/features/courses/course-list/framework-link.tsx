'use client'

import { useTranslations } from 'next-intl'

import { LayersIcon } from '@/components/icons/registry'
import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'

export const CourseListFrameworkLink = () => {
  const t = useTranslations('Learning.editor')

  return (
    <Button asChild variant="band-secondary">
      <Link href="/courses/skills">
        <LayersIcon />
        {t('frameworkLink')}
      </Link>
    </Button>
  )
}
