'use server'

import 'server-only'

import { randomUUID } from 'node:crypto'

import { z } from 'zod'

import { assertNotImpersonating } from '@/actions/admin/impersonation-state'
import {
  buildEvent,
  canCorrectCertificate,
  certificateAction,
  commitTransition,
  expireCertificateCaches,
  findCertificateRow,
  invalidInput,
  membershipRole,
  requireRateLimitedUser,
} from '@/actions/certificates/helpers'
import { renderCertificatePdf } from '@/actions/certificates/pdf'
import { certificatePdfLabels } from '@/components/features/certificates/generate-pdf'
import { meetsActivityRule } from '@/components/features/certificates/rules'
import {
  CORRECTION_FIELDS,
  type CertificateCorrectionValues,
  type CorrectionField,
  certificateCorrectionSchema,
} from '@/components/features/certificates/schemas'
import { CertificateError, recordCertificateCorrection } from '@/db/mutations/certificate'
import { type CertificateSnapshot } from '@/db/schema'
import { r2DeleteQuietly, r2Put } from '@/lib/storage'

const idSchema = z.number().int().positive()

type CorrectionData = z.output<typeof certificateCorrectionSchema>

const requireCorrector = async (
  authUser: { id: string; role?: string | null },
  certificate: { organizationId: number; reviewerId: string | null; userId: string }
) => {
  if (await canCorrectCertificate(authUser, certificate)) return
  const role = authUser.role === 'admin' ? 'admin' : await membershipRole(authUser.id, certificate.organizationId)
  if (role === null) throw new CertificateError('NOT_FOUND', 'Certificate not found')
  throw new CertificateError('FORBIDDEN', 'Only managers, platform admins and the approving tutor can correct this')
}

const correctedSnapshot = (previous: CertificateSnapshot, values: CorrectionData): CertificateSnapshot => ({
  ...previous,
  activity: {
    duration: values.activityDuration,
    endDate: values.activityEndDate,
    location: values.activityLocation,
    startDate: values.activityStartDate,
    tasks: values.tasks,
  },
  holder: {
    birthPlace: values.birthPlace,
    birthday: values.birthday,
    firstName: values.firstName,
    lastName: values.lastName,
    nationality: values.nationality,
  },
})

const FIELD_VALUES: Record<CorrectionField, (snapshot: CertificateSnapshot) => unknown> = {
  activityDuration: ({ activity }) => activity.duration,
  activityEndDate: ({ activity }) => activity.endDate,
  activityLocation: ({ activity }) => activity.location,
  activityStartDate: ({ activity }) => activity.startDate,
  birthPlace: ({ holder }) => holder.birthPlace,
  birthday: ({ holder }) => holder.birthday,
  firstName: ({ holder }) => holder.firstName,
  lastName: ({ holder }) => holder.lastName,
  nationality: ({ holder }) => holder.nationality,
  tasks: ({ activity }) => activity.tasks.join('\n'),
}

const changedFields = (previous: CertificateSnapshot, next: CertificateSnapshot) =>
  CORRECTION_FIELDS.filter(field => (FIELD_VALUES[field](previous) ?? null) !== (FIELD_VALUES[field](next) ?? null))

const correctionLabels = async (previous: CertificateSnapshot) => {
  if (!previous.labels) return undefined
  return { ...(await certificatePdfLabels(previous.language)), ...previous.labels }
}

export const correctCertificate = async (id: number, input: CertificateCorrectionValues) =>
  await certificateAction(async () => {
    await assertNotImpersonating()
    const authUser = await requireRateLimitedUser('correct', 20)
    const certificateId = idSchema.safeParse(id)
    if (!certificateId.success) throw invalidInput(certificateId.error)
    const parsed = certificateCorrectionSchema.safeParse(input)
    if (!parsed.success) throw invalidInput(parsed.error)
    const values = parsed.data

    const cert = await findCertificateRow(certificateId.data)
    await requireCorrector(authUser, cert)
    if (cert.status !== 'approved' || !cert.snapshot || !cert.code) {
      throw new CertificateError('INVALID_STATE', 'Only an issued certificate can be corrected')
    }
    if (!meetsActivityRule(values)) {
      throw new CertificateError('ACTIVITY_TOO_SHORT', 'The activity is too short for a certificate')
    }

    const previous = cert.snapshot
    const fields = changedFields(previous, correctedSnapshot(previous, values))
    if (fields.length === 0) throw new CertificateError('INVALID_INPUT', 'Nothing to correct')

    const version = cert.version + 1
    const labels = await correctionLabels(previous)
    const snapshot: CertificateSnapshot = {
      ...correctedSnapshot(previous, values),
      correctedAt: new Date().toISOString(),
      ...(labels && { labels }),
      version,
    }
    const pdf = await renderCertificatePdf(snapshot, cert.code)

    let documentUrl: string
    try {
      documentUrl = await r2Put(
        `certificates/${cert.handle}-v${version}-${randomUUID().slice(0, 8)}.pdf`,
        pdf,
        'application/pdf'
      )
    } catch (error) {
      console.error('[certificates] corrected PDF upload failed', error)
      throw new CertificateError('STORAGE_FAILED', 'The PDF could not be stored. Nothing changed.', { cause: error })
    }

    const corrected = await (async () => {
      try {
        return await commitTransition(
          tx =>
            recordCertificateCorrection(tx, {
              correctedById: authUser.id,
              documentUrl,
              expectedVersion: cert.version,
              fields,
              id: cert.id,
              previousSnapshot: previous,
              reason: values.reason,
              snapshot,
            }),
          row =>
            buildEvent(
              'certificate.corrected',
              { actorId: authUser.id, organizationId: row.organizationId },
              { certificateId: row.id, holderId: row.userId, reason: values.reason, version }
            )
        )
      } catch (error) {
        await r2DeleteQuietly(documentUrl)
        throw error
      }
    })()

    expireCertificateCaches(corrected, corrected.reviewerId)
    if (cert.documentUrl && cert.documentUrl !== documentUrl) await r2DeleteQuietly(cert.documentUrl)
    return corrected
  })
