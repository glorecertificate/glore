import { useFormatter, useTranslations } from 'next-intl'

import { type ContentHealth } from '@/actions/dashboard/core'
import { AdminOverviewDecisions } from '@/components/features/admin/overview-decisions'
import { AdminOverviewHealth } from '@/components/features/admin/overview-health'
import { AdminOverviewPipeline } from '@/components/features/admin/overview-pipeline'
import { hasMonthlyActivity, monthStart, toDuration } from '@/components/features/admin/overview-utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Chart } from '@/components/ui/chart'
import { type AdminOverview as AdminOverviewData } from '@/db/queries/admin-overview'

export const AdminOverview = ({
  health = null,
  overview,
}: {
  health?: ContentHealth | null
  overview: AdminOverviewData
}) => {
  const t = useTranslations('Admin.overview')
  const { dateTime, number } = useFormatter()
  const { certificates, monthly, organizations, review, users } = overview

  const chartData = monthly.map(row => ({
    certificatesApproved: row.certificatesApproved,
    certificatesSubmitted: row.certificatesSubmitted,
    id: row.month,
    label: dateTime(monthStart(row.month), { month: 'short', timeZone: 'UTC' }),
  }))
  const issuance = hasMonthlyActivity(monthly, ['certificatesSubmitted', 'certificatesApproved'])

  const duration = (hours: number) => {
    const { unit, value } = toDuration(hours)
    return number(value, { maximumFractionDigits: 1, style: 'unit', unit, unitDisplay: 'long' })
  }

  const figures = [
    {
      caption: t('captionUsers', { admins: users.admins, banned: users.banned }),
      label: t('statUsers'),
      value: users.total,
    },
    {
      caption: t('captionOrganizations', { active: organizations.active, pending: organizations.pending }),
      label: t('statOrganizations'),
      value: organizations.total,
    },
    {
      caption:
        review.averageHours === null
          ? t('captionDrafts', { drafts: certificates.drafts })
          : t('captionReview', { duration: duration(review.averageHours) }),
      label: t('statCertificates'),
      value: certificates.total,
    },
    {
      caption: health
        ? t('captionCourses', { published: health.states.published })
        : t('captionCourses', { published: 0 }),
      label: t('statCourses'),
      value: health?.total ?? 0,
    },
  ]

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <AdminOverviewDecisions overview={overview} />

      <Card className="gap-0 p-0" data-slot="admin-figures">
        <dl className="grid grid-cols-1 divide-border-subtle max-lg:divide-y sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {figures.map(({ caption, label, value }) => (
            <div
              className="flex min-w-0 flex-col gap-1 p-5 sm:max-lg:nth-[2n]:border-l sm:max-lg:nth-[2n]:border-border-subtle"
              key={label}
            >
              <dt className="type-label text-fg-2 uppercase">{label}</dt>
              <dd className="type-stat tabular-nums">{number(value)}</dd>
              <dd className="truncate type-caption text-fg-2">{caption}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid items-stretch gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <AdminOverviewPipeline pipeline={certificates.pipeline} total={certificates.total} />
        <Card>
          <CardHeader>
            <CardTitle>{t('certificatesChartTitle')}</CardTitle>
            <CardDescription>{t('certificatesChartDescription')}</CardDescription>
          </CardHeader>
          <CardContent>
            <section aria-label={t('certificatesChartTitle')}>
              <Chart
                data={issuance ? chartData : []}
                label={t('certificatesChartTitle')}
                series={[
                  { key: 'certificatesSubmitted', label: t('seriesSubmitted') },
                  { color: 'var(--chart-2)', key: 'certificatesApproved', label: t('seriesApproved') },
                ]}
                variant="bar"
              />
            </section>
          </CardContent>
        </Card>
      </div>

      <AdminOverviewHealth health={health} />
    </div>
  )
}
