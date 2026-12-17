import { test, expect } from '@playwright/test'
import { click, courseIds, courseMeta, loadCourse, seed, solve, t } from './helpers'

// Use each course as its own answer key. Unlock each lesson by playing through
// the previous one; never inject a completed profile or edit the DOM.
for (const id of courseIds) {
  test(`${id}: the whole course can be finished on a phone without a microphone`, async ({ page }) => {
    test.setTimeout(300_000)
    const course = await loadCourse(id)
    const m = t(id)
    // Includes content security policy violations and missing files such as speech packs.
    const errors: string[] = []
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    page.on('pageerror', error => errors.push(error.message))
    await seed(page, id, p => ({ ...p, settings: { ...p.settings, autoSpeak: false } }))
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', course.from)
    for (const unit of course.units) {
      await test.step(unit.title, async () => {
        for (const lesson of unit.lessons) {
          const node = page.getByRole('button', { name: `${m.path.state.start}: ${lesson.title}`, exact: true })
          await expect(node).toBeInViewport()
          await node.click()
          for (const task of lesson.exercises) await solve(page, task, m)
          await expect(page.getByRole('heading', { name: m.results.done })).toBeVisible()
          await expect(page.getByText(m.common.percent(100))).toBeVisible()
          await page.getByRole('button', { name: m.common.next, exact: true }).click()
          // The first lesson of the day also celebrates the streak.
          if (await page.getByRole('heading', { name: m.results.streakStart }).isVisible()) {
            await page.getByRole('button', { name: m.common.next, exact: true }).click()
          }
        }
      })
    }
    await page.reload()
    await expect(page.getByText(m.path.complete)).toBeVisible()
    const lessons = course.units.flatMap(unit => unit.lessons).length
    await expect(page.getByRole('button', { name: new RegExp(`^${m.path.state.done}:`) })).toHaveCount(lessons)
    expect(errors).toEqual([])
  })
}

test('the welcome screen sets up a course in its own interface language', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Welcome to Hoi!' })).toBeVisible()
  for (const id of courseIds) {
    const meta = await courseMeta(id)
    await expect(page.getByRole('button', { name: new RegExp(`${meta.title}.*${meta.subtitle}`) })).toBeVisible()
  }
  const course = await loadCourse('en-ch')
  const m = t(course.id)
  await page.getByRole('button', { name: new RegExp(course.title) }).click()
  await page.getByRole('button', { name: new RegExp(m.goal.levels[2]) }).click()
  await click(page, m.common.next)
  await expect(page.getByRole('heading', { name: m.welcome.level(course) })).toBeVisible()
  await page.getByRole('button', { name: new RegExp(m.welcome.beginner) }).click()
  await click(page, m.common.next)
  await page.getByRole('switch').uncheck()
  await click(page, m.welcome.start)
  await expect(page.getByRole('heading', { name: m.exercise.guide.choice })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', course.from)
  await click(page, m.lesson.exit)
  await click(page, m.lesson.quit)
  await expect(page).toHaveTitle(m.course.title(course))
  await click(page, m.nav.quests)
  await expect(page.getByText(`0 / 50 XP`)).toBeVisible()
})

test('a learner who knows some basics starts with a placement test and can switch courses', async ({ page }) => {
  const guide = await loadCourse('en-ch')
  const language = await loadCourse('en-de')
  const m = t(guide.id)
  await page.goto('/')
  await page.getByRole('button', { name: new RegExp(guide.title) }).click()
  await click(page, m.common.next)
  await page.getByRole('button', { name: new RegExp(m.welcome.some) }).click()
  await click(page, m.common.next)
  await page.getByRole('switch').uncheck()
  await click(page, m.welcome.start)
  await expect(page.getByText(m.lesson.counter(m.path.placement, 1, 10))).toBeVisible()
  await click(page, m.lesson.exit)
  await click(page, m.lesson.quit)
  await page.getByRole('button', { name: guide.title, exact: true }).click()
  await page.getByRole('dialog').getByRole('button', { name: new RegExp(language.title) }).click()
  await expect(page.locator('.toast')).toHaveText(m.course.switched(language))
  await expect(page.getByRole('button', { name: `${m.path.state.start}: ${language.units[0].lessons[0].title}` })).toBeVisible()
  await page.reload()
  await expect(page).toHaveTitle(m.course.title(language))
})

test('placement unlocks the next unit, with a claimable mission and chest', async ({ page }) => {
  const course = await loadCourse('en-ch')
  const m = t(course.id)
  await seed(page, course.id)
  await page.goto('/')
  await page.getByRole('button', { name: course.title, exact: true }).click()
  await page.getByRole('button', { name: m.path.skipHere }).first().click()
  const tasks = course.units[0].lessons.flatMap(lesson => lesson.exercises)
  for (let i = 0; i < 10; i++) {
    const prompt = await page.locator('.prompt span').innerText()
    const task = tasks.find(e => e.kind === 'choice' ? e.phrase === prompt :
      e.kind === 'gap' ? e.prompt === prompt : (e.kind === 'bank' || e.kind === 'type') && e.meaning === prompt)
    expect(task, prompt).toBeDefined()
    await solve(page, task!, m)
  }
  await expect(page.getByText(m.results.passedTest)).toBeVisible()
  await click(page, m.common.next)
  if (await page.getByRole('heading', { name: m.results.streakStart }).isVisible()) await click(page, m.common.next)
  await expect(page.getByRole('button', { name: `${m.path.state.start}: ${course.units[1].lessons[0].title}` })).toBeInViewport()
  await page.getByRole('region', { name: m.path.region(1, course.units[0].title) }).getByRole('button', { name: m.path.chest }).click()
  await page.getByRole('button', { name: m.path.open, exact: true }).click()
  await expect(page.getByRole('dialog').getByRole('status')).toHaveText(m.common.gemsEarned(25))
  await page.getByRole('button', { name: m.path.collect, exact: true }).click()
  await page.getByRole('button', { name: new RegExp(m.quests.label.xp(30)) }).click()
  await expect(page.getByRole('button', { name: m.common.gems(185) })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: m.path.chestOpened })).toHaveCount(1)
})

test('progress naming a course this version lacks opens a similar course and keeps the choice', async ({ page }) => {
  // e.g. synced from a newer version with a course for English speakers learning French.
  await seed(page, 'en-fr')
  await page.goto('/')
  const id = courseIds.find(c => c.startsWith('en-'))!
  const course = await loadCourse(id)
  const m = t(id)
  await expect(page.getByRole('button', { name: `${m.path.state.start}: ${course.units[0].lessons[0].title}` })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('hoi:guest:v2')!).course)).toBe('en-fr')
})
