import { createSearchParamsCache } from 'nuqs/server'

import { loadAdminAudit } from '@/actions/admin/views'
import { AdminAudit } from '@/components/features/admin/audit'
import { AdminAuditExport } from '@/components/features/admin/audit-export'
import { adminAuditParsers } from '@/components/features/admin/audit-params'
import { DashboardPage } from '@/components/layout/dashboard-page'
import { PageTitle } from '@/components/layout/page-title'
import { generateIntlMetadata } from '@/lib/metadata'

const { parse } = createSearchParamsCache(adminAuditParsers)

export const generateMetadata = generateIntlMetadata({
  namespace: 'Admin.audit',
  title: 'title',
})

const AdminAuditContent = async ({ searchParams }: { searchParams: PageProps<'/admin/audit'>['searchParams'] }) => {
  const params = await parse(searchParams)
  const { data, error } = await loadAdminAudit(params)
  if (error || !data) throw new Error(error?.message ?? 'Audit log unavailable')
  return <AdminAudit page={data} />
}

const AdminAuditPage = ({ searchParams }: PageProps<'/admin/audit'>) => (
  <DashboardPage
    overlap
    actions={<AdminAuditExport />}
    description={<PageTitle namespace="Admin.audit" name="description" />}
    title={<PageTitle namespace="Admin.audit" name="title" />}
  >
    <AdminAuditContent searchParams={searchParams} />
  </DashboardPage>
)

export default AdminAuditPage
