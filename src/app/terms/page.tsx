import { LegalPage } from '@/components/features/legal/legal-document'
import { generateIntlMetadata } from '@/lib/metadata'

export const generateMetadata = generateIntlMetadata({
  namespace: 'Legal',
  title: 'terms',
  description: 'termsDescription',
})

const TermsPage = () => <LegalPage document="terms" />

export default TermsPage
