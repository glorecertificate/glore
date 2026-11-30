import { type NextRequest, NextResponse } from 'next/server'

import { authorizeEditorRequest } from '@/lib/api'
import { readLimitedBody } from '@/lib/http'
import { r2Put } from '@/lib/storage'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf']

const SIGNATURES: Record<string, { offset: number; bytes: number[] }[]> = {
  'application/pdf': [{ offset: 0, bytes: [0x25, 0x50, 0x44, 0x46, 0x2d] }],
  'image/gif': [
    { offset: 0, bytes: [0x47, 0x49, 0x46, 0x38, 0x37, 0x61] },
    { offset: 0, bytes: [0x47, 0x49, 0x46, 0x38, 0x39, 0x61] },
  ],
  'image/jpeg': [{ offset: 0, bytes: [0xff, 0xd8, 0xff] }],
  'image/png': [{ offset: 0, bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] }],
  'image/webp': [{ offset: 0, bytes: [0x52, 0x49, 0x46, 0x46] }],
}

const matchesSignature = (bytes: Uint8Array, contentType: string) => {
  const matches = (SIGNATURES[contentType] ?? []).some(({ bytes: expected, offset }) =>
    expected.every((byte, index) => bytes[offset + index] === byte)
  )
  if (contentType !== 'image/webp') return matches
  return matches && [0x57, 0x45, 0x42, 0x50].every((byte, index) => bytes[8 + index] === byte)
}

export const POST = async (request: NextRequest) => {
  const { response } = await authorizeEditorRequest(request, 'upload', 30)
  if (response) return response

  const declaredLength = Number(request.headers.get('content-length') ?? 0)
  if (declaredLength > MAX_FILE_SIZE) return NextResponse.json({ error: 'File too large' }, { status: 413 })

  const contentType = request.headers.get('content-type')
  if (!contentType) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

  if (!ALLOWED_MIME_TYPES.includes(contentType)) {
    return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 })
  }

  const { bytes, tooLarge } = await readLimitedBody(request.body, MAX_FILE_SIZE)
  if (tooLarge || !bytes) return NextResponse.json({ error: 'File too large' }, { status: 413 })
  if (bytes.byteLength === 0) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  if (!matchesSignature(bytes, contentType)) {
    return NextResponse.json({ error: 'File content does not match its type' }, { status: 415 })
  }
  const blob = new Blob([bytes], { type: contentType })

  const ext = contentType.split('/')[1]?.replace('jpeg', 'jpg') ?? 'bin'
  const key = `uploads/${crypto.randomUUID()}.${ext}`
  const url = await r2Put(key, blob, contentType)

  return NextResponse.json({ contentType, pathname: key, url })
}
