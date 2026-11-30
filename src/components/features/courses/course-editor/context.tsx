'use client'

import { createContext, use, useEffect, useRef, useState } from 'react'

import { type Locale } from 'next-intl'
import { parseAsInteger, parseAsStringEnum, useQueryState } from 'nuqs'

import {
  deleteAssessment,
  deleteEvaluations,
  deleteLessons,
  deleteLevelDescriptions,
  deleteQuestionOptions,
  deleteQuestions,
  updateCourse,
  upsertAssessment,
  upsertEvaluations,
  upsertLessons,
  upsertLevelDescriptions,
  upsertQuestionOptions,
  upsertQuestions,
} from '@/actions/courses/management'
import { markTranslationsEdited } from '@/actions/translations/states'
import { COURSE_PARAMS } from '@/components/features/courses/course-editor/params'
import {
  fillKey,
  listEditorFields,
  readLocale,
  sameValue,
  writeLocale,
} from '@/components/features/courses/course-editor/translation-fields'
import { type TranslatedField } from '@/components/features/translations/use-translate'
import { type Course } from '@/db/queries/course'
import { type EvaluationWrite, type LessonWrite, type QuestionOptionWrite } from '@/db/queries/course-write'
import { Lesson, parseLesson } from '@/db/queries/lesson'
import { SKILL_LEVELS } from '@/db/queries/skill-level-description'
import { type TableUpdate } from '@/db/types'
import { DEFAULT_LOCALE, type IntlRecord, LOCALES } from '@/lib/i18n'
import { hasText as hasTranslatableText } from '@/lib/translate'
import { isTempId, tempId } from '@/lib/utils'
import { messages } from '~/config/i18n.json'

interface CourseProviderOptions {
  course: Course
  language: Locale
  step: number
}

interface CourseStatus {
  hasContent: boolean
  hasContentUpdates: boolean
  hasDescriptionUpdates: boolean
  hasTitle: boolean
  hasTitleUpdates: boolean
  hasUpdates: boolean
  isFulfilled: boolean
  published: boolean
}

const paramOptions = {
  clearOnDefault: false,
  shallow: true,
} as const

const defaultLessonContent = [{ type: 'p', children: [{ text: '' }] }]

/** Treats null, undefined, empty string, empty array, and a single empty paragraph as equivalent (null). */
export const normalizeContent = (content: unknown): unknown => {
  if (!content) return null
  if (typeof content === 'string' && content.trim() === '') return null
  if (Array.isArray(content) && content.length === 0) return null
  if (
    Array.isArray(content) &&
    content.length === 1 &&
    (content[0].type === 'p' || content[0].type === 'paragraph') &&
    Array.isArray(content[0].children) &&
    content[0].children.length === 1 &&
    content[0].children[0].text === ''
  ) {
    return null
  }
  return content
}

const stripNodeId = (key: string, value: unknown) => (key === 'id' && typeof value === 'string' ? undefined : value)

const contentStringCache = new WeakMap<object, string>()

const stringifyContent = (content: unknown): string => {
  const normalized = normalizeContent(content)
  if (!normalized) return ''
  if (!Array.isArray(normalized)) return JSON.stringify(normalized, stripNodeId)
  const cached = contentStringCache.get(normalized)
  if (cached !== undefined) return cached
  const result = JSON.stringify(normalized, stripNodeId)
  contentStringCache.set(normalized, result)
  return result
}

const mergeLocale = <T,>(
  current: Record<string, T> | null | undefined,
  initial: Record<string, T> | null | undefined,
  locale: Locale
): Record<string, T> | null | undefined => {
  if (!current && !initial) return current === null || initial === null ? null : undefined
  if (!initial) return current
  const result: Record<string, T> = { ...initial }
  if (current && locale in current) result[locale] = current[locale]
  return result
}

const levelText = (
  levels: { description?: Record<string, string> | null; level: string }[] | undefined,
  level: string,
  locale: Locale
) => (levels ?? []).find(item => item.level === level)?.description?.[locale] ?? ''

