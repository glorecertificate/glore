'use client'

import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { type Icon } from '@/lib/types'

interface ActivityMenuItemProps extends Omit<React.ComponentProps<typeof DropdownMenuItem>, 'title'> {
  hint: string
  icon: Icon
  title: string
}

export const ActivityMenuItem = ({ hint, icon: ItemIcon, title, ...props }: ActivityMenuItemProps) => (
  <DropdownMenuItem className="items-start gap-3 py-2" {...props}>
    <ItemIcon className="mt-0.5 size-4" />
    <span className="flex flex-col gap-0.5">
      <span className="font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{hint}</span>
    </span>
  </DropdownMenuItem>
)
