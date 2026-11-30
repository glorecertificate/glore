'use server'

import 'server-only'

import { updateTag } from 'next/cache'

import { and, eq, inArray, isNull, max, ne } from 'drizzle-orm'
import { z } from 'zod'

import { buildCourseWith } from '@/actions/courses/helpers'
import { fetchLevelDescriptions } from '@/actions/courses/level-descriptions'
import { requireEditor } from '@/actions/guards'
import { db, transaction } from '@/db/client'
import { mapSequential } from '@/db/helpers'
import { recordEvent } from '@/db/mutations/activity-event'
import {
  deleteAssessments as deleteAssessmentRecords,
  deleteCourse as deleteCourseRecord,
  deleteEvaluations as deleteEvaluationRecords,
  deleteLessons as deleteLessonRecords,
  deleteQuestionOptions as deleteQuestionOptionRecords,
  deleteQuestions as deleteQuestionRecords,
} from '@/db/mutations/course'
import { languageChanges } from '@/db/queries/content-translation'
import { type Course, parseCourse } from '@/db/queries/course'
import { isCourseTitleValid, isReservedSlug, sanitizeOutcomes } from '@/db/queries/course-editing'
import {
  assessmentWriteSchema,
  evaluationWriteSchema,
  lessonWriteSchema,
  questionOptionWriteSchema,
  questionWriteSchema,
} from '@/db/queries/course-write'
import { DEFAULT_LESSON, parseLesson } from '@/db/queries/lesson'
import { hasEveryLevelDescription } from '@/db/queries/skill-choice'
import { SKILL_LEVELS, SKILL_LEVEL_DESCRIPTION_MAX_LENGTH } from '@/db/queries/skill-level-description'
import {
  assessments,
  courses,
  evaluations,
  lessons,
  questionOptions,
  questions,
  skillLevelDescriptions,
} from '@/db/schema'
import { type TableInsert, type TableUpdate } from '@/db/types'
import { CacheTag, courseTag } from '@/lib/cache'
import { type IntlRecord, LOCALES } from '@/lib/i18n'
import { isTempId, omit } from '@/lib/utils'

class RowNotFoundError extends Error {}

const invalidInput = () => ({ error: { code: 'INVALID_INPUT', message: 'Invalid course content' } })

const requireRow = <T>(rows: T[]) => {
  const [row] = rows
  if (!row) throw new RowNotFoundError()
  return row
}

const writeRows = async <T>(write: () => Promise<T>) => {
  try {
    return { data: await write() }
  } catch (e) {
    if (e instanceof RowNotFoundError) return { error: { code: 'NOT_FOUND', message: 'Row not found in its parent' } }
    throw e
  }
}

const nextActiveSortOrder = async () => {
  const result = await db
    .select({ value: max(courses.sortOrder) })
    .from(courses)
    .where(isNull(courses.archivedAt))
  return (result[0]?.value ?? 0) + 1
}

const resolveCourseUpdate = async (
  authUserId: string,
  course: TableUpdate<'courses'>
): Promise<TableUpdate<'courses'>> => {
  if (!('archivedAt' in course)) return course
  if (course.archivedAt) return { ...course, archivedById: authUserId, languages: [], sortOrder: null }
  return { ...course, archivedById: null, sortOrder: await nextActiveSortOrder() }
}

const sanitizeDetails = <T extends TableUpdate<'courses'>>(values: T): T => ({
  ...values,
  ...('outcomes' in values ? { outcomes: sanitizeOutcomes(values.outcomes) } : {}),
})

const revalidateCourseSlugs = (slugs: string[]) => {
  for (const slug of new Set(slugs)) updateTag(courseTag(slug))
  updateTag(CacheTag.Courses)
}

const persistedIds = (ids: number[]) => [...new Set(ids)].filter(id => !isTempId(id))

const slugsByCourseIds = async (courseIds: number[]) => {
  const ids = persistedIds(courseIds)
  if (ids.length === 0) return []
  const rows = await db.query.courses.findMany({ where: inArray(courses.id, ids), columns: { slug: true } })
  return rows.map(({ slug }) => slug)
}

const slugsByLessonIds = async (lessonIds: number[]) => {
  const ids = persistedIds(lessonIds)
  if (ids.length === 0) return []
  const rows = await db
    .select({ slug: courses.slug })
    .from(lessons)
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(inArray(lessons.id, ids))
  return rows.map(({ slug }) => slug)
}

