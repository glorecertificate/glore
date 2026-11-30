'use client'

import { useTranslations } from 'next-intl'

import {
  BanIcon,
  EllipsisIcon,
  EyeIcon,
  PencilIcon,
  ShieldUserIcon,
  UserIcon,
  UserRoundCheckIcon,
} from '@/components/icons/registry'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { type AdminUserRow, PLATFORM_ROLES, type PlatformRole, isBanActive } from '@/db/queries/admin-user'
import { type Icon } from '@/lib/types'

import { userLabel } from './utils'

const ROLE_ICONS = {
  admin: ShieldUserIcon,
  editor: PencilIcon,
  user: UserIcon,
} as const satisfies Record<PlatformRole, Icon>

export const UserActions = ({
  busy,
  onBan,
  onImpersonate,
  onRole,
  onUnban,
  user,
}: {
  busy: boolean
  onBan: (user: AdminUserRow) => void
  onImpersonate: (user: AdminUserRow) => void
  onRole: (user: AdminUserRow, role: PlatformRole) => void
  onUnban: (user: AdminUserRow) => void
  user: AdminUserRow
}) => {
  const t = useTranslations('Admin.users')
  const banned = isBanActive(user)
  const isAdmin = user.platformRole === 'admin'
  const canImpersonate = !(isAdmin || banned) && Boolean(user.onboardedAt)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label={`${t('actions')}: ${userLabel(user)}`} disabled={busy} size="icon" variant="ghost">
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {PLATFORM_ROLES.flatMap(role => {
          if (role === user.platformRole) return []
          const RoleIcon = ROLE_ICONS[role]
          return [
            <DropdownMenuItem key={role} onSelect={() => onRole(user, role)}>
              <RoleIcon />
              {t('makeRole', { role: t(`role_${role}`) })}
            </DropdownMenuItem>,
          ]
        })}
        <DropdownMenuSeparator />
        {canImpersonate && (
          <DropdownMenuItem onSelect={() => onImpersonate(user)}>
            <EyeIcon />
            {t('impersonate')}
          </DropdownMenuItem>
        )}
        {banned && (
          <DropdownMenuItem onSelect={() => onUnban(user)}>
            <UserRoundCheckIcon />
            {t('unban')}
          </DropdownMenuItem>
        )}
        {!(banned || isAdmin) && (
          <DropdownMenuItem onSelect={() => onBan(user)} variant="destructive">
            <BanIcon />
            {t('ban')}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
