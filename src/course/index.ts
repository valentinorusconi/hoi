import type { Language, UiLanguage } from '../lang'
import type { Course, CourseMeta } from './types'

// Every directory named `<from>-<subject>` with an index.ts and a meta.ts is a course.
const modules = import.meta.glob<{ course: Course }>('./*-*/index.ts')
const metas = import.meta.glob<{ meta: CourseMeta }>('./*-*/meta.ts', { eager: true })

export const courseIds = Object.keys(modules).map(path => path.split('/')[1]).sort()

/** What a course is, without loading its content. */
export function courseMeta(id: string): CourseMeta | undefined {
  return metas[`./${id}/meta.ts`]?.meta
}

/** The learner's language and the language of answers; an unknown id falls back to its parts. */
export function languages(id: string): { from: UiLanguage; to: Language } {
  const meta = courseMeta(id)
  if (meta) return { from: meta.from, to: meta.to }
  const [from, to] = id.split('-') as [UiLanguage, Language]
  return { from, to }
}

const loading = new Map<string, Promise<Course>>()
export function loadCourse(id: string): Promise<Course> {
  const load = modules[`./${id}/index.ts`]
  if (!load) return Promise.reject(new Error(`Unknown course ${id}`))
  let course = loading.get(id)
  if (!course) {
    const request = load().then(module => module.course)
    loading.set(id, course = request)
    // React's `use` reads a settled promise synchronously from these fields.
    request.then(value => Object.assign(request, { status: 'fulfilled', value }), () => {
      // Allow a retry after an offline or interrupted chunk download.
      loading.delete(id)
    })
  }
  return course
}
