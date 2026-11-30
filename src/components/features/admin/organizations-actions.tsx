'use client'

import { useTranslations } from 'next-intl'

import { ChevronDownIcon, PlusIcon, UserPlusIcon } from '@/components/icons/registry'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

import { useAdminDialog } from './dialog-provider'

export const AdminOrganizationsActions = () => {
  const t = useTranslations('Admin.organizations')
  const { open } = useAdminDialog()

  return (
    <ButtonGroup>
      <Button onClick={() => open('create')} variant="band">
        <PlusIcon />
        {t('createOrg')}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-label={t('moreOptions')} size="icon" variant="band">
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => open('invite')}>
            <UserPlusIcon />
            {t('inviteOrg')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
