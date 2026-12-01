import { notFound } from 'next/navigation'

import { getViewer } from '@/actions/viewer'

const AdminLayout = async ({ children }: LayoutProps<'/admin'>) => {
  const user = await getViewer()
  if (!user.isAdmin) return notFound()
  return children
}

export default AdminLayout
