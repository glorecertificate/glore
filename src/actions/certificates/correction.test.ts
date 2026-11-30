import { eq } from 'drizzle-orm'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  type Fixture,
  createFixture,
  deleteMock,
  isLocalDatabase,
  notifyMock,
  putMock,
} from '@/actions/certificates/test-harness'
import { type CertificateCorrectionValues } from '@/components/features/certificates/schemas'

vi.mock('next/cache', async () => (await import('@/actions/certificates/test-harness')).mocks.cache)
vi.mock('@/actions/auth', async () => (await import('@/actions/certificates/test-harness')).mocks.auth)
vi.mock('@/actions/user', async () => (await import('@/actions/certificates/test-harness')).mocks.user)
vi.mock('@/actions/courses/queries', async () => (await import('@/actions/certificates/test-harness')).mocks.courses)
vi.mock(
  '@/actions/admin/impersonation-state',
  async () => (await import('@/actions/certificates/test-harness')).mocks.impersonation
)
vi.mock(
  '@/actions/notifications/notify',
  async () => (await import('@/actions/certificates/test-harness')).mocks.notify
)
vi.mock('@/lib/rate-limit', async () => (await import('@/actions/certificates/test-harness')).mocks.rateLimit)
vi.mock('@/lib/storage', async () => (await import('@/actions/certificates/test-harness')).mocks.storage)