const slugsByQuestionIds = async (questionIds: number[]) => {
  const ids = persistedIds(questionIds)
  if (ids.length === 0) return []
  const rows = await db
    .select({ slug: courses.slug })
    .from(questions)
    .innerJoin(lessons, eq(lessons.id, questions.lessonId))
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(inArray(questions.id, ids))
  return rows.map(({ slug }) => slug)
}

const slugsByOptionIds = async (optionIds: number[]) => {
  const ids = persistedIds(optionIds)
  if (ids.length === 0) return []
  const rows = await db
    .select({ slug: courses.slug })
    .from(questionOptions)
    .innerJoin(questions, eq(questions.id, questionOptions.questionId))
    .innerJoin(lessons, eq(lessons.id, questions.lessonId))
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(inArray(questionOptions.id, ids))
  return rows.map(({ slug }) => slug)
}

const slugsByEvaluationIds = async (evaluationIds: number[]) => {
  const ids = persistedIds(evaluationIds)
  if (ids.length === 0) return []
  const rows = await db
    .select({ slug: courses.slug })
    .from(evaluations)
    .innerJoin(lessons, eq(lessons.id, evaluations.lessonId))
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(inArray(evaluations.id, ids))
  return rows.map(({ slug }) => slug)
}

const slugsByAssessmentIds = async (assessmentIds: number[]) => {
  const ids = persistedIds(assessmentIds)
  if (ids.length === 0) return []
  const rows = await db
    .select({ slug: courses.slug })
    .from(assessments)
    .innerJoin(lessons, eq(lessons.id, assessments.lessonId))
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(inArray(assessments.id, ids))
  return rows.map(({ slug }) => slug)
}

export const checkSlugAvailable = async (slug: string, excludeId?: number) => {
  if (isReservedSlug(slug)) return false
  await requireEditor()

  const existing = await db.query.courses.findFirst({
    where: excludeId ? and(eq(courses.slug, slug), ne(courses.id, excludeId)) : eq(courses.slug, slug),
    columns: { id: true },
  })

  return !existing
}

export const createCourse = async (course: Omit<TableInsert<'courses'>, 'creatorId'>) => {
  if (isReservedSlug(course.slug)) return { error: { code: 'CONFLICT', message: 'Slug is reserved' } }
  const [authUser, sortOrder] = await Promise.all([requireEditor(), nextActiveSortOrder()])
  if (!isCourseTitleValid(course.title)) {
    return { error: { code: 'TITLE_TOO_LONG', message: 'Course title is too long' } }
  }

  const values = sanitizeDetails(
    omit(course as TableInsert<'courses'> & { id?: number }, ['archivedAt', 'archivedById', 'creatorId', 'id'])
  )
  const { created, lesson } = await transaction(async tx => {
    const [createdCourse] = await tx
      .insert(courses)
      .values({ ...values, creatorId: authUser.id, sortOrder })
      .returning()
    if (!createdCourse) throw new Error('Failed to create course')

    const [createdLesson] = await tx
      .insert(lessons)
      .values({
        courseId: createdCourse.id,
        sortOrder: 1,
        title: DEFAULT_LESSON.title,
        content: DEFAULT_LESSON.content,
      })
      .returning()
    if (!createdLesson) throw new Error('Failed to create lesson')

    return { created: createdCourse, lesson: parseLesson(createdLesson) }
  })

  updateTag(CacheTag.Courses)

  const full = await db.query.courses.findFirst({
    where: eq(courses.id, created.id),
    with: buildCourseWith(authUser.id),
  })
  if (!full) return { error: { code: 'NOT_FOUND', message: 'Course not found after creation' } }

  return {
    data: {
      ...parseCourse({
        ...full,
        lessons: full.lessons.map(l => ({ ...l, assessment: l.assessments[0] ?? null })),
      }),
      lessons: [lesson],
    },
  }
}

