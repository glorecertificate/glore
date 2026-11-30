import { type StatusMeta } from '@/components/ui/status-badge'
import { type InvitationState, type InviteLinkState } from '@/db/queries/organization'

export const INVITATION_STATUS = {
  accepted: { labelKey: 'state_accepted', tone: 'success' },
  declined: { labelKey: 'state_declined', tone: 'neutral' },
  expired: { labelKey: 'state_expired', tone: 'warning' },
  pending: { labelKey: 'state_pending', tone: 'info' },
  revoked: { labelKey: 'state_revoked', tone: 'danger' },
} as const satisfies Record<InvitationState, StatusMeta>

export const INVITE_LINK_STATUS = {
  active: { labelKey: 'linkState_active', tone: 'success' },
  exhausted: { labelKey: 'linkState_exhausted', tone: 'neutral' },
  expired: { labelKey: 'linkState_expired', tone: 'warning' },
  revoked: { labelKey: 'linkState_revoked', tone: 'danger' },
} as const satisfies Record<InviteLinkState, StatusMeta>
