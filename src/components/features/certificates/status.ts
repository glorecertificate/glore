import { type StatusMeta } from '@/components/ui/status-badge'
import { type CertificateStatus } from '@/db/queries/certificate'

export const CERTIFICATE_STATUS = {
  approved: { labelKey: 'statusApproved', tone: 'approved' },
  changes_requested: { labelKey: 'statusChangesRequested', tone: 'changes' },
  draft: { labelKey: 'statusDraft', tone: 'draft' },
  in_review: { labelKey: 'statusInReview', tone: 'review' },
  rejected: { labelKey: 'statusRejected', tone: 'rejected' },
  revoked: { labelKey: 'statusRevoked', tone: 'revoked' },
  submitted: { labelKey: 'statusSubmitted', tone: 'submitted' },
  withdrawn: { labelKey: 'statusWithdrawn', tone: 'withdrawn' },
} as const satisfies Record<CertificateStatus, StatusMeta>

export const certificateStatusLabelKey = (status: CertificateStatus) => CERTIFICATE_STATUS[status].labelKey