export const updateCourse = async (id: number, course: TableUpdate<'courses'>) => {
  if (course.slug && isReservedSlug(course.slug)) return { error: { code: 'CONFLICT', message: 'Slug is reserved' } }
  const authUser = await requireEditor()
  if (course.title !== undefined) {
    const stored = await db.query.courses.findFirst({ columns: { title: true }, where: eq(courses.id, id) })
    if (!isCourseTitleValid(course.title, stored?.title as Record<string, string> | null | undefined)) {
      return { error: { code: 'TITLE_TOO_LONG', message: 'Course title is too long' } }
    }
  }

  const values = await resolveCourseUpdate(
    authUser.id,
    sanitizeDetails(
      omit(course as TableUpdate<'courses'> & { id?: number }, ['archivedById', 'createdAt', 'creatorId', 'id'])
    )
  )

  const previous = values.languages
    ? await db.query.courses.findFirst({
        columns: { languages: true, slug: true, type: true },
        where: eq(courses.id, id),
      })
    : null
  const changes = languageChanges(previous?.languages, values.languages ?? [])

  const publishesSkill =
    (values.type ?? previous?.type) === 'skill' &&
    changes.some(({ published }) => published) &&
    !!values.languages?.length
  if (publishesSkill && !hasEveryLevelDescription((await fetchLevelDescriptions([id], { cache: false })).data?.[id])) {
    return { error: { code: 'DESCRIPTIONS_MISSING', message: 'A skill course needs its three level descriptions' } }
  }

  await transaction(async tx => {
    await tx.update(courses).set(values).where(eq(courses.id, id))
    await mapSequential(changes, ({ locale, published }) =>
      recordEvent(tx, {
        actorId: authUser.id,
        data: { entityId: id, entityType: 'course', locale, published, slug: values.slug ?? previous?.slug ?? '' },
        organizationId: null,
        type: 'course.locale_published',
      })
    )
  })

  const updated = await db.query.courses.findFirst({
    where: eq(courses.id, id),
    with: buildCourseWith(authUser?.id),
  })
  if (!updated) {
    return {
      error: {
        code: 'NOT_FOUND',
        message: 'Course not found',
      },
    }
  }

  updateTag(courseTag(updated.slug))
  updateTag(CacheTag.Courses)

  return {
    data: parseCourse({
      ...updated,
      lessons: updated.lessons.map(l => ({ ...l, assessment: l.assessments[0] ?? null })),
    }),
  }
}

export const deleteCourse = async (id: number) => {
  try {
    await requireEditor()

    const course = await db.query.courses.findFirst({ where: eq(courses.id, id), columns: { slug: true } })
    if (!course) return { data: null, error: { code: 'NOT_FOUND', message: 'Course not found' } }

    await transaction(tx => deleteCourseRecord(tx, id))

    updateTag(courseTag(course.slug))
    updateTag(CacheTag.Courses)

    return { data: true, error: null }
  } catch (e) {
    return {
      data: null,
      error: { code: 'DELETE_FAILED', message: e instanceof Error ? e.message : 'Failed to delete course' },
    }
  }
}

export const upsertLessons = async (input: z.input<typeof lessonWriteSchema>) => {
  await requireEditor()
  const parsed = lessonWriteSchema.safeParse(input)
  if (!parsed.success) return invalidInput()
  const values = parsed.data
  const written = await writeRows(() =>
    transaction(tx =>
      mapSequential(values, async ({ id, courseId, ...set }) =>
        parseLesson(
          requireRow(
            isTempId(id)
              ? await tx
                  .insert(lessons)
                  .values({
                    ...set,
                    courseId,
                    title: set.title as IntlRecord,
                    content: set.content as IntlRecord | null,
                  })
                  .returning()
              : await tx
                  .update(lessons)
                  .set({ ...set, title: set.title as IntlRecord, content: set.content as IntlRecord | null })
                  .where(and(eq(lessons.id, id as number), eq(lessons.courseId, courseId)))
                  .returning()
          )
        )
      )
    )
  )
  if ('error' in written) return written

  revalidateCourseSlugs(await slugsByCourseIds(values.map(({ courseId }) => courseId)))

  return written
}

export const deleteLessons = async (rawIds: number[]) => {
  const ids = persistedIds(rawIds)
  if (ids.length === 0) return { data: true }
  const [, slugs] = await Promise.all([requireEditor(), slugsByLessonIds(ids)])
  await transaction(tx => deleteLessonRecords(tx, ids))
  revalidateCourseSlugs(slugs)
  return { data: true }
}

