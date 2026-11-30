import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { type Icon } from '@/lib/types'
import { cn } from '@/lib/utils'

export const DashboardEmpty = ({
  className,
  description,
  icon: MediaIcon,
  title,
}: {
  className?: string
  description?: string
  icon: Icon
  title: string
}) => (
  <Empty className={cn('gap-3 bg-card p-4 md:p-6', className)}>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <MediaIcon />
      </EmptyMedia>
      <EmptyTitle className="text-base">{title}</EmptyTitle>
      {description && <EmptyDescription>{description}</EmptyDescription>}
    </EmptyHeader>
  </Empty>
)
