'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import { useTranslations } from 'next-intl'

import { assignCertificateTutor, unassignCertificate } from '@/actions/certificates/assignment'
import { revokeCertificate } from '@/actions/certificates/review'
import { type OrgTutor } from '@/components/features/certificates/certificate-reviewer'
import { MIN_REASON_LENGTH, ReasonDialog } from '@/components/features/certificates/reason-dialog'
import { EyeIcon, ShieldOffIcon } from '@/components/icons/registry'
import { useSession } from '@/components/providers/session'
import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from '@/components/ui/toast'
import { type Certificate } from '@/db/queries/certificate'
import { useActionError } from '@/hooks/use-action-error'
import { fullName } from '@/lib/utils'

const UNASSIGNED = 'unassigned'

export const CertificateRowActions = ({
  certificate,
  onChanged,
  tutors,
}: {
  certificate: Certificate
  onChanged?: () => void
  tutors: OrgTutor[]
}) => {
  const t = useTranslations('CertificateOrg')
  const tDetail = useTranslations('CertificateDetail')
  const tCommon = useTranslations('Common')
  const actionError = useActionError()
  const { impersonating } = useSession()
  const { refresh } = useRouter()
  const [pending, startTransition] = useTransition()
  const [revoking, setRevoking] = useState(false)

  const reassign = (tutorId: string) =>
    startTransition(async () => {
      const { error } =
        tutorId === UNASSIGNED
          ? await unassignCertificate(certificate.id)
          : await assignCertificateTutor(certificate.id, tutorId)
      if (error) return void toast.error(t('reassignError'))
      toast.success(t('reassigned'))
      onChanged?.()
      return refresh()
    })

  const revoke = (reason: string) =>
    startTransition(async () => {
      const { error } = await revokeCertificate(certificate.id, { reason })
      setRevoking(false)
      if (error) return void toast.error(actionError(error, tDetail('revokeError')))
      toast.success(tDetail('revoked'))
      onChanged?.()
      return refresh()
    })

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {certificate.isOpen && (
        <Select disabled={pending} onValueChange={reassign} value={certificate.reviewerId ?? UNASSIGNED}>
          <SelectTrigger aria-label={t('reassign')} className="w-full min-w-36 sm:w-36" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={UNASSIGNED}>{t('noReviewer')}</SelectItem>
            {tutors.map(tutor => (
              <SelectItem key={tutor.id} value={tutor.id}>
                {fullName(tutor)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      {certificate.isApproved && (
        <Button
          disabled={pending || impersonating}
          icon={<ShieldOffIcon />}
          onClick={() => setRevoking(true)}
          size="sm"
          variant="ghost"
        >
          {tDetail('revoke')}
        </Button>
      )}
      {certificate.isApproved && impersonating && (
        <p className="basis-full text-right text-xs text-muted-foreground">{tCommon('impersonationLocked')}</p>
      )}
      <Button asChild icon={<EyeIcon />} size="sm" variant="outline">
        <Link href={`/certificates/${certificate.id}`}>{t('view')}</Link>
      </Button>

      <ReasonDialog
        busy={pending}
        cancelLabel={tDetail('cancel')}
        confirmLabel={tDetail('revokeConfirm')}
        description={tDetail('revokeDescription')}
        hint={tDetail('revokeHint', { min: MIN_REASON_LENGTH })}
        id={`revoke-reason-${certificate.id}`}
        label={tDetail('revokeReason')}
        loadingLabel={tDetail('revoking')}
        onConfirm={revoke}
        onOpenChange={setRevoking}
        open={revoking}
        placeholder={tDetail('revokePlaceholder')}
        title={tDetail('revokeTitle')}
      />
    </div>
  )
}
