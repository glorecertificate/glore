'use client'

import { useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'

import { loadNotificationPage, watchNotificationPage } from '@/components/features/notifications/use-notification-page'
import { useUnreadCount } from '@/components/features/notifications/use-unread-count'
import { BellIcon } from '@/components/icons/registry'
import { SidebarCount } from '@/components/layout/sidebar-count'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { reportClientError } from '@/lib/error-reporting'
import { whenIdle } from '@/lib/prefetch'
import { cn } from '@/lib/utils'

type PopoverBody = typeof import('@/components/features/notifications/notification-popover').NotificationPopover

let cached: PopoverBody | null = null

const loadPopover = async () => {
  cached ??= (await import('@/components/features/notifications/notification-popover')).NotificationPopover
  return cached
}

const prefetch = () => {
  void loadNotificationPage()
  void loadPopover()
}

export const NotificationBell = ({ children, className, ...props }: React.ComponentProps<typeof Button>) => {
  const t = useTranslations('Notifications')
  const [open, setOpen] = useState(false)
  const [Body, setBody] = useState<PopoverBody | null>(() => cached)
  const unread = useUnreadCount()

  useEffect(() => watchNotificationPage(), [])
  useEffect(() => whenIdle(() => void loadPopover()), [])

  const change = async (next: boolean) => {
    if (!next || Body) return setOpen(next)
    try {
      const loaded = await loadPopover()
      setBody(() => loaded)
      setOpen(true)
    } catch (error) {
      void reportClientError(error)
    }
  }

  return (
    <Popover onOpenChange={next => void change(next)} open={open}>
      <PopoverTrigger asChild>
        <Button
          className={cn('relative', className)}
          onFocus={prefetch}
          onPointerDown={prefetch}
          onPointerEnter={prefetch}
          size={children ? 'md' : 'icon'}
          variant="ghost"
          {...props}
        >
          <BellIcon className="size-4" />
          {children}
          {!children && <span className="sr-only">{t('bell')}</span>}
          {unread > 0 && <SidebarCount count={unread} floating label={t('bellUnread', { count: unread })} />}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-1.5rem))] p-0" sideOffset={8}>
        {Body && <Body onNavigate={() => setOpen(false)} unread={unread} />}
      </PopoverContent>
    </Popover>
  )
}
