'use client'

import dynamic from 'next/dynamic'

import { useTranslations } from 'next-intl'

import { EyeIcon } from '@/components/icons/registry'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { type Certificate } from '@/db/queries/certificate'

const CertificatePreview = dynamic(
  async () => (await import('@/components/features/certificates/certificate-preview')).CertificatePreview,
  { loading: () => <LoadingFallback className="aspect-595/842 w-full" /> }
)

export const CertificatePreviewDialog = ({ certificate }: { certificate: Certificate }) => {
  const t = useTranslations('Dashboard.journey')

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button icon={<EyeIcon />} size="lg" variant="outline">
          {t('actions.preview')}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('preview.title')}</DialogTitle>
          <DialogDescription>{t('preview.description')}</DialogDescription>
        </DialogHeader>
        <div className="mx-auto sheet-fit">
          <CertificatePreview certificate={certificate} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