const lessonChanged = (lesson: Lesson, initialLesson: Partial<Lesson>, locale: Locale) => {
  if (lesson.title?.[locale] !== initialLesson.title?.[locale]) return true

  const initialContent = (initialLesson.content as IntlRecord | undefined)?.[locale]
  const currentContent = (lesson.content as IntlRecord | undefined)?.[locale]
  if (stringifyContent(initialContent) !== stringifyContent(currentContent)) return true

  const qs0 = (initialLesson.questions ?? []) as Lesson['questions']
  const qs1 = lesson.questions ?? []
  if (qs0.length !== qs1.length) return true
  if (
    qs1.some((q1, j) => {
      const q0 = qs0[j]
      if (!q0 || q0.id !== q1.id) return true
      if ((q0.description as IntlRecord)?.[locale] !== (q1.description as IntlRecord)?.[locale]) return true
      if ((q0.explanation?.[locale] ?? '') !== ((q1.explanation as IntlRecord | undefined)?.[locale] ?? '')) {
        return true
      }
      const os0 = q0.options ?? []
      const os1 = q1.options ?? []
      if (os0.length !== os1.length) return true
      return os1.some((o1, k) => {
        const o0 = os0[k]
        if (!o0 || o0.id !== o1.id) return true
        if (((o0.content as IntlRecord)?.[locale] ?? '') !== ((o1.content as IntlRecord)?.[locale] ?? '')) {
          return true
        }
        return !!o0.isCorrect !== !!o1.isCorrect
      })
    })
  ) {
    return true
  }

  const evs0 = (initialLesson.evaluations ?? []) as Array<{ id: number; description: IntlRecord }>
  const evs1 = lesson.evaluations ?? []
  if (evs0.length !== evs1.length) return true
  if (
    evs0.some(
      (e, j) => e.id !== evs1[j]?.id || e.description?.[locale] !== (evs1[j]?.description as IntlRecord)?.[locale]
    )
  ) {
    return true
  }

  const initialAssessmentDesc = initialLesson.assessment?.description?.[locale]
  const currentAssessmentDesc = (lesson.assessment?.description as IntlRecord | undefined)?.[locale]
  if (initialLesson.assessment?.id !== lesson.assessment?.id || initialAssessmentDesc !== currentAssessmentDesc) {
    return true
  }

  return SKILL_LEVELS.some(
    level =>
      levelText(initialLesson.assessment?.levelDescriptions, level, locale) !==
      levelText(lesson.assessment?.levelDescriptions, level, locale)
  )
}

const ensureLesson = (course: Course): Course => {
  if (course.lessons.length > 0) return course
  const defaultLesson = parseLesson({
    id: tempId(),
    title: messages.defaultLessonTitle,
    content: LOCALES.reduce((content, locale) => ({ ...content, [locale]: defaultLessonContent }), {} as IntlRecord),
    sortOrder: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    assessment: null,
    userLessons: [],
    questions: [],
    evaluations: [],
    contributions: [],
  })
  return { ...course, lessons: [defaultLesson] }
}