export const reorderCourses = async (items: Pick<Course, 'id' | 'slug'>[]) => {
  await requireEditor()
  await transaction(tx =>
    mapSequential(
      items.map(({ id }, i) => ({ id, sortOrder: i + 1 })),
      ({ id, sortOrder }) => tx.update(courses).set({ sortOrder }).where(eq(courses.id, id))
    )
  )
  revalidateCourseSlugs(items.map(({ slug }) => slug))
  return { data: true }
}

export const upsertQuestions = async (input: z.input<typeof questionWriteSchema>) => {
  await requireEditor()
  const parsed = questionWriteSchema.safeParse(input)
  if (!parsed.success) return invalidInput()
  const values = parsed.data
  const returning = { id: questions.id, description: questions.description, explanation: questions.explanation }
  const written = await writeRows(() =>
    transaction(tx =>
      mapSequential(values, async ({ id, lessonId, ...set }) =>
        requireRow(
          isTempId(id)
            ? await tx
                .insert(questions)
                .values({
                  ...set,
                  lessonId,
                  description: set.description as IntlRecord,
                  explanation: set.explanation as IntlRecord | null,
                })
                .returning(returning)
            : await tx
                .update(questions)
                .set({
                  ...set,
                  description: set.description as IntlRecord,
                  explanation: set.explanation as IntlRecord | null,
                })
                .where(and(eq(questions.id, id as number), eq(questions.lessonId, lessonId)))
                .returning(returning)
        )
      )
    )
  )
  if ('error' in written) return written
  revalidateCourseSlugs(await slugsByLessonIds(values.map(({ lessonId }) => lessonId)))
  return written
}

export const deleteQuestions = async (rawIds: number[]) => {
  const ids = persistedIds(rawIds)
  if (ids.length === 0) return { data: true }
  const [, slugs] = await Promise.all([requireEditor(), slugsByQuestionIds(ids)])
  await transaction(tx => deleteQuestionRecords(tx, ids))
  revalidateCourseSlugs(slugs)
  return { data: true }
}

export const upsertQuestionOptions = async (input: z.input<typeof questionOptionWriteSchema>) => {
  await requireEditor()
  const parsed = questionOptionWriteSchema.safeParse(input)
  if (!parsed.success) return invalidInput()
  const values = parsed.data
  const written = await writeRows(() =>
    transaction(tx =>
      mapSequential(values, async ({ id, questionId, ...set }) =>
        requireRow(
          isTempId(id)
            ? await tx
                .insert(questionOptions)
                .values({ ...set, questionId, content: set.content as IntlRecord })
                .returning({ id: questionOptions.id })
            : await tx
                .update(questionOptions)
                .set({ ...set, content: set.content as IntlRecord })
                .where(and(eq(questionOptions.id, id as number), eq(questionOptions.questionId, questionId)))
                .returning({ id: questionOptions.id })
        )
      )
    )
  )
  if ('error' in written) return written
  revalidateCourseSlugs(await slugsByQuestionIds(values.map(({ questionId }) => questionId)))
  return written
}

export const deleteQuestionOptions = async (rawIds: number[]) => {
  const ids = persistedIds(rawIds)
  if (ids.length === 0) return { data: true }
  const [, slugs] = await Promise.all([requireEditor(), slugsByOptionIds(ids)])
  await transaction(tx => deleteQuestionOptionRecords(tx, ids))
  revalidateCourseSlugs(slugs)
  return { data: true }
}

export const upsertEvaluations = async (input: z.input<typeof evaluationWriteSchema>) => {
  await requireEditor()
  const parsed = evaluationWriteSchema.safeParse(input)
  if (!parsed.success) return invalidInput()
  const values = parsed.data
  const returning = { id: evaluations.id, description: evaluations.description }
  const written = await writeRows(() =>
    transaction(tx =>
      mapSequential(values, async ({ id, lessonId, ...set }) =>
        requireRow(
          isTempId(id)
            ? await tx
                .insert(evaluations)
                .values({ ...set, lessonId, description: set.description as IntlRecord })
                .returning(returning)
            : await tx
                .update(evaluations)
                .set({ ...set, description: set.description as IntlRecord })
                .where(and(eq(evaluations.id, id as number), eq(evaluations.lessonId, lessonId)))
                .returning(returning)
        )
      )
    )
  )
  if ('error' in written) return written
  revalidateCourseSlugs(await slugsByLessonIds(values.map(({ lessonId }) => lessonId)))
  return written
}

