import { AlarmClockIcon, CircleAlertIcon, CircleCheckIcon, CircleXIcon, SearchXIcon } from '@/components/icons/registry'
import { type Icon } from '@/lib/types'
import { cn } from '@/lib/utils'

export type ClosedStatus = 'accepted' | 'declined' | 'exhausted' | 'expired' | 'invalid' | 'member' | 'revoked'

type Tone = 'neutral' | 'success' | 'warning'

export const STATUS_MEDIA: Record<ClosedStatus, { icon: Icon; tone: Tone }> = {
  accepted: { icon: CircleCheckIcon, tone: 'success' },
  declined: { icon: CircleXIcon, tone: 'neutral' },
  exhausted: { icon: CircleAlertIcon, tone: 'warning' },
  expired: { icon: AlarmClockIcon, tone: 'warning' },
  invalid: { icon: SearchXIcon, tone: 'neutral' },
  member: { icon: CircleCheckIcon, tone: 'success' },
  revoked: { icon: CircleXIcon, tone: 'neutral' },
}

const TONES = {
  neutral: 'bg-surface-muted text-muted-foreground',
  success: 'bg-success-subtle text-success-text',
  warning: 'bg-warning-subtle text-warning-text',
} satisfies Record<Tone, string>

export const StatusMedia = ({ icon: MediaIcon, tone }: { icon: Icon; tone: Tone }) => (
  <div aria-hidden className={cn('flex size-16 items-center justify-center rounded-full', TONES[tone])}>
    <MediaIcon className="size-8" />
  </div>
)