const useCourseProvider = (options: CourseProviderOptions) => {
  const [language, setLanguage] = useQueryState(
    COURSE_PARAMS.LANGUAGE,
    parseAsStringEnum(LOCALES).withOptions(paramOptions).withDefault(options.language)
  )

  const [rawStep, setStep] = useQueryState(
    COURSE_PARAMS.STEP,
    parseAsInteger.withOptions(paramOptions).withDefault(options.step)
  )
  const [initialCourse] = useState(() => structuredClone(ensureLesson(options.course)))
  const courseRef = useRef(initialCourse)
  const [course, setCourse] = useState(() => ensureLesson(options.course))
  const [savedCourse, setSavedCourse] = useState(initialCourse)
  const [saveVersion, setSaveVersion] = useState(0)

  const courseSnapshotRef = useRef(course)
  courseSnapshotRef.current = course
  const contentFlushRef = useRef<(() => unknown) | null>(null)
  const [lessonKeys, setLessonKeys] = useState<Record<number, number>>({})
  const [contentVersions, setContentVersions] = useState<Record<number, number>>({})

  const step = Math.min(Math.max(rawStep, 1), course.lessons.length)

  const applyTranslated = (event: TranslatedField, seen: ReadonlyMap<string, unknown>) => {
    const latest = courseSnapshotRef.current
    const field = listEditorFields(latest).find(item => item.key === event.key)
    if (!field) return
    const current = readLocale(field, latest, event.locale)
    if (hasTranslatableText(current) && !sameValue(current, seen.get(fillKey(event.locale, event.key)))) return
    setCourse(prev => {
      const target = listEditorFields(prev).find(item => item.key === event.key)
      return target ? writeLocale(target, prev, event.locale, event.value) : prev
    })
    if (field.key.endsWith(':content') && field.lessonId !== null) {
      const lessonId = field.lessonId
      setContentVersions(previous => ({ ...previous, [lessonId]: (previous[lessonId] ?? 0) + 1 }))
    }
  }

  useEffect(() => {
    if (step === rawStep) return
    setStep(step, { history: 'replace' })
  }, [rawStep, setStep, step])

  const currentLesson = {
    ...(course.lessons[step - 1] ?? course.lessons[0]),
    isFirst: step === 1,
    isLast: step === course.lessons.length,
  }

  const status = LOCALES.reduce(
    (courseState, locale) => {
      const published = !!course.languages?.includes(locale)

      const initialTitle = savedCourse.title[locale]
      const title = course.title[locale]
      const hasTitle = !!title && title.trim().length > 0
      const hasTitleUpdates = hasTitle && initialTitle !== title

      const initialDescription = savedCourse.description?.[locale]
      const currentDescription = course.description?.[locale]
      const hasDescriptionUpdates = currentDescription !== initialDescription

      const hasContent = course.lessons.every(lesson => {
        const content = (lesson.content as IntlRecord)?.[locale]
        const hasText =
          Array.isArray(content) &&
          content.some(block =>
            block.children?.some((child: { text?: string }) => child.text && child.text.trim().length > 0)
          )

        return lesson.title?.[locale] && lesson.title[locale].trim().length > 0 && hasText
      })
      const hasRemovedLessons = course.lessons.length !== savedCourse.lessons.length
      const hasContentUpdates = course.lessons.some((lesson, i) =>
        lessonChanged(lesson, savedCourse.lessons[i] || {}, locale)
      )

      const hasUpdates = hasTitleUpdates || hasContentUpdates || hasDescriptionUpdates || hasRemovedLessons
      const isFulfilled = hasTitle && hasContent

      return {
        ...courseState,
        [locale]: {
          published,
          hasTitle,
          hasTitleUpdates,
          hasContent,
          hasContentUpdates,
          hasDescriptionUpdates,
          hasUpdates,
          isFulfilled,
        } satisfies CourseStatus,
      }
    },
    {} as Record<Locale, CourseStatus>
  )

  const languageStatus = status[language]

  const hasAnyUpdates = Object.values(status).some(s => s.hasUpdates)

  const editCourse = async (payload: TableUpdate<'courses'>) => {
    setCourse(
      prev =>
        ({
          ...prev,
          ...payload,
          languages: payload.languages ?? prev.languages,
        }) as Course
    )
    const result = await updateCourse(courseSnapshotRef.current.id, payload)
    if (result && !('error' in result)) {
      courseRef.current = { ...courseRef.current, ...payload } as Course
      setSavedCourse(courseRef.current)
    }
    return result
  }

  const saveCourse = async ({ locale, publish }: { locale: Locale; publish?: boolean | null }) => {
    const pendingContent = contentFlushRef.current?.() ?? null

    const snapshot = courseSnapshotRef.current
    const current = pendingContent
      ? {
          ...snapshot,
          lessons: snapshot.lessons.map((lesson, i) =>
            i === step - 1
              ? { ...lesson, content: { ...(lesson.content as IntlRecord), [locale]: pendingContent } as IntlRecord }
              : lesson
          ),
        }
      : snapshot
    const initial = courseRef.current
    const { id, lessons } = current

    const lessonsPayload: Array<{ tempKey?: number; value: LessonWrite }> = []
    const idMap = new Map<number, number>()
    const questionIdMap = new Map<number, number>()
    const optionIdMap = new Map<number, number>()
    const evaluationIdMap = new Map<number, number>()
    const assessmentIdMap = new Map<number, number>()
    const levelIdMap = new Map<number, number>()
    const initialLessonMap = new Map(initial.lessons.map(l => [l.id, l]))
    const courseTextChanged =
      current.title?.[locale] !== initial.title?.[locale] ||
      current.description?.[locale] !== initial.description?.[locale]
    const editedLessons = lessons.filter(lesson =>
      lessonChanged(lesson, (isTempId(lesson.id) ? undefined : initialLessonMap.get(lesson.id)) ?? {}, locale)
    )

    const removedLessonIds = initial.lessons.reduce<number[]>((ids, lesson) => {
      if (isTempId(lesson.id)) return ids
      if (lessons.some(({ id: lessonId }) => lessonId === lesson.id)) return ids
      ids.push(lesson.id!)
      return ids
    }, [])
    if (removedLessonIds.length > 0) {
      const result = await deleteLessons(removedLessonIds)
      if (result && 'error' in result) throw result.error
    }

    for (const [lessonIndex, lesson] of lessons.entries()) {
      const initialLesson = isTempId(lesson.id) ? undefined : initialLessonMap.get(lesson.id)
      const isNew = !initialLesson
      const lessonUpdates: Record<string, unknown> = {}

      const titleDiffers = isNew || lesson.title?.[locale] !== initialLesson?.title?.[locale]
      if (titleDiffers) {
        lessonUpdates.title = mergeLocale(lesson.title, initialLesson?.title, locale)
      }

      const initialContent = (initialLesson?.content as IntlRecord | undefined)?.[locale]
      const currentContent = (lesson.content as IntlRecord | undefined)?.[locale]
      const contentDiffers = isNew || stringifyContent(initialContent) !== stringifyContent(currentContent)
      if (contentDiffers) {
        lessonUpdates.content = mergeLocale(
          lesson.content as IntlRecord | null | undefined,
          initialLesson?.content as IntlRecord | null | undefined,
          locale
        )
      }

      if (isNew || lesson.sortOrder !== initialLesson?.sortOrder) {
        lessonUpdates.sortOrder = lesson.sortOrder ?? lessonIndex + 1
      }

      if (Object.keys(lessonUpdates).length > 0) {
        lessonsPayload.push({
          tempKey: isNew ? lesson.id : undefined,
          value: {
            ...lessonUpdates,
            id: isNew ? undefined : lesson.id,
            title: (lessonUpdates.title ?? lesson.title) as IntlRecord,
            courseId: id,
            sortOrder: (lessonUpdates.sortOrder as number | undefined) ?? lesson.sortOrder ?? lessonIndex + 1,
          } as unknown as LessonWrite,
        })
      }
    }

    if (lessonsPayload.length > 0) {
      const result = await upsertLessons(lessonsPayload.map(({ value }) => value))
      if (result && 'error' in result) throw result.error
      const collectedKeys: Record<number, number> = {}
      for (const [i, { tempKey }] of lessonsPayload.entries()) {
        const realId = result.data[i]?.id
        if (tempKey !== undefined && realId !== undefined && tempKey !== realId) {
          idMap.set(tempKey, realId)
          collectedKeys[realId] = lessonKeys[tempKey] ?? tempKey
        }
      }
      if (idMap.size > 0) {
        setLessonKeys(previous => ({ ...previous, ...collectedKeys }))
        setCourse(prev => ({
          ...prev,
          lessons: prev.lessons.map(l => {
            const newId = idMap.get(l.id!)
            if (newId === undefined) return l
            return { ...l, id: newId }
          }),
        }))
      }
    }

    await Promise.all(
      lessons.map(async lesson => {
        const lessonId = idMap.get(lesson.id!) ?? lesson.id!
        if (isTempId(lessonId)) return
        const initialLesson = isTempId(lesson.id) ? undefined : initialLessonMap.get(lesson.id)
        const initialQuestionMap = new Map((initialLesson?.questions ?? []).map(q => [q.id, q]))
        const initialEvalMap = new Map((initialLesson?.evaluations ?? []).map(e => [e.id, e]))

        const initialQuestionIds = new Set((initialLesson?.questions ?? []).map(q => q.id))
        const currentQuestionIds = new Set(lesson.questions.map(q => q.id))
        const removedQuestionIds = [...initialQuestionIds].filter(qId => !currentQuestionIds.has(qId))

        if (removedQuestionIds.length > 0) {
          const removedOptionIds = (initialLesson?.questions ?? []).reduce<number[]>((ids, q) => {
            if (removedQuestionIds.includes(q.id)) ids.push(...q.options.map(o => o.id))
            return ids
          }, [])
          if (removedOptionIds.length > 0) await deleteQuestionOptions(removedOptionIds)
          await deleteQuestions(removedQuestionIds)
        }

        await Promise.all(
          lesson.questions.map(async q => {
            const existing = initialQuestionMap.get(q.id)
            const questionChanged =
              !existing ||
              existing.description?.[locale] !== (q.description as IntlRecord | undefined)?.[locale] ||
              (existing.explanation?.[locale] ?? null) !== ((q.explanation as IntlRecord | undefined)?.[locale] ?? null)

            let questionId = q.id
            if (!existing) {
              const result = await upsertQuestions([
                {
                  lessonId,
                  description: mergeLocale(q.description as IntlRecord, undefined, locale) as IntlRecord,
                  explanation: mergeLocale(q.explanation as IntlRecord | null | undefined, null, locale),
                },
              ])
              if ('error' in result) throw result.error
              questionId = result.data[0]?.id ?? q.id
              if (questionId !== q.id) questionIdMap.set(q.id, questionId)
            }

            if (existing && questionChanged) {
              const result = await upsertQuestions([
                {
                  id: q.id,
                  lessonId,
                  description: mergeLocale(q.description as IntlRecord, existing.description, locale) as IntlRecord,
                  explanation: mergeLocale(
                    q.explanation as IntlRecord | null | undefined,
                    existing.explanation ?? null,
                    locale
                  ),
                },
              ])
              if ('error' in result) throw result.error
            }

            if (isTempId(questionId)) return

            const initialOptions = existing?.options ?? []
            const initialOptionMap = new Map(initialOptions.map(o => [o.id, o]))
            const currentOptionIds = new Set(q.options.map(o => o.id))
            const removedOptionIds = initialOptions.reduce<number[]>((ids, o) => {
              if (!currentOptionIds.has(o.id)) ids.push(o.id)
              return ids
            }, [])

            const optionsToUpsert = q.options.reduce<Array<{ tempId?: number; value: QuestionOptionWrite }>>(
              (rows, o) => {
                const existingOption = initialOptionMap.get(o.id)
                const changed =
                  !existingOption ||
                  (existingOption.content as IntlRecord | undefined)?.[locale] !==
                    (o.content as IntlRecord | undefined)?.[locale] ||
                  !!existingOption.isCorrect !== !!o.isCorrect
                if (!changed) return rows
                rows.push({
                  tempId: existingOption ? undefined : o.id,
                  value: {
                    id: existingOption ? o.id : undefined,
                    questionId,
                    content: mergeLocale(
                      o.content as IntlRecord,
                      existingOption?.content as IntlRecord | undefined,
                      locale
                    ) as IntlRecord,
                    isCorrect: !!o.isCorrect,
                  },
                })
                return rows
              },
              []
            )

            if (optionsToUpsert.length > 0) {
              const result = await upsertQuestionOptions(optionsToUpsert.map(row => row.value))
              if ('error' in result) throw result.error
              for (const [i, row] of optionsToUpsert.entries()) {
                const realId = result.data[i]?.id
                if (row.tempId !== undefined && realId !== undefined) optionIdMap.set(row.tempId, realId)
              }
            }
            if (removedOptionIds.length > 0) await deleteQuestionOptions(removedOptionIds)
          })
        )

        const initialEvalIds = new Set((initialLesson?.evaluations ?? []).map(e => e.id))
        const currentEvalIds = new Set(lesson.evaluations.map(e => e.id))
        const removedEvalIds = [...initialEvalIds].filter(eId => !currentEvalIds.has(eId))

        const evalsToUpsert = lesson.evaluations.reduce<Array<{ tempKey?: number; value: EvaluationWrite }>>(
          (rows, e) => {
            const existing = initialEvalMap.get(e.id)
            if (existing && existing.description?.[locale] === (e.description as IntlRecord | undefined)?.[locale]) {
              return rows
            }
            rows.push({
              tempKey: existing ? undefined : e.id,
              value: {
                id: existing ? e.id : undefined,
                lessonId,
                description: mergeLocale(e.description as IntlRecord, existing?.description, locale) as IntlRecord,
              },
            })
            return rows
          },
          []
        )

        if (evalsToUpsert.length > 0) {
          const result = await upsertEvaluations(evalsToUpsert.map(({ value }) => value))
          if ('error' in result) throw result.error
          for (const [i, { tempKey }] of evalsToUpsert.entries()) {
            const realId = result.data[i]?.id
            if (tempKey !== undefined && realId !== undefined) evaluationIdMap.set(tempKey, realId)
          }
        }
        if (removedEvalIds.length > 0) await deleteEvaluations(removedEvalIds)

        const hadAssessment = !!initialLesson?.assessment
        const hasAssessment = !!lesson.assessment

        if (hasAssessment && lesson.assessment) {
          const initialDesc = initialLesson?.assessment?.description?.[locale]
          const currentDesc = (lesson.assessment?.description as IntlRecord | undefined)?.[locale]
          const descriptionChanged = !hadAssessment || initialDesc !== currentDesc

          if (descriptionChanged && lesson.assessment) {
            const result = await upsertAssessment({
              id: hadAssessment ? lesson.assessment.id : undefined,
              lessonId,
              description: mergeLocale(
                lesson.assessment.description as IntlRecord,
                initialLesson?.assessment?.description,
                locale
              ),
            })
            if ('error' in result) throw result.error
            const realId = result.data?.id
            if (realId !== undefined && realId !== lesson.assessment.id) {
              assessmentIdMap.set(lesson.assessment.id, realId)
            }
          }

          const assessmentId = assessmentIdMap.get(lesson.assessment.id) ?? lesson.assessment.id
          const initialLevels = initialLesson?.assessment?.levelDescriptions ?? []
          const changedLevels = (lesson.assessment.levelDescriptions ?? []).flatMap(item => {
            const before = initialLevels.find(({ level }) => level === item.level)
            if (levelText(initialLevels, item.level, locale) === (item.description?.[locale] ?? '')) return []
            const description = mergeLocale(item.description as IntlRecord, before?.description, locale) as IntlRecord
            return [{ before, description, item }]
          })
          const emptied = changedLevels.filter(({ description }) => LOCALES.every(code => !description[code]?.trim()))
          const filled = changedLevels.filter(({ description }) => LOCALES.some(code => description[code]?.trim()))

          if (filled.length > 0) {
            const result = await upsertLevelDescriptions(
              filled.map(({ description, item }) => ({ assessmentId, description, level: item.level }))
            )
            if ('error' in result) throw result.error
            for (const [i, { item }] of filled.entries()) {
              const realId = result.data[i]?.id
              if (realId !== undefined && realId !== item.id) levelIdMap.set(item.id, realId)
            }
          }
          const removedLevelIds = emptied.flatMap(({ before }) => (before ? [before.id] : []))
          if (removedLevelIds.length > 0) await deleteLevelDescriptions(removedLevelIds)
        }

        if (!hasAssessment && hadAssessment && initialLesson?.assessment) {
          await deleteAssessment(initialLesson.assessment.id)
        }
      })
    )

    const remapId = (map: Map<number, number>, value: number) => map.get(value) ?? value

    if (
      questionIdMap.size > 0 ||
      optionIdMap.size > 0 ||
      evaluationIdMap.size > 0 ||
      assessmentIdMap.size > 0 ||
      levelIdMap.size > 0
    ) {
      setCourse(prev => ({
        ...prev,
        lessons: prev.lessons.map(l => ({
          ...l,
          questions: l.questions.map(q => ({
            ...q,
            id: remapId(questionIdMap, q.id),
            options: q.options.map(o => ({ ...o, id: remapId(optionIdMap, o.id) })),
          })),
          evaluations: l.evaluations.map(e => ({ ...e, id: remapId(evaluationIdMap, e.id) })),
          assessment: l.assessment
            ? {
                ...l.assessment,
                id: remapId(assessmentIdMap, l.assessment.id),
                levelDescriptions: (l.assessment.levelDescriptions ?? []).map(item => ({
                  ...item,
                  assessmentId: remapId(assessmentIdMap, item.assessmentId),
                  id: remapId(levelIdMap, item.id),
                })),
              }
            : l.assessment,
        })),
      }))
    }

    const coursePayload: Record<string, unknown> = {}

    if (current.title?.[locale] !== initial.title?.[locale]) {
      coursePayload.title = mergeLocale(current.title, initial.title, locale)
    }
    if (current.description?.[locale] !== initial.description?.[locale]) {
      coursePayload.description = mergeLocale(current.description, initial.description, locale)
    }

    const nonLocaleKeys = ['icon', 'type', 'slug', 'sortOrder', 'archivedAt'] as const
    for (const key of nonLocaleKeys) {
      if (JSON.stringify(current[key]) !== JSON.stringify(initial[key])) {
        coursePayload[key] = current[key]
      }
    }

    const existingLanguages = (initial.languages ?? []) as Locale[]
    let nextLanguages: Locale[] | undefined
    if (publish === true) {
      nextLanguages = [...new Set([...existingLanguages, locale])]
    }
    if (publish === false) {
      nextLanguages = existingLanguages.filter(l => l !== locale)
    }
    if (nextLanguages !== undefined) {
      coursePayload.languages = nextLanguages
    }

    if (Object.keys(coursePayload).length > 0) {
      const result = await updateCourse(id, {
        ...coursePayload,
        updatedAt: new Date().toISOString(),
      } as TableUpdate<'courses'>)
      if (result && 'error' in result) throw result.error
    }

    if (nextLanguages !== undefined) {
      setCourse(prev => ({ ...prev, languages: nextLanguages }))
    }

    const remapped =
      idMap.size > 0
        ? {
            ...current,
            lessons: current.lessons.map(l => {
              const newId = idMap.get(l.id!)
              return newId === undefined ? l : { ...l, id: newId }
            }),
          }
        : current

    const mergedLessons = remapped.lessons.map(lesson => {
      const initialLesson = initial.lessons.find(({ id: lessonId }) => lessonId === lesson.id)
      return {
        ...lesson,
        title: mergeLocale(lesson.title, initialLesson?.title, locale) as IntlRecord,
        content: mergeLocale(
          lesson.content as IntlRecord | null | undefined,
          initialLesson?.content as IntlRecord | null | undefined,
          locale
        ),
        questions: lesson.questions.map(q => {
          const existing = initialLesson?.questions.find(iq => iq.id === q.id)
          return {
            ...q,
            id: remapId(questionIdMap, q.id),
            description: mergeLocale(q.description as IntlRecord, existing?.description, locale),
            explanation: mergeLocale(q.explanation as IntlRecord | null, existing?.explanation ?? null, locale),
            options: q.options.map(o => {
              const existingOption = existing?.options.find(io => io.id === o.id)
              return {
                ...o,
                id: remapId(optionIdMap, o.id),
                content: mergeLocale(
                  o.content as IntlRecord,
                  existingOption?.content as IntlRecord | undefined,
                  locale
                ),
              }
            }),
          }
        }),
        evaluations: lesson.evaluations.map(e => {
          const existing = initialLesson?.evaluations.find(ie => ie.id === e.id)
          return {
            ...e,
            id: remapId(evaluationIdMap, e.id),
            description: mergeLocale(e.description as IntlRecord, existing?.description, locale) as IntlRecord,
          }
        }),
        assessment: lesson.assessment
          ? {
              ...lesson.assessment,
              id: remapId(assessmentIdMap, lesson.assessment.id),
              description: mergeLocale(
                lesson.assessment.description as IntlRecord,
                initialLesson?.assessment?.description,
                locale
              ),
              levelDescriptions: (lesson.assessment.levelDescriptions ?? []).map(item => ({
                ...item,
                assessmentId: remapId(assessmentIdMap, item.assessmentId),
                description: mergeLocale(
                  item.description as IntlRecord,
                  initialLesson?.assessment?.levelDescriptions?.find(({ level }) => level === item.level)?.description,
                  locale
                ) as IntlRecord,
                id: remapId(levelIdMap, item.id),
              })),
            }
          : lesson.assessment,
      }
    }) as typeof remapped.lessons

    courseRef.current = structuredClone({
      ...remapped,
      title: mergeLocale(remapped.title, initial.title, locale) as IntlRecord,
      description: mergeLocale(remapped.description, initial.description, locale),
      languages: nextLanguages ?? initial.languages,
      lessons: mergedLessons,
    }) as Course

    setSavedCourse(courseRef.current)

    if (locale !== DEFAULT_LOCALE) {
      await markTranslationsEdited({
        course: courseTextChanged,
        courseId: id,
        lessonIds: editedLessons.flatMap(lesson => {
          const lessonId = idMap.get(lesson.id!) ?? lesson.id!
          return isTempId(lessonId) ? [] : [lessonId]
        }),
        locale,
      })
    }
    setSaveVersion(version => version + 1)
  }

  const addLesson = (values: TableUpdate<'lessons'> = {}) => {
    const lessonData = {
      id: tempId(),
      title: messages.defaultLessonTitle,
      content: LOCALES.reduce((content, locale) => ({ ...content, [locale]: defaultLessonContent }), {} as IntlRecord),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      assessment: null,
      userLessons: [],
      questions: [],
      evaluations: [],
      contributions: [],
      ...values,
    }
    const nextStep = courseSnapshotRef.current.lessons.length + 1
    setCourse(prev => ({
      ...prev,
      lessons: [...prev.lessons, parseLesson({ ...lessonData, sortOrder: prev.lessons.length + 1 })],
    }))
    setStep(nextStep)
    return parseLesson({ ...lessonData, sortOrder: 0 })
  }

  const setLesson = (data: TableUpdate<'lessons'> & { id?: number }) => {
    if (courseSnapshotRef.current.lessons.length === 0) {
      addLesson(data)
      return
    }
    setCourse(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, i) => {
        if (data.id && lesson.id === data.id) return { ...lesson, ...data }
        if (!data.id && i === step - 1) return { ...lesson, ...data }
        return lesson
      }),
    }))
  }

  const removeLesson = (lessonId: number) => {
    const removedIndex = courseSnapshotRef.current.lessons.findIndex(lesson => lesson.id === lessonId)
    if (removedIndex === -1) return

    setCourse(prev => {
      const lessons: Lesson[] = []
      for (const lesson of prev.lessons) {
        if (lesson.id !== lessonId) lessons.push({ ...lesson, sortOrder: lessons.length + 1 })
      }
      return { ...prev, lessons }
    })

    const nextLength = Math.max(1, courseSnapshotRef.current.lessons.length - 1)
    setStep(removedIndex < step - 1 ? step - 1 : Math.min(step, nextLength))
  }

  const previous = () => {
    if (step > 1) {
      setStep(i => i - 1)
    }
  }

  const next = () => {
    if (step < courseSnapshotRef.current.lessons.length) {
      setStep(i => i + 1)
    }
  }

  return {
    addLesson,
    applyTranslated,
    contentFlushRef,
    contentVersions,
    course,
    courseRef,
    lessonKeys,
    currentLesson,
    editCourse,
    hasAnyUpdates,
    language,
    languageStatus,
    next,
    previous,
    removeLesson,
    saveCourse,
    saveVersion,
    setCourse,
    setLanguage,
    setLesson,
    setStep,
    status,
    step,
  }
}

const CourseContext = createContext<ReturnType<typeof useCourseProvider> | null>(null)

export const CourseProvider = ({ children, value, ...props }: React.ProviderProps<CourseProviderOptions>) => {
  const providerValue = useCourseProvider(value)

  return (
    <CourseContext.Provider value={providerValue} {...props}>
      {children}
    </CourseContext.Provider>
  )
}

export const useCourse = () => {
  const context = use(CourseContext)
  if (!context) throw new Error('useCourse must be used within a CourseProvider')
  return context
}