describe.skipIf(!isLocalDatabase)('certificate correction', () => {
  let fixture: Fixture
  let correction: typeof import('@/actions/certificates/correction')
  let review: typeof import('@/actions/certificates/review')

  beforeAll(async () => {
    fixture = await createFixture()
    correction = await import('@/actions/certificates/correction')
    review = await import('@/actions/certificates/review')
  })

  beforeEach(async () => {
    await fixture.reset()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterAll(async () => {
    vi.restoreAllMocks()
    await fixture.cleanup()
  })

  const reason = 'The holder name was misspelled on the certificate'

  const issued = async (user: Parameters<Fixture['insertCertificate']>[0]['user'] = 'author') => {
    const cert = await fixture.insertCertificate({ reviewer: 'tutorA', status: 'in_review', user })
    fixture.as('tutorA')
    const { error } = await review.approveCertificate(cert.id, {})
    if (error) throw new Error(`Approval failed: ${error.code}`)
    putMock.mockClear()
    deleteMock.mockClear()
    notifyMock.mockClear()
    return await fixture.reload(cert.id)
  }

  const valuesOf = async (id: number, overrides: Partial<CertificateCorrectionValues> = {}) => {
    const { snapshot } = await fixture.reload(id)
    if (!snapshot) throw new Error('Missing snapshot')
    return {
      activityDuration: snapshot.activity.duration,
      activityEndDate: snapshot.activity.endDate,
      activityLocation: snapshot.activity.location,
      activityStartDate: snapshot.activity.startDate,
      birthPlace: snapshot.holder.birthPlace,
      birthday: snapshot.holder.birthday,
      firstName: snapshot.holder.firstName,
      lastName: snapshot.holder.lastName,
      nationality: snapshot.holder.nationality,
      reason,
      tasks: snapshot.activity.tasks,
      ...overrides,
    } satisfies CertificateCorrectionValues
  }

  it('lets managers, platform admins and the approving tutor correct an issued certificate', async () => {
    for (const key of ['manager', 'owner', 'platformAdmin', 'tutorA'] as const) {
      const cert = await issued()
      fixture.as(key)
      const { data, error } = await correction.correctCertificate(
        cert.id,
        await valuesOf(cert.id, { lastName: 'Rossi' })
      )

      expect(error).toBeNull()
      expect(data).toMatchObject({ code: cert.code, status: 'approved', version: 2 })
      const saved = await fixture.reload(cert.id)
      expect(saved.snapshot).toMatchObject({ holder: { lastName: 'Rossi' }, version: 2 })
      expect(saved.correctedAt).not.toBeNull()
      expect(saved.snapshot?.correctedAt).toBeTruthy()
    }
  })

  it('denies other tutors, volunteers and outsiders', async () => {
    const cert = await issued()
    const values = await valuesOf(cert.id, { lastName: 'Rossi' })

    for (const key of ['tutorB', 'author', 'otherAuthor', 'learner'] as const) {
      fixture.as(key)
      expect((await correction.correctCertificate(cert.id, values)).error?.code).toBe('FORBIDDEN')
    }
    for (const key of ['outsider', 'foreignTutor'] as const) {
      fixture.as(key)
      expect((await correction.correctCertificate(cert.id, values)).error?.code).toBe('NOT_FOUND')
    }
    fixture.as(null)
    expect((await correction.correctCertificate(cert.id, values)).error?.code).toBe('UNAUTHORIZED')
    expect((await fixture.reload(cert.id)).version).toBe(1)
    expect(putMock).not.toHaveBeenCalled()
  })

  it('denies a platform admin who holds the certificate', async () => {
    const cert = await issued('platformAdmin')
    fixture.as('platformAdmin')

    const { error } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Rossi' }))
    expect(error?.code).toBe('FORBIDDEN')
    expect((await fixture.reload(cert.id)).version).toBe(1)
  })

  it('denies the approving tutor once they are no longer a tutor of the organization', async () => {
    const cert = await issued()
    await fixture.db
      .update(fixture.schema.memberships)
      .set({ role: 'volunteer' })
      .where(eq(fixture.schema.memberships.userId, fixture.ids.tutorA))
    fixture.as('tutorA')

    const { error } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Rossi' }))
    expect(error?.code).toBe('FORBIDDEN')
  })

  it('keeps the code, skills, organization and issue date, and records the old version', async () => {
    const cert = await issued()
    fixture.as('manager')
    const { error } = await correction.correctCertificate(
      cert.id,
      await valuesOf(cert.id, {
        activityLocation: 'Turin',
        firstName: 'Giulia',
        tasks: ['Welcomed new volunteers', 'Ran the weekly workshop'],
      })
    )

    expect(error).toBeNull()
    const saved = await fixture.reload(cert.id)
    expect(saved.code).toBe(cert.code)
    expect(saved.issuedAt).toBe(cert.issuedAt)
    expect(saved.organizationId).toBe(cert.organizationId)
    expect(saved.snapshot?.skills).toEqual(cert.snapshot?.skills)
    expect(saved.snapshot?.organization).toEqual(cert.snapshot?.organization)
    expect(saved.snapshot?.issuedAt).toBe(cert.snapshot?.issuedAt)
    expect(saved.skills.map(({ level }) => level)).toEqual(cert.skills.map(({ level }) => level))
    expect(saved).toMatchObject({
      activityLocation: 'Turin',
      tasks: ['Welcomed new volunteers', 'Ran the weekly workshop'],
    })

    const rows = await fixture.db.query.certificateCorrections.findMany({
      where: eq(fixture.schema.certificateCorrections.certificateId, cert.id),
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({
      correctedById: fixture.ids.manager,
      fields: ['firstName', 'activityLocation', 'tasks'],
      reason,
      version: 2,
    })
    expect(rows[0]?.previousSnapshot).toEqual(cert.snapshot)
  })

  it('refuses locked fields, a short reason and unchanged details', async () => {
    const cert = await issued()
    fixture.as('manager')
    const values = await valuesOf(cert.id, { lastName: 'Rossi' })

    for (const locked of [{ skills: [] }, { organizationId: 1 }, { issuedAt: '2026-01-01' }, { signatory: 'X' }]) {
      const { error } = await correction.correctCertificate(cert.id, { ...values, ...locked } as typeof values)
      expect(error?.code).toBe('INVALID_INPUT')
    }
    expect((await correction.correctCertificate(cert.id, { ...values, reason: 'Too short' })).error?.code).toBe(
      'INVALID_INPUT'
    )
    expect((await correction.correctCertificate(cert.id, await valuesOf(cert.id))).error?.code).toBe('INVALID_INPUT')
    expect((await fixture.reload(cert.id)).version).toBe(1)
    expect(putMock).not.toHaveBeenCalled()
  })

  it('applies the activity rule and refuses an end date before the start date', async () => {
    const cert = await issued()
    fixture.as('manager')

    const short = await correction.correctCertificate(
      cert.id,
      await valuesOf(cert.id, { activityDuration: 20, activityEndDate: '2026-02-01', activityStartDate: '2026-01-10' })
    )
    expect(short.error?.code).toBe('ACTIVITY_TOO_SHORT')

    const reversed = await correction.correctCertificate(
      cert.id,
      await valuesOf(cert.id, { activityEndDate: '2026-01-01', activityStartDate: '2026-01-10' })
    )
    expect(reversed.error?.code).toBe('INVALID_INPUT')

    const long = await correction.correctCertificate(
      cert.id,
      await valuesOf(cert.id, { activityDuration: 20, activityEndDate: '2026-05-01', activityStartDate: '2026-01-10' })
    )
    expect(long.error).toBeNull()
  })

  it('refuses revoked certificates and open requests', async () => {
    const cert = await issued()
    const values = await valuesOf(cert.id, { lastName: 'Rossi' })
    await fixture.db
      .update(fixture.schema.certificates)
      .set({ status: 'revoked' })
      .where(eq(fixture.schema.certificates.id, cert.id))
    fixture.as('manager')
    expect((await correction.correctCertificate(cert.id, values)).error?.code).toBe('INVALID_STATE')

    const open = await fixture.insertCertificate({ reviewer: 'tutorA', status: 'in_review' })
    expect((await correction.correctCertificate(open.id, values)).error?.code).toBe('INVALID_STATE')
  })

  it('stores a new PDF, deletes the old one after the commit, and notifies the holder', async () => {
    const cert = await issued()
    fixture.as('manager')

    const { error } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Rossi' }))

    expect(error).toBeNull()
    expect(putMock).toHaveBeenCalledTimes(1)
    expect(putMock.mock.calls[0]?.[0]).toMatch(new RegExp(`^certificates/${cert.handle}-v2-[0-9a-f]{8}\\.pdf$`, 'u'))
    const saved = await fixture.reload(cert.id)
    expect(saved.documentUrl).toBe(`https://r2.test/${putMock.mock.calls[0]?.[0]}`)
    expect(deleteMock).toHaveBeenCalledWith(cert.documentUrl)

    const events = await fixture.eventsFor(cert.id)
    expect(events.map(({ action }) => action)).toEqual(['certificate.approved', 'certificate.corrected'])
    expect(events[1]?.metadata).toMatchObject({ holderId: fixture.ids.author, reason, version: 2 })
    expect(notifyMock).toHaveBeenCalledTimes(1)
    expect(notifyMock.mock.calls[0]?.[0]).toMatchObject({ type: 'certificate.corrected' })

    const second = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Bianchi' }))
    expect(second.data?.version).toBe(3)
    expect(putMock.mock.calls[1]?.[0]).toMatch(new RegExp(`^certificates/${cert.handle}-v3-[0-9a-f]{8}\\.pdf$`, 'u'))
    expect(deleteMock).toHaveBeenLastCalledWith(saved.documentUrl)
  })

  it('lets only one of two corrections of the same version commit, and keeps the winner PDF', async () => {
    const cert = await issued()
    fixture.as('manager')
    const winner = { documentUrl: '', version: 0 }
    putMock.mockImplementationOnce(async key => {
      fixture.as('platformAdmin')
      const { data } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Bianchi' }))
      winner.documentUrl = data?.documentUrl ?? ''
      winner.version = data?.version ?? 0
      fixture.as('manager')
      return `https://r2.test/${key}`
    })

    const { error } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Rossi' }))

    expect(error?.code).toBe('CONFLICT')
    expect(winner.version).toBe(2)
    const [loserKey, winnerKey] = putMock.mock.calls.map(([key]) => key)
    expect(loserKey).not.toBe(winnerKey)
    expect(deleteMock).toHaveBeenCalledWith(`https://r2.test/${loserKey}`)
    expect(deleteMock).not.toHaveBeenCalledWith(winner.documentUrl)
    const saved = await fixture.reload(cert.id)
    expect(saved).toMatchObject({ documentUrl: winner.documentUrl, version: 2 })
    expect(saved.snapshot?.holder.lastName).toBe('Bianchi')
    const rows = await fixture.db.query.certificateCorrections.findMany({
      where: eq(fixture.schema.certificateCorrections.certificateId, cert.id),
    })
    expect(rows).toHaveLength(1)
  })

  it('changes nothing when the PDF cannot be stored', async () => {
    const cert = await issued()
    putMock.mockRejectedValueOnce(new Error('R2 down'))
    fixture.as('manager')

    const { error } = await correction.correctCertificate(cert.id, await valuesOf(cert.id, { lastName: 'Rossi' }))

    expect(error?.code).toBe('STORAGE_FAILED')
    const saved = await fixture.reload(cert.id)
    expect(saved).toMatchObject({ documentUrl: cert.documentUrl, version: 1 })
    expect(saved.snapshot).toEqual(cert.snapshot)
    expect(notifyMock).not.toHaveBeenCalled()
  })
})
