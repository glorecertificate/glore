'use client'

import dynamic from 'next/dynamic'

export const IssuedCertificatePreview = dynamic(
  async () => (await import('@/components/features/certificates/certificate-preview')).CertificatePreview
)
