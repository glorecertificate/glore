'use client'

import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { createContext, startTransition, use, useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'

import { inviteOrganizationMembers } from '@/actions/organizations/invitations'
import { UserPlusIcon } from '@/components/icons/registry'
import { useI18n } from '@/components/providers/i18n'
import { Button } from '@/components/ui/button'
import { useReturnFocus } from '@/hooks/use-return-focus'
import { whenIdle } from '@/lib/prefetch'

import { MANAGEABLE_MEMBER_ROLES, REPRESENTATIVE_INVITE_ROLES } from './utils'

const loadInviteDialog = async () => (await import('./invite-dialog')).InviteMemberDialog

const InviteMemberDialog = dynamic(loadInviteDialog, { loading: () => null, ssr: false })

const OrganizationInviteContext = createContext<{ open: () => void; preload: () => void } | null>(null)

export const OrganizationInviteHost = ({
  children,
  isOrgAdmin,
  organizationId,
}: {
  children: React.ReactNode
  isOrgAdmin: boolean
  organizationId?: number
}) => {
  const { refresh } = useRouter()
  const { locale } = useI18n()
  const { remember, restore } = useReturnFocus()
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false)
  const allowedRoles = isOrgAdmin ? [...MANAGEABLE_MEMBER_ROLES] : [...REPRESENTATIVE_INVITE_ROLES]

  useEffect(() => whenIdle(() => void loadInviteDialog()), [])

  const openDialog = () => {
    remember()
    setUsed(true)
    setOpen(true)
  }

  return (
    <OrganizationInviteContext value={{ open: openDialog, preload: () => void loadInviteDialog() }}>
      {children}
      {used && (
        <InviteMemberDialog
          allowedRoles={allowedRoles}
          defaultLocale={locale}
          onCloseAutoFocus={event => restore(event)}
          onInvite={input => inviteOrganizationMembers(input, organizationId)}
          onOpenChange={setOpen}
          onSent={() => startTransition(() => refresh())}
          open={open}
        />
      )}
    </OrganizationInviteContext>
  )
}

export const OrganizationInviteButton = () => {
  const t = useTranslations('Organization')
  const invite = use(OrganizationInviteContext)

  return (
    <Button
      className="shrink-0 max-sm:w-9 max-sm:px-0 max-sm:has-[>svg]:px-0"
      onClick={() => invite?.open()}
      onFocus={() => invite?.preload()}
      onPointerEnter={() => invite?.preload()}
      variant="band"
    >
      <UserPlusIcon />
      <span className="max-sm:sr-only">{t('inviteMember')}</span>
    </Button>
  )
}
