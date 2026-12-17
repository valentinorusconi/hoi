import { mkdirSync, writeFileSync } from 'node:fs'
import { test, expect, type Page } from '@playwright/test'
import { tasks } from '../src/guide/checklist'
import { usual } from '../src/guide/plan'
import { dateKey, type Progress } from '../src/progress'
import { loadCourse, seed, select, solve, t } from './helpers'

// Refreshes the README and verification screenshots from the production build:
// SCREENSHOTS=1 npx playwright test screenshots
test.skip(!process.env.SCREENSHOTS, 'Set SCREENSHOTS=1 to refresh the screenshots.')

const quiet = (theme: Progress['settings']['theme']) => (p: Progress) =>
  ({ ...p, settings: { ...p.settings, theme, autoSpeak: false, sound: false } })
const next = (page: Page, label: string) => page.getByRole('button', { name: label, exact: true }).click()

test('screenshots for the README', async ({ browser }) => {
  test.setTimeout(180_000)
  const shot = async (theme: Progress['settings']['theme'], width: number, height: number,
    id: string, act: (page: Page) => Promise<void>, change = (p: Progress) => p) => {
    // Phones are taken at twice the resolution, like a real phone screen.
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: width < 600 ? 2 : 1 })
    await seed(page, id, p => change(quiet(theme)(p)))
    await page.goto('/')
    await act(page)
    // Let images and fonts settle before the picture is taken.
    await page.evaluate(() => document.fonts.ready)
    await page.waitForLoadState('networkidle')
    const image = await page.screenshot()
    await page.close()
    return image
  }

  // A newcomer who finished the first three lessons of the guide course.
  const guide = await loadCourse('en-ch')
  const m = t('en-ch')
  const path = await shot('light', 1280, 800, 'en-ch', async page => {
    for (const lesson of guide.units[0].lessons.slice(0, 3)) {
      await next(page, `${m.path.state.start}: ${lesson.title}`)
      for (const task of lesson.exercises) await solve(page, task, m)
      await next(page, m.common.next)
      if (await page.getByRole('heading', { name: m.results.streakStart }).isVisible()) await next(page, m.common.next)
    }
    await expect(page.getByRole('button', { name: new RegExp(`^${m.path.state.start}:`) })).toBeVisible()
  })

  // A wrong answer explained, with its source, in dark mode.
  const lesson = await shot('dark', 390, 844, 'en-ch', async page => {
    const [first] = guide.units[0].lessons[0].exercises
    await next(page, `${m.path.state.start}: ${guide.units[0].lessons[0].title}`)
    await page.locator('.choices').getByText(first.distractors![0], { exact: true }).click()
    await next(page, m.exercise.check)
    await expect(page.getByRole('main').getByRole('status')).toContainText(first.meaning)
  })

  // The arrival checklist of someone who moved to Zurich ten days ago, in dark mode.
  const checklist = await shot('dark', 390, 844, 'en-ch', async page => {
    await page.goto('/#ratgeber')
    await expect(page.locator('.task').first()).toBeVisible()
  }, p => ({ ...p, newcomer: { arrival: dateKey(Date.now(), -10), canton: 'ZH', situation: usual, done: tasks.slice(0, 2).map(task => task.id) } }))

  // A conversation in the Swiss German & German course.
  const german = await loadCourse('en-de')
  const talk = await shot('light', 390, 844, 'en-de', async page => {
    const scenario = german.talks[0]
    const reply = scenario.turns.start.options.find(option => option.id !== 'retry')!
    await next(page, m.nav.practice)
    await page.getByRole('button', { name: new RegExp(m.practice.talks) }).click()
    await page.getByRole('button', { name: new RegExp(scenario.title) }).click()
    await select(page, reply.phrase)
    await expect(page.getByText(reply.phrase, { exact: true })).toBeVisible()
  })

  mkdirSync('docs', { recursive: true })
  writeFileSync('tasks/desktop.png', path)
  writeFileSync('tasks/phone.png', lesson)
  writeFileSync('tasks/checklist.png', checklist)

  // One picture for the README: the desktop path with the checklist in dark mode and a conversation in front.
  const page = await browser.newPage({ viewport: { width: 1400, height: 780 }, deviceScaleFactor: 1 })
  const src = (image: Buffer) => `data:image/png;base64,${image.toString('base64')}`
  const phone = 'position:absolute;width:240px;border:7px solid #18262d;border-radius:34px;box-shadow:0 16px 44px #0005'
  await page.setContent(`<body style="margin:0;position:relative;height:100vh;overflow:hidden;
    background:linear-gradient(135deg,#ffeee6,#e6f4ff)">
    <img src="${src(path)}" style="position:absolute;left:36px;top:64px;width:1040px;border-radius:14px;box-shadow:0 14px 44px #0003">
    <img src="${src(checklist)}" style="${phone};left:860px;top:170px">
    <img src="${src(talk)}" style="${phone};left:1120px;top:120px">
  </body>`)
  await page.evaluate(() => Promise.all([...document.images].map(image => image.decode())))
  writeFileSync('docs/screenshots.png', await page.screenshot())
  await page.close()
})
