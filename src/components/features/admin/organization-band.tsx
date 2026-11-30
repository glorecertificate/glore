'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'

import { useFormatter, useTranslations } from 'next-intl'

import { CalendarIcon, EllipsisIcon, MailIcon, MapPinIcon } from '@/components/icons/registry'
import { Button } from '@/components/ui/button'
import { countryCodeToFlag } from '@/components/ui/country-select'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { StatusBadge } from '@/components/ui/status-badge'
import { useCountryName } from '@/hooks/use-country-name'

import { OrganizationReviewActions } from './organization-review-actions'

const STATUS = {
  active: { label: 'statusActive', tone: 'success' },
  pending: { label: 'statusPending', tone: 'warning' },
  rejected: { label: 'statusRejected', tone: 'danger' },
} as const

export type AdminOrganizationStatus = keyof typeof STATUS

interface AdminOrganizationBandOrganization {
  city: string
  country: string | null
  createdAt: string
  email: string
}

export const AdminOrganizationBandMeta = ({
  organization,
  status,
}: {
  organization: AdminOrganizationBandOrganization
  status: AdminOrganizationStatus
}) => {
  const { dateTime } = useFormatter()
  const t = useTranslations('Admin.organizations')
  const translateCountry = useCountryName()
  const { label, tone } = STATUS[status]

  const country =
    organization.country && `${translateCountry(organization.country)} ${countryCodeToFlag(organization.country)}`
  const location = [organization.city, country].filter(Boolean).join(', ')

  return (
    <span className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      <StatusBadge tone={tone}>{t(label)}</StatusBadge>
      {location && (
        <span className="flex items-center gap-1.5">
          <MapPinIcon className="shrink-0" />
          {location}
        </span>
      )}
      <span className="flex min-w-0 items-center gap-1.5">
        <MailIcon className="shrink-0" />
        <span className="truncate">{organization.email}</span>
      </span>
      <span className="flex items-center gap-1.5">
        <CalendarIcon className="shrink-0" />
        {dateTime(new Date(organization.createdAt), { dateStyle: 'long' })}
      </span>
    </span>
  )
}

export const AdminOrganizationBandActions = ({ id, name }: { id: number; name: string }) => {
  const { refresh } = useRouter()

  return <OrganizationReviewActions id={id} name={name} onReviewed={() => startTransition(() => refresh())} />
}

export const AdminOrganizationBandMenu = ({ email }: { email: string }) => {
  const t = useTranslations('Admin.organizations')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label={t('moreOptions')} size="icon" variant="band-secondary">
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <a href={`mailto:${email}`}>
            <MailIcon />
            {t('emailOrg')}
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
