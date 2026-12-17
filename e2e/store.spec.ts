import { mkdirSync, writeFileSync } from 'node:fs'
import { test, expect, type Browser, type Page } from '@playwright/test'
import type { Progress } from '../src/progress'
import { dateKey } from '../src/progress'
import { loadCourse, option, seed, solve, t } from './helpers'

// Screenshots for the App Store and Google Play, in English and German, from the production build:
// STORE=1 npx playwright test store
// They go to store/screenshots/ (not in git); see deploy/STORES.md.
test.skip(!process.env.STORE, 'Set STORE=1 to make the store screenshots.')

const all = {
  // App Store: the 6.3" iPhone (1206 × 2622, App Store Connect's "medium display", scaled down for smaller
  // phones) and the 13" iPad; Google Play: a phone at 9:16 (at most 2:1 is allowed).
  iphone: { width: 402, height: 874, scale: 3 },
  ipad: { width: 1032, height: 1376, scale: 2 },
  android: { width: 360, height: 640, scale: 3 },
} as const
// DEVICES=iphone,ipad makes only those.
const only = process.env.DEVICES?.split(',')
const devices = (Object.keys(all) as (keyof typeof all)[]).filter(name => !only || only.includes(name))

const languages = [['en', 'en-ch'], ['de', 'de-ch']] as const

const learner = (course: string) => (p: Progress): Progress => ({
  ...p, name: course.startsWith('de') ? 'Lena' : 'Sam',
  settings: { ...p.settings, theme: 'light', sound: false, autoSpeak: false },
  newcomer: {
    arrival: dateKey(Date.now(), -9), canton: 'ZH',
    situation: { origin: 'eu', work: 'employed', car: true, children: false, dog: false }, done: ['bank-account', 'phone'],
  },
})

async function open(browser: Browser, device: keyof typeof all, course: string, hash = '') {
  const { width, height, scale } = all[device]
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, locale: course.startsWith('de') ? 'de-CH' : 'en-GB' })
  await seed(page, course, learner(course))
  await page.goto(`/${hash}`)
  return page
}

async function save(page: Page, file: string) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(400)
  writeFileSync(file, await page.screenshot())
  await page.close()
}

for (const [language, course] of languages) {
  test(`store screenshots in ${language}`, async ({ browser }) => {
    test.setTimeout(600_000)
    const m = t(course)
    const guide = await loadCourse(course)
    for (const device of devices) {
      const dir = `store/screenshots/${device}/${language}`
      mkdirSync(dir, { recursive: true })

      // 1. The learning path after the first three lessons.
      let page = await open(browser, device, course)
      for (const lesson of guide.units[0].lessons.slice(0, 3)) {
        await page.getByRole('button', { name: `${m.path.state.start}: ${lesson.title}`, exact: true }).click()
        for (const task of lesson.exercises) await solve(page, task, m)
        await page.getByRole('button', { name: m.common.next, exact: true }).click()
        if (await page.getByRole('heading', { name: m.results.streakStart }).isVisible()) await page.getByRole('button', { name: m.common.next, exact: true }).click()
      }
      await expect(page.getByRole('button', { name: new RegExp(`^${m.path.state.start}:`) })).toBeVisible()
      await save(page, `${dir}/1-path.png`)

      // 2. The arrival checklist, nine days after moving to Zurich.
      page = await open(browser, device, course, '#ratgeber')
      await expect(page.locator('.task').first()).toBeVisible()
      await save(page, `${dir}/2-checklist.png`)

      // 3. An explained answer with its source.
      page = await open(browser, device, course)
      const [first] = guide.units[0].lessons[0].exercises
      await page.getByRole('button', { name: `${m.path.state.start}: ${guide.units[0].lessons[0].title}`, exact: true }).click()
      await option(page, first.distractors![0]).click()
      await page.getByRole('button', { name: m.exercise.check, exact: true }).click()
      await expect(page.getByRole('main').getByRole('status')).toContainText(first.meaning)
      await save(page, `${dir}/3-explained.png`)

      // 4. Looking something up.
      page = await open(browser, device, course, '#ratgeber')
      await page.getByRole('tab', { name: m.handbook.tabs.topics }).click()
      await page.getByRole('searchbox').fill('Halbtax')
      await expect(page.locator('.topic').first()).toBeVisible()
      await save(page, `${dir}/4-look-up.png`)

      // 5. The learner's canton and what is different there.
      page = await open(browser, device, course, '#ratgeber')
      await page.getByRole('tab', { name: m.handbook.tabs.canton }).click()
      await expect(page.getByRole('heading', { name: m.handbook.canton.differences })).toBeVisible()
      await save(page, `${dir}/5-canton.png`)
    }
  })
}
