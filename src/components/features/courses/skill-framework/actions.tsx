'use client'

import { useTranslations } from 'next-intl'

import { SkillGroupDialog } from '@/components/features/courses/skill-framework/group-dialog'
import { PlusIcon } from '@/components/icons/registry'
import { Button } from '@/components/ui/button'

export const SkillFrameworkActions = () => {
  const t = useTranslations('Learning.framework')

  return (
    <SkillGroupDialog>
      <Button variant="band">
        <PlusIcon className="size-4" />
        {t('addGroup')}
      </Button>
    </SkillGroupDialog>
  )
}
