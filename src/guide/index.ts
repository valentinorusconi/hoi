import { useEffect, useState } from 'react'
import type { Canton, Emergency, Task } from './types'

/** The checklist, emergency numbers and cantons in one language. */
export interface Guide { tasks: Task[]; emergencies: Emergency[]; cantons: Canton[] }

type Language = 'en' | 'de'
// Each language is its own chunk, loaded when the handbook, the path card or a reminder needs it.
const loaders: Record<Language, () => Promise<{ guide: Guide }>> = { en: () => import('./english'), de: () => import('./german') }

/** The guide data exists in English and German; other interface languages get English. */
export const guideLanguage = (language: string): Language => language === 'de' ? 'de' : 'en'
/** The guide course that explains the checklist's topics in this language. */
export const guideCourseFor = (language: string) => guideLanguage(language) === 'de' ? 'de-ch' : 'en-ch'

type Loading = Promise<Guide> & { status?: 'fulfilled'; value?: Guide }
const loading = new Map<Language, Loading>()

export function loadGuide(language: string): Promise<Guide> {
  const key = guideLanguage(language)
  let request = loading.get(key)
  if (!request) {
    const started: Loading = loaders[key]().then(module => module.guide)
    loading.set(key, request = started)
    // React's `use` reads a settled promise synchronously from these fields.
    started.then(value => Object.assign(started, { status: 'fulfilled', value }), () => {
      // Allow a retry after an interrupted chunk download.
      loading.delete(key)
    })
  }
  return request
}

/** The guide data once it has loaded, for components that shouldn't wait for it. */
export function useGuide(language: string): Guide | null {
  const loaded = loading.get(guideLanguage(language))?.value
  const [, rerender] = useState(0)
  useEffect(() => {
    if (loaded) return
    let active = true
    loadGuide(language).then(() => { if (active) rerender(n => n + 1) }, () => {})
    return () => { active = false }
  }, [language, loaded])
  return loaded ?? null
}
