'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { AgeBadge } from '@/components/features/certificates/age-badge'
import { type OrgTutor } from '@/components/features/certificates/certificate-reviewer'
import { CertificateRowActions } from '@/components/features/certificates/certificate-row-actions'
import { CertificateStatusBadge } from '@/components/features/certificates/certificate-status-badge'
import { ageTone, daysBetween } from '@/components/features/certificates/rules'
import { CERTIFICATE_STATUS } from '@/components/features/certificates/status'
import { AwardIcon, ClockIcon, PencilIcon, SendIcon } from '@/components/icons/registry'
import { useI18n } from '@/components/providers/i18n'
import { DataTable } from '@/components/ui/data-table'
import { FilterBar } from '@/components/ui/filter-bar'
import { SearchInput } from '@/components/ui/search'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatCard } from '@/components/ui/stat-card'
import { type Certificate, type CertificateStatus } from '@/db/queries/certificate'
import { useReveal } from '@/hooks/use-reveal'
import { SHORTCUTS } from '@/lib/shortcuts'
import { cn, fullName } from '@/lib/utils'

const ALL = 'all'
const NO_REVIEWER = 'none'

const STATUSES = [
  'submitted',
  'in_review',
  'changes_requested',
  'approved',
  'rejected',
  'withdrawn',
  'revoked',
] as const satisfies CertificateStatus[]

const PIPELINE = ['submitted', 'in_review', 'changes_requested', 'approved'] as const

const holderName = (certificate: Certificate) => (certificate.holder ? fullName(certificate.holder) : '')

export const OrganizationCertificates = ({
  certificates,
  loading = false,
  onChanged,
  tutors,
}: {
  certificates: Certificate[]
  loading?: boolean
  onChanged?: () => void
  tutors: OrgTutor[]
}) => {
  const t = useTranslations('CertificateOrg')
  const tCredential = useTranslations('CertificateCredential')
  const tCertificates = useTranslations('CertificateStatus')
  const { locale } = useI18n()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState(ALL)
  const [reviewer, setReviewer] = useState(ALL)
  const reveal = useReveal(loading)
  const filtered = Boolean(query.trim()) || status !== ALL || reviewer !== ALL
  const clear = () => {
    setQuery('')
    setStatus(ALL)
    setReviewer(ALL)
  }
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })

  const counts = Object.fromEntries(
    PIPELINE.map(key => [key, certificates.filter(certificate => certificate.status === key).length])
  ) as Record<(typeof PIPELINE)[number], number>
  const closed = certificates.filter(({ isOpen, isApproved }) => !(isOpen || isApproved)).length
  const waiting = certificates.filter(({ isSubmitted, reviewerId }) => isSubmitted && !reviewerId).length

  const needle = query.trim().toLowerCase()
  const rows = certificates.filter(certificate => {
    if (status !== ALL && certificate.status !== status) return false
    if (reviewer === NO_REVIEWER && certificate.reviewerId) return false
    if (reviewer !== ALL && reviewer !== NO_REVIEWER && certificate.reviewerId !== reviewer) return false
    if (!needle) return true
    return [holderName(certificate), certificate.user?.email ?? '', certificate.code ?? ''].some(value =>
      value.toLowerCase().includes(needle)
    )
  })

  return (
    <div className={cn('flex flex-col gap-6', reveal && 'animate-reveal')}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          accent="teal"
          description={t('unassignedCount', { count: waiting })}
          icon={SendIcon}
          label={tCertificates('statusSubmitted')}
          loading={loading}
          value={counts.submitted}
        />
        <StatCard
          accent="navy"
          icon={ClockIcon}
          label={tCertificates('statusInReview')}
          loading={loading}
          value={counts.in_review}
        />
        <StatCard
          accent="amber"
          icon={PencilIcon}
          label={tCertificates('statusChangesRequested')}
          loading={loading}
          value={counts.changes_requested}
        />
        <StatCard
          accent="green"
          description={t('closedCount', { count: closed })}
          icon={AwardIcon}
          label={tCertificates('statusApproved')}
          loading={loading}
          value={counts.approved}
        />
      </div>

      <DataTable
        columns={[
          {
            cell: certificate => (
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">{holderName(certificate) || tCredential('unknownVolunteer')}</span>
                <span className="text-xs text-muted-foreground">
                  {certificate.isHolderDeleted ? t('holderDeleted') : certificate.user?.email}
                </span>
              </div>
            ),
            header: t('volunteer'),
            id: 'volunteer',
            sortValue: holderName,
          },
          {
            cell: certificate => <CertificateStatusBadge status={certificate.status} />,
            header: t('status'),
            id: 'status',
            sortValue: certificate => certificate.status,
          },
          {
            cell: certificate => (
              <span className="text-sm">{certificate.reviewer ? fullName(certificate.reviewer) : t('noReviewer')}</span>
            ),
            header: t('reviewer'),
            id: 'reviewer',
            sortValue: certificate => (certificate.reviewer ? fullName(certificate.reviewer) : ''),
          },
          {
            cell: certificate => {
              if (!certificate.isPending) {
                return (
                  <span className="text-sm text-muted-foreground">
                    {formatter.format(new Date(certificate.updatedAt))}
                  </span>
                )
              }
              const days = daysBetween(certificate.submittedAt ?? certificate.createdAt)
              return <AgeBadge days={days} tone={ageTone(days)} />
            },
            header: t('waiting'),
            id: 'waiting',
            sortValue: certificate => new Date(certificate.submittedAt ?? certificate.createdAt),
          },
        ]}
        emptyDescription={filtered ? t('emptyFilteredDescription') : t('emptyDescription')}
        emptyTitle={filtered ? t('emptyFilteredTitle') : t('emptyTitle')}
        loading={loading}
        filters={
          <FilterBar
            active={filtered}
            onClear={clear}
            count={Number(status !== ALL) + Number(reviewer !== ALL)}
            size="sm"
            search={
              <SearchInput
                aria-label={t('search')}
                className="w-72"
                hotkey={SHORTCUTS.filter.key}
                onValueChange={setQuery}
                placeholder={t('search')}
                size="sm"
                value={query}
              />
            }
          >
            <Select onValueChange={setStatus} value={status}>
              <SelectTrigger aria-label={t('status')} className="w-44" size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t('allStatuses')}</SelectItem>
                {STATUSES.map(key => (
                  <SelectItem key={key} value={key}>
                    {tCertificates(CERTIFICATE_STATUS[key].labelKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select onValueChange={setReviewer} value={reviewer}>
              <SelectTrigger aria-label={t('reviewer')} className="w-44" size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t('allReviewers')}</SelectItem>
                <SelectItem value={NO_REVIEWER}>{t('noReviewer')}</SelectItem>
                {tutors.map(tutor => (
                  <SelectItem key={tutor.id} value={tutor.id}>
                    {fullName(tutor)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FilterBar>
        }
        getRowId={certificate => certificate.id}
        label={t('title')}
        rowActions={certificate => (
          <CertificateRowActions certificate={certificate} onChanged={onChanged} tutors={tutors} />
        )}
        rows={rows}
      />
    </div>
  )
}
