import { notFound } from 'next/navigation'

import { getViewerContext } from '@/actions/viewer'
import { generateIntlMetadata } from '@/lib/metadata'

export const generateMetadata = generateIntlMetadata({
  namespace: 'Layout',
  title: 'certificates',
})

const CertificatesLayout = async ({ children }: LayoutProps<'/certificates'>) => {
  const { role, user } = await getViewerContext()
  if (user.isAdmin) return children
  if (user.canEdit) return notFound()
  if (role === 'learner') return notFound()
  return children
}

export default CertificatesLayout
