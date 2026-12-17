import { readdirSync, existsSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'
import type { Course, CourseMeta, Exercise } from '../src/course/types'
import { messages, type Messages } from '../src/i18n'
import { fresh, type Progress } from '../src/progress'

export const click = (p: Page, name: string | RegExp) => p.getByRole('button', { name, exact: typeof name === 'string' }).click()
export const select = (p: Page, text: string) => p.getByText(text, { exact: true }).click()
/**
 * An answer option by its own text. Each option starts with its key (1, 2, 3), which would otherwise run into
 * the text: "1" and "4 weeks" read as "14 weeks", the text of another option.
 */
export const option = (p: Page, text: string) =>
  p.locator('.choices button > span').filter({ hasText: new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) })

/** Every course directory, loaded without Vite. */
export const courseIds = readdirSync('src/course').filter(id => /^[a-z]{2}-[a-z]{2,8}$/.test(id) && existsSync(`src/course/${id}/index.ts`)).sort()
export async function loadCourse(id: string): Promise<Course> {
  return (await import(`../src/course/${id}/index.ts`)).course
}
export async function courseMeta(id: string): Promise<CourseMeta> {
  return (await import(`../src/course/${id}/meta.ts`)).meta
}
export const t = (course: string): Messages => messages[course.slice(0, 2) as keyof typeof messages]

/** Start as a guest who already went through the welcome screen. */
export async function seed(page: Page, course = 'en-ch', change: (p: Progress) => Progress = p => p) {
  const p = change({ ...fresh(), welcomed: true, course })
  await page.addInitScript(value => {
    if (!localStorage.getItem('hoi:guest:v2')) localStorage.setItem('hoi:guest:v2', value)
  }, JSON.stringify(p))
}

/** Answer an exercise correctly, using the course data as the answer key. */
export async function solve(page: Page, exercise: Exercise, m: Messages) {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const { kind, phrase, meaning } = exercise
  switch (kind) {
    case 'match': {
      const [phrases, meanings] = [page.locator('.pair-game > div').nth(0), page.locator('.pair-game > div').nth(1)]
      for (const pair of exercise.pairs!) {
        await phrases.getByRole('button', { name: pair.phrase, exact: true }).click()
        await meanings.getByRole('button', { name: pair.meaning, exact: true }).click()
      }
      break
    }
    case 'speak':
    case 'type':
    case 'listen':
    case 'bank':
      if (kind === 'speak') await button(m.exercise.cantSpeak).click()
      if (kind === 'listen' || kind === 'bank') await button(m.exercise.useKeyboard).click()
      await page.getByRole('textbox').fill(phrase)
      await page.keyboard.press('Enter')
      break
    default:
      await option(page, kind === 'choice' ? meaning : exercise.answer!).click()
      await button(m.exercise.check).click()
  }
  await expect(page.getByRole('main').getByRole('status')).toContainText(m.exercise.right)
  await button(m.common.next).click()
}
