'use client'

import { useTranslations } from 'next-intl'

import { UserPlusIcon } from '@/components/icons/registry'
import { Button } from '@/components/ui/button'

import { useAdminDialog } from './dialog-provider'

export const AdminTeamActions = () => {
  const t = useTranslations('Admin.team')
  const { open } = useAdminDialog()

  return (
    <Button onClick={() => open('invite')} variant="band">
      <UserPlusIcon />
      {t('inviteMember')}
    </Button>
  )
}
