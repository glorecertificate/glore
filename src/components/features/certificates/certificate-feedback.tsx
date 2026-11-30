'use client'

import { useTranslations } from 'next-intl'

import { type CertificateReviewNotes } from '@/actions/certificates/queries'
import { CERTIFICATE_SECTIONS } from '@/components/features/certificates/schemas'
import { BanIcon, MessageSquareWarningIcon } from '@/components/icons/registry'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from '@/components/ui/description-list'
import { type Certificate } from '@/db/queries/certificate'

export const CertificateFeedback = ({
  certificate,
  notes,
}: {
  certificate: Certificate
  notes: CertificateReviewNotes | null
}) => {
  const t = useTranslations('CertificateDetail')

  const kind = certificate.isChangesRequested
    ? 'changes'
    : certificate.isRejected
      ? 'rejected'
      : certificate.isRevoked
        ? 'revoked'
        : null
  if (!kind) return null

  const general = {
    changes: notes?.comment ?? certificate.reviewerComment,
    rejected: certificate.rejectedReason,
    revoked: certificate.revokedReason,
  }[kind]
  const sections =
    kind === 'changes'
      ? CERTIFICATE_SECTIONS.flatMap(section => {
          const text = notes?.sectionComments[section]
          return text ? [{ section, text }] : []
        })
      : []
  if (!general && sections.length === 0) return null

  return (
    <Card
      className={
        kind === 'changes'
          ? 'border-warning-border bg-warning-subtle'
          : kind === 'rejected'
            ? 'border-danger-border bg-danger-subtle'
            : 'bg-surface-muted'
      }
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 type-heading">
          {kind === 'changes' ? <MessageSquareWarningIcon className="size-4" /> : <BanIcon className="size-4" />}
          {t(`feedback.${kind}`)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {general && <p className="text-sm whitespace-pre-wrap">{general}</p>}
        {sections.length > 0 && (
          <DescriptionList>
            {sections.map(({ section, text }) => (
              <DescriptionItem key={section}>
                <DescriptionTerm>{t(`feedback.sections.${section}`)}</DescriptionTerm>
                <DescriptionDetails className="whitespace-pre-wrap">{text}</DescriptionDetails>
              </DescriptionItem>
            ))}
          </DescriptionList>
        )}
      </CardContent>
    </Card>
  )
}
