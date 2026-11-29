'use client'

import { usePathname, useSearchParams } from 'next/navigation'

import { KbdShortcut } from '@/components/ui/kbd-shortcut'
import { Link, LinkProps } from '@/components/ui/link'
import { SidebarTrigger, useSidebarAction } from '@/components/ui/sidebar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SHORTCUTS } from '@/lib/shortcuts'
import { cn } from '@/lib/utils'
import metadata from '~/config/metadata.json'

export const HeaderTrigger = ({ className, ...props }: React.ComponentProps<typeof SidebarTrigger>) => {
  const action = useSidebarAction()

  return (
    <Tooltip delayDuration={600} disableHoverableContent>
      <TooltipTrigger asChild>
        <SidebarTrigger className={cn('-ml-1', className)} {...props} />
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-2" showArrow side="right">
        <span className="text-xs font-medium">{action}</span>
        <KbdShortcut shortcut={SHORTCUTS.sidebar} />
      </TooltipContent>
    </Tooltip>
  )
}

export const HeaderLogo = <T,>({ className, href, ...props }: LinkProps<T>) => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  return (
    <Link
      aria-label={metadata.name}
      className={cn('touch-hit', href === pathname && !searchParams.toString() && 'pointer-events-none', className)}
      href={href}
      {...props}
    />
  )
}
