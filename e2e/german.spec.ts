import { test, expect } from '@playwright/test'
import { guide } from '../src/guide/german'
import { applies, usual } from '../src/guide/plan'
import { dateKey } from '../src/progress'
import { click, loadCourse, seed, solve, t } from './helpers'

// A browser set to German gets the German interface, «Leben in der Schweiz» and the German handbook.
test.use({ locale: 'de-CH' })
const m = t('de-ch')

test('a German browser offers the German guide first and teaches it in German', async ({ page }) => {
  const course = await loadCourse('de-ch')
  await page.goto('/')
  await expect(page.getByRole('heading', { name: m.welcome.title })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(page.locator('.course-list').first().getByRole('button').first()).toContainText(course.title)
  await page.getByRole('button', { name: new RegExp(course.title) }).click()
  await page.getByRole('button', { name: new RegExp(m.goal.levels[2]) }).click()
  await click(page, m.common.next)
  await expect(page.getByRole('heading', { name: m.welcome.level(course) })).toBeVisible()
  await page.getByRole('button', { name: new RegExp(m.welcome.beginner) }).click()
  await click(page, m.common.next)
  await page.getByRole('switch').uncheck()
  await click(page, m.welcome.start)
  for (const task of course.units[0].lessons[0].exercises) await solve(page, task, m)
  await expect(page.getByRole('heading', { name: m.results.done })).toBeVisible()
  await click(page, m.common.next)
  if (await page.getByRole('heading', { name: m.results.streakStart }).isVisible()) await click(page, m.common.next)
  await expect(page).toHaveTitle(m.course.title(course))
  await expect(page.getByRole('button', { name: `${m.path.state.start}: ${course.units[0].lessons[1].title}`, exact: true })).toBeVisible()
})

test('the German handbook: checklist, emergency numbers, Swiss terms and the canton in German', async ({ page }) => {
  const course = await loadCourse('de-ch')
  const zurich = guide.cantons.find(c => c.code === 'ZH')!
  const situation = { ...usual, car: true }
  const mine = guide.tasks.filter(task => applies(task, situation))
  const register = mine.find(task => task.id === 'register')!
  await seed(page, 'de-ch')
  await page.goto('/')
  await click(page, m.nav.handbook)
  await expect(page.getByRole('heading', { name: m.handbook.setup.title })).toBeVisible()
  await page.getByLabel(m.handbook.setup.arrival).fill(dateKey(Date.now(), -3))
  await page.getByLabel(m.handbook.setup.canton).selectOption(zurich.code)
  await page.getByLabel(m.handbook.setup.car).check()
  await click(page, m.handbook.setup.save)
  await expect(page.getByRole('heading', { name: m.handbook.progress(0, mine.length) })).toBeVisible()
  // The German task, ticked off.
  await expect(page.getByText(register.title, { exact: true })).toBeVisible()
  await click(page, m.handbook.mark(register.title))
  await expect(page.getByRole('region', { name: m.handbook.groups.done })).toContainText(register.title)

  await page.getByRole('tab', { name: m.handbook.tabs.topics }).click()
  const ambulance = guide.emergencies.find(e => e.number === '144')!
  await expect(page.locator('a[href="tel:144"]')).toBeVisible()
  // The label is also a Swiss term in the glossary below.
  await expect(page.getByText(ambulance.label, { exact: true }).first()).toBeVisible()
  const word = course.units[1].words[0]
  await page.getByRole('searchbox').fill(word.phrase.toUpperCase())
  await expect(page.getByText(word.meaning, { exact: true }).first()).toBeVisible()

  await page.getByRole('tab', { name: m.handbook.tabs.canton }).click()
  await expect(page.getByRole('heading', { name: zurich.name })).toBeVisible()
  await expect(page.getByText(m.handbook.canton.register(14))).toBeVisible()
  await expect(page.getByText(/Personenmeldeamt Zürich Süd/)).toBeVisible()
  await expect(page.getByRole('link', { name: m.handbook.canton.offices.migration })).toHaveAttribute('href', zurich.offices.migration!.url)
})
