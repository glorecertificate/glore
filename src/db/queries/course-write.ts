import { z } from 'zod'

import { LOCALES } from '@/lib/i18n'

const SAFE_SCHEMES = new Set(['http', 'https', 'mailto', 'tel'])
const URL_KEYS = ['href', 'src', 'url']
const SCHEME = /^([a-z][a-z0-9+.-]*):/iu
const MAX_BATCH = 200
const MAX_INT = 2_147_483_647

const LEADING_BLANK = /^[\s\p{Cc}]+/u
const LINE_BREAKS = /[\t\n\r]/gu

const normalizeUrl = (value: string) => value.replace(LINE_BREAKS, '').replace(LEADING_BLANK, '')

const isSafeUrl = (value: string) => {
  const url = normalizeUrl(value)
  const scheme = SCHEME.exec(url)?.[1]
  if (!scheme) return true
  return SAFE_SCHEMES.has(scheme.toLowerCase())
}

const isUnsafeValue = (key: string, value: unknown) => {
  if (!URL_KEYS.includes(key) || value === null || value === undefined) return false
  return typeof value !== 'string' || !isSafeUrl(value)
}

const hasUnsafeUrl = (value: unknown) => {
  const stack: unknown[] = [value]
  while (stack.length > 0) {
    const current = stack.pop()
    if (Array.isArray(current)) {
      stack.push(...current)
      continue
    }
    if (!current || typeof current !== 'object') continue
    for (const [key, child] of Object.entries(current)) {
      if (isUnsafeValue(key, child)) return true
      if (child && typeof child === 'object') stack.push(child)
    }
  }
  return false
}

const localized = <T extends z.ZodType>(schema: T) => z.partialRecord(z.enum(LOCALES), schema.optional())

const id = z.number().int().min(-MAX_INT).max(MAX_INT).optional()
const parentId = z.number().int().positive().max(MAX_INT)
const text = localized(z.string())
const content = localized(
  z
    .array(z.looseObject({}))
    .refine(nodes => !hasUnsafeUrl(nodes), 'Unsafe URL')
    .nullable()
)

const batch = <T extends z.ZodType>(row: T) => z.array(row).max(MAX_BATCH)

export const lessonWriteSchema = batch(
  z.strictObject({
    id,
    courseId: parentId,
    title: text,
    content: content.nullish(),
    sortOrder: z.number().int().min(0).max(MAX_INT),
  })
)

export const questionWriteSchema = batch(
  z.strictObject({ id, lessonId: parentId, description: text, explanation: text.nullish() })
)

export const questionOptionWriteSchema = batch(
  z.strictObject({ id, questionId: parentId, content: text, isCorrect: z.boolean() })
)

export const evaluationWriteSchema = batch(z.strictObject({ id, lessonId: parentId, description: text }))

export const assessmentWriteSchema = z.strictObject({ id, lessonId: parentId, description: text.nullish() })

export type LessonWrite = z.input<typeof lessonWriteSchema>[number]
export type QuestionOptionWrite = z.input<typeof questionOptionWriteSchema>[number]

export type EvaluationWrite = z.input<typeof evaluationWriteSchema>[number]
