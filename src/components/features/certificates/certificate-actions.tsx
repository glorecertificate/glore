'use client'

import { useState, useTransition } from 'react'

import { useTranslations } from 'next-intl'

import { featureCertificate, withdrawCertificate } from '@/actions/certificates/requests'
import { revokeCertificate } from '@/actions/certificates/review'
import { ImpersonationLockNote } from '@/components/features/admin/impersonation-lock-note'
import { CorrectCertificateDialog } from '@/components/features/certificates/correct-dialog'
import { MIN_REASON_LENGTH, ReasonDialog } from '@/components/features/certificates/reason-dialog'
import {
  ClipboardCheckIcon,
  DownloadIcon,
  EllipsisIcon,
  FilePenLineIcon,
  PencilIcon,
  PlusIcon,
  ShieldOffIcon,
  StarIcon,
  Undo2Icon,
} from '@/components/icons/registry'
import { useSession } from '@/components/providers/session'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Link } from '@/components/ui/link'
import { toast } from '@/components/ui/toast'
import { type Certificate } from '@/db/queries/certificate'
import { useActionError } from '@/hooks/use-action-error'
import { useProgressRouter } from '@/hooks/use-progress-router'
import { cn } from '@/lib/utils'

const TOUCH =
  'relative h-9.5 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1.5'

export const CertificateActions = ({
  canCorrect,
  canManage,
  certificate,
}: {
  canCorrect: boolean
  canManage: boolean
  certificate: Certificate
}) => {
  const t = useTranslations('CertificateDetail')
  const tWizard = useTranslations('CertificateWizard')

  const actionError = useActionError()
  const { refresh, push } = useProgressRouter()
  const { impersonating, user } = useSession()
  const [pending, startTransition] = useTransition()
  const [withdrawing, setWithdrawing] = useState(false)
  const [revoking, setRevoking] = useState(false)
  const [correcting, setCorrecting] = useState(false)

  const isOwner = certificate.userId === user.id
  const canReview =
    user.isTutor && certificate.reviewerId === user.id && (certificate.isSubmitted || certificate.isInReview)
  const canEdit = isOwner && (certificate.isDraft || certificate.isChangesRequested)
  const canWithdraw = isOwner && certificate.isOpen
  const canFeature = isOwner && certificate.isApproved && !certificate.isDefault
  const canRevoke = canManage && certificate.isApproved
  const canCorrectIssued = canCorrect && certificate.isApproved && Boolean(certificate.snapshot)
  const pdfHref = certificate.documentUrl ?? `/api/v1/certificates/${certificate.id}/pdf?download=1`

  const withdraw = () =>
    startTransition(async () => {
      const { error } = await withdrawCertificate(certificate.id)
      setWithdrawing(false)
      if (error) return void toast.error(t('withdrawError'))
      toast.success(t('withdrawn'))
      return push('/certificates')
    })

  const feature = () =>
    startTransition(async () => {
      const { error } = await featureCertificate(certificate.id)
      if (error) return void toast.error(actionError(error, t('featureError')))
      toast.success(t('featured'))
      return refresh()
    })

  const revoke = (reason: string) =>
    startTransition(async () => {
      const { error } = await revokeCertificate(certificate.id, { reason })
      setRevoking(false)
      if (error) return void toast.error(actionError(error, t('revokeError')))
      toast.success(t('revoked'))
      return refresh()
    })

  const hasMenu = canFeature || canWithdraw || canCorrectIssued || canRevoke
  const canRequestNew = isOwner && (certificate.isRevoked || certificate.isRejected || certificate.isWithdrawn)

  return (
    <div className="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:*:flex-1">
      {canEdit && (
        <Button asChild className={TOUCH} icon={<PencilIcon />} size="sm" variant="band">
          <Link href={`/certificates/new?draft=${certificate.id}`}>
            {certificate.isDraft ? tWizard('continueDraft') : t('resubmitButton')}
          </Link>
        </Button>
      )}
      {canReview && (
        <Button asChild className={TOUCH} icon={<ClipboardCheckIcon />} size="sm" variant="band">
          <Link href={`/certificates/${certificate.id}/review`}>{t('openReview')}</Link>
        </Button>
      )}
      {certificate.isApproved && (
        <Button asChild className={TOUCH} icon={<DownloadIcon />} size="sm" variant="band">
          <a download href={pdfHref}>
            {t('download')}
          </a>
        </Button>
      )}
      {canRequestNew && (
        <Button asChild className={TOUCH} icon={<PlusIcon />} size="sm" variant="band-secondary">
          <Link href="/certificates/new">{t('requestNew')}</Link>
        </Button>
      )}
      {hasMenu && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              aria-label={t('moreActions')}
              className={cn(TOUCH, 'w-9.5')}
              disabled={pending}
              size="icon"
              variant="band-secondary"
            >
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {canFeature && (
              <DropdownMenuItem disabled={impersonating} onSelect={feature}>
                <StarIcon />
                {t('makeFeatured')}
              </DropdownMenuItem>
            )}
            {canWithdraw && (
              <DropdownMenuItem onSelect={() => setWithdrawing(true)}>
                <Undo2Icon />
                {t('withdraw')}
              </DropdownMenuItem>
            )}
            {canCorrectIssued && (
              <DropdownMenuItem disabled={impersonating} onSelect={() => setCorrecting(true)}>
                <FilePenLineIcon />
                {t('correct')}
              </DropdownMenuItem>
            )}
            {canRevoke && (
              <DropdownMenuItem disabled={impersonating} onSelect={() => setRevoking(true)} variant="destructive">
                <ShieldOffIcon />
                {t('revoke')}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {(canFeature || canCorrectIssued || canRevoke) && <ImpersonationLockNote className="basis-full" />}

      <AlertDialog onOpenChange={setWithdrawing} open={withdrawing}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('withdrawTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('withdrawDescription')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction disabled={pending} onClick={withdraw}>
              {t('withdrawConfirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <ReasonDialog
        busy={pending}
        cancelLabel={t('cancel')}
        confirmLabel={t('revokeConfirm')}
        description={t('revokeDescription')}
        hint={t('revokeHint', { min: MIN_REASON_LENGTH })}
        id="revoke-reason"
        label={t('revokeReason')}
        loadingLabel={t('revoking')}
        onConfirm={revoke}
        onOpenChange={setRevoking}
        open={revoking}
        placeholder={t('revokePlaceholder')}
        title={t('revokeTitle')}
      />

      {canCorrectIssued && (
        <CorrectCertificateDialog certificate={certificate} onOpenChange={setCorrecting} open={correcting} />
      )}
    </div>
  )
}
