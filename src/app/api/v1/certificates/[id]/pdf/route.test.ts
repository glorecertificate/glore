import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  find: vi.fn(),
  limited: vi.fn(),
  pdf: vi.fn(),
  user: vi.fn(),
}))

vi.mock('@/actions/auth', () => ({ getAuthUser: mocks.user }))
vi.mock('@/actions/certificates/pdf', () => ({ certificatePdf: mocks.pdf }))
vi.mock('@/actions/certificates/queries', () => ({ findCertificate: mocks.find }))
vi.mock('@/lib/rate-limit', () => ({ clientAddress: () => Promise.resolve('127.0.0.1'), isRateLimited: mocks.limited }))

const { GET } = await import('@/app/api/v1/certificates/[id]/pdf/route')

const request = (id: string) =>
  GET(new Request(`https://glore.test/api/v1/certificates/${id}/pdf`), { params: Promise.resolve({ id }) })

describe('GET /api/v1/certificates/[id]/pdf', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.user.mockResolvedValue({ id: 'u1' })
    mocks.limited.mockResolvedValue(false)
    mocks.pdf.mockResolvedValue({ buffer: Buffer.from('%PDF'), handle: 'h1' })
  })

  it('renders the PDF of an approved certificate', async () => {
    mocks.find.mockResolvedValue({ data: { isApproved: true, isRevoked: false }, error: null })
    const response = await request('7')
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('application/pdf')
    expect(mocks.pdf).toHaveBeenCalledWith(7)
  })

  it('never renders a certificate that is not approved', async () => {
    mocks.find.mockResolvedValue({ data: { isApproved: false, isRevoked: false }, error: null })
    const response = await request('7')
    expect(response.status).toBe(404)
    expect(mocks.pdf).not.toHaveBeenCalled()
  })

  it('answers 410 for a revoked certificate', async () => {
    mocks.find.mockResolvedValue({ data: { isApproved: true, isRevoked: true }, error: null })
    const response = await request('7')
    expect(response.status).toBe(410)
    expect(mocks.pdf).not.toHaveBeenCalled()
  })
})
