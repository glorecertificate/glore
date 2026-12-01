import { redirect } from 'next/navigation'
import { Suspense } from 'react'

import { getImpersonation } from '@/actions/admin/impersonation-state'
import { getPendingCounts } from '@/actions/admin/pending'
import { getCurrentUser } from '@/actions/user'
import { getViewer } from '@/actions/viewer'
import { ImpersonationBanner } from '@/components/features/admin/impersonation-banner'
import { DashboardLoading } from '@/components/layout/dashboard-loading'
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar'
import { EditorPreload } from '@/components/layout/editor-preload'
import { LiveRefresh } from '@/components/layout/live-refresh'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { NavigationProgress } from '@/components/layout/navigation-progress'
import { OrganizationContent } from '@/components/layout/organization-content'
import { PhoneAppBar } from '@/components/layout/phone-app-bar'
import { PrefetchKeeper } from '@/components/layout/prefetch-keeper'
import { PwaInstallBanner } from '@/components/layout/pwa-install-prompt'
import { MessagesScope } from '@/components/providers/messages-scope'
import { SessionProvider } from '@/components/providers/session'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { LEGAL_ACCEPT_ROOT } from '@/lib/constants'
import { cookies } from '@/lib/cookie-store'
import { getPendingLegal } from '@/lib/legal'
import { viewerScopes } from '@/lib/message-scopes'
import { cn } from '@/lib/utils'

const DashboardLayoutContent = async ({ children }: React.PropsWithChildren) => {
  const [user, viewer, { get }, pending, impersonation] = await Promise.all([
    getCurrentUser(),
    getViewer(),
    cookies(),
    getPendingCounts(),
    getImpersonation(),
  ])
  if (!impersonation && (await getPendingLegal(user.id))) redirect(LEGAL_ACCEPT_ROOT)

  const org = get('org')
  const organizationId = user.organizations.find(({ id }) => id === org)?.id ?? user.organizations[0]?.id
  const sidebarOpen = get('sidebarOpen')
  const sidebarWidth = get('sidebarWidth')

  return (
    <MessagesScope
      also={viewerScopes({ canEdit: viewer.canEdit, impersonating: impersonation !== null, isAdmin: viewer.isAdmin })}
      scope="dashboard"
    >
      <SidebarProvider defaultOpen={sidebarOpen} defaultWidth={sidebarWidth}>
        <SessionProvider impersonating={impersonation !== null} organizationId={organizationId} user={user}>
          <DashboardSidebar pending={pending} />
          <SidebarInset className={cn(impersonation && 'pt-28 sm:pt-0 sm:pb-24')}>
            <PwaInstallBanner />
            <OrganizationContent>
              <Suspense fallback={<DashboardLoading />}>{children}</Suspense>
            </OrganizationContent>
          </SidebarInset>
          <PhoneAppBar />
          <LiveRefresh />
          <PrefetchKeeper />
          <NavigationProgress />
          {user.canEdit && <EditorPreload />}
          <ImpersonationBanner />
        </SessionProvider>
      </SidebarProvider>
    </MessagesScope>
  )
}

const DashboardLayout = ({ children }: LayoutProps<'/'>) => (
  <Suspense fallback={<LoadingFallback size="full" />}>
    <DashboardLayoutContent>{children}</DashboardLayoutContent>
  </Suspense>
)

export default DashboardLayout
