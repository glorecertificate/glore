import { DashboardPage } from '@/components/layout/dashboard-page'
import { LoadingFallback } from '@/components/layout/loading-fallback'

export const DashboardLoading = () => (
  <DashboardPage className="flex-1">
    <LoadingFallback className="cursor-progress" size="page" spinner={false} />
  </DashboardPage>
)