export const deleteEvaluations = async (rawIds: number[]) => {
  const ids = persistedIds(rawIds)
  if (ids.length === 0) return { data: true }
  const [, slugs] = await Promise.all([requireEditor(), slugsByEvaluationIds(ids)])
  await transaction(tx => deleteEvaluationRecords(tx, ids))
  revalidateCourseSlugs(slugs)
  return { data: true }
}

export const upsertAssessment = async (input: z.input<typeof assessmentWriteSchema>) => {
  await requireEditor()
  const parsed = assessmentWriteSchema.safeParse(input)
  if (!parsed.success) return invalidInput()
  const { id, lessonId, ...set } = parsed.data
  const description = set.description as IntlRecord | null | undefined
  const returning = { id: assessments.id, description: assessments.description }
  const results = await (isTempId(id)
    ? db.insert(assessments).values({ lessonId, description }).returning(returning)
    : db
        .update(assessments)
        .set({ description })
        .where(and(eq(assessments.id, id as number), eq(assessments.lessonId, lessonId)))
        .returning(returning))
  const assessment = results[0]
  if (!assessment) return { error: { code: 'INSERT_FAILED', message: 'Failed to upsert assessment' } }
  revalidateCourseSlugs(await slugsByLessonIds([lessonId]))
  return { data: assessment }
}

export const deleteAssessment = async (id: number) => {
  if (isTempId(id)) return { data: true }
  const [, slugs] = await Promise.all([requireEditor(), slugsByAssessmentIds([id])])
  await transaction(tx => deleteAssessmentRecords(tx, [id]))
  revalidateCourseSlugs(slugs)
  return { data: true }
}

const levelDescriptionsSchema = z
  .array(
    z.object({
      assessmentId: z.number().int().positive(),
      description: z.strictObject(
        Object.fromEntries(LOCALES.map(locale => [locale, z.string().trim().max(SKILL_LEVEL_DESCRIPTION_MAX_LENGTH)]))
      ),
      id: z.number().int().optional(),
      level: z.enum(SKILL_LEVELS),
    })
  )
  .max(30)

const skillAssessmentIds = async (assessmentIds: number[]) => {
  if (assessmentIds.length === 0) return []
  const rows = await db
    .select({ id: assessments.id })
    .from(assessments)
    .innerJoin(lessons, eq(lessons.id, assessments.lessonId))
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .where(and(inArray(assessments.id, assessmentIds), eq(courses.type, 'skill')))
  return rows.map(({ id }) => id)
}

export const upsertLevelDescriptions = async (input: z.input<typeof levelDescriptionsSchema>) => {
  await requireEditor()
  const parsed = levelDescriptionsSchema.safeParse(input)
  if (!parsed.success) return { error: { code: 'INVALID_INPUT', message: 'Invalid level descriptions' } }
  const values = parsed.data
  const assessmentIds = [...new Set(values.map(({ assessmentId }) => assessmentId))]
  if ((await skillAssessmentIds(assessmentIds)).length !== assessmentIds.length) {
    return { error: { code: 'NOT_FOUND', message: 'Level descriptions belong to a skill course assessment' } }
  }
  const result = await transaction(tx =>
    mapSequential(values, ({ assessmentId, description, level }) =>
      tx
        .insert(skillLevelDescriptions)
        .values({ assessmentId, description: description as IntlRecord, level })
        .onConflictDoUpdate({
          set: { description: description as IntlRecord },
          target: [skillLevelDescriptions.assessmentId, skillLevelDescriptions.level],
        })
        .returning({ id: skillLevelDescriptions.id, level: skillLevelDescriptions.level })
    )
  )
  revalidateCourseSlugs(await slugsByAssessmentIds(assessmentIds))
  return { data: result.map(rows => rows[0] ?? null) }
}

export const deleteLevelDescriptions = async (rawIds: number[]) => {
  const ids = persistedIds(rawIds)
  if (ids.length === 0) return { data: true }
  await requireEditor()
  const rows = await db
    .select({ assessmentId: skillLevelDescriptions.assessmentId })
    .from(skillLevelDescriptions)
    .where(inArray(skillLevelDescriptions.id, ids))
  await db.delete(skillLevelDescriptions).where(inArray(skillLevelDescriptions.id, ids))
  revalidateCourseSlugs(await slugsByAssessmentIds(rows.map(({ assessmentId }) => assessmentId)))
  return { data: true }
}
