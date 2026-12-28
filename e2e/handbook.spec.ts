import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { cantons } from '../src/guide/cantons'
import { emergencies, tasks } from '../src/guide/checklist'
import { applies, usual } from '../src/guide/plan'
import { dateKey } from '../src/progress'
import { click, loadCourse, seed, t } from './helpers'

const m = t('en-ch')

test.describe('before the first offline cache finishes', () => {
  test.use({ serviceWorkers: 'block' })

  test('the welcome screen can still show emergency numbers if the connection drops', async ({ page, context }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: m.welcome.title })).toBeVisible()
    await context.setOffline(true)
    await click(page, m.handbook.emergency)
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('a[href="tel:112"]')).toBeVisible()
    await page.keyboard.press('Escape')
    await click(page, 'Deutsch')
    await click(page, t('de-ch').handbook.emergency)
    await expect(dialog.getByRole('link', { name: /144.*Ambulanz/ })).toBeVisible()
  })

  test('an interrupted handbook download leaves help available and can be retried', async ({ page }) => {
    const handbook = '**/assets/Handbook-*.js'
    await page.route(handbook, route => route.abort())
    await page.goto('/')
    await click(page, m.handbook.search)
    await expect(page.getByRole('alert')).toHaveText(m.course.failed)
    await page.unroute(handbook)
    await click(page, m.handbook.emergency)
    await expect(page.getByRole('dialog').locator('a[href="tel:144"]')).toBeVisible()
    await page.keyboard.press('Escape')
    await click(page, m.course.retry)
    await expect(page.getByRole('searchbox')).toBeVisible()
  })
})

test('first visit: emergency numbers without setup, then a checklist in the chosen language', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/')
  await click(page, m.handbook.emergency)
  const numbers = page.getByRole('dialog')
  await expect(numbers.locator('a[href="tel:144"]')).toBeVisible()
  await page.keyboard.press('Escape')
  await click(page, 'Deutsch')
  const de = t('de-ch')
  await click(page, 'Checkliste erstellen')
  await expect(page.getByRole('heading', { name: de.handbook.setup.title })).toBeVisible()
  await page.getByLabel(de.handbook.setup.canton).selectOption('BE')
  await click(page, de.handbook.setup.save)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(page.getByRole('progressbar').first()).toHaveAttribute('aria-valuenow', '0')
  await click(page, de.nav.learn)
  await expect(page.getByRole('button', { name: /^Start.*:/i }).first()).toBeVisible()
})

test('a newcomer can open search immediately and use the handbook tabs from the keyboard', async ({ page }) => {
  await page.goto('/')
  await click(page, m.handbook.search)
  await expect(page.getByRole('searchbox')).toBeVisible()
  await page.reload()
  const topics = page.getByRole('tab', { name: m.handbook.tabs.topics })
  await expect(topics).toHaveAttribute('aria-selected', 'true')
  await topics.press('ArrowRight')
  await expect(page.getByRole('tab', { name: m.handbook.tabs.canton })).toBeFocused()
  await expect(page.getByText(m.handbook.canton.pick)).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('searchbox')).toBeVisible()
})

test('search finds local offices without switching the checklist canton', async ({ page }) => {
  await seed(page, 'en-ch', p => ({ ...p, newcomer: { arrival: dateKey(Date.now(), -10), canton: 'GE', situation: usual, done: [] } }))
  await page.goto('/#ratgeber?tab=topics')
  const input = page.getByRole('searchbox')
  const migration = (code: string) => cantons.find(c => c.code === code)!.offices.migration!.url
  await input.fill('migration ZÜRICH')
  await expect(page.getByRole('link', { name: /Zurich.*Migration office/ })).toHaveAttribute('href', migration('ZH'))
  await input.fill('migration geneve')
  await expect(page.getByRole('link', { name: /Geneva.*Migration office/ })).toHaveAttribute('href', migration('GE'))
  await input.fill('zuerich tax')
  await expect(page.getByRole('link', { name: /Zurich.*Tax administration/ })).toBeVisible()
  await input.fill('GE tax')
  await expect(page.getByRole('link', { name: /Tax administration/ })).toHaveCount(1)
  await expect(page.getByRole('link', { name: /Geneva.*Tax administration/ })).toBeVisible()
  const byCode = await page.getByRole('tabpanel').innerText()
  await input.fill('Geneva tax')
  await expect(page.getByRole('tabpanel')).toHaveText(byCode, { useInnerText: true })
  await input.fill('register Vaud')
  await expect(page.getByText(m.handbook.canton.register(8))).toBeVisible()
  await input.fill('registration BE')
  await expect(page.getByText('Bern: Registration deadline')).toBeVisible()
  await expect(page.getByText(m.handbook.canton.register(14))).toBeVisible()
  await input.fill('registration deadline ZH')
  await expect(page.getByText(m.handbook.canton.register(14))).toBeVisible()
  await expect(page.getByRole('link', { name: /Zurich.*appointment/i })).toHaveAttribute('href', /stadt-zuerich\.ch\/.*zuzug\.html/)
  await input.fill('warranty can be shortened')
  await expect(page.getByText(/legal warranty can be shortened/).first()).toBeVisible()
  await input.fill('minimum wage geneve')
  await expect(page.getByText(/Geneva has a minimum wage/)).toBeVisible()
  await expect(page.getByText(/Ticino has a minimum wage/)).toBeHidden()
  await input.fill('144')
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(1)
  await expect(page.locator('a[href="tel:144"]')).toBeVisible()
  await click(page, m.handbook.clear)
  await expect(input).toBeFocused()
  await expect(input).toHaveValue('')
  await page.getByRole('tab', { name: m.handbook.tabs.checklist }).click()
  await expect(page.locator('.plan-summary')).toContainText('Geneva')
  await expect(page.getByRole('link', { name: /OCPM/ }).first()).toHaveAttribute('href', migration('GE'))
})

test('preview, filter, correct and print an arrival plan with the local registration deadline', async ({ page }) => {
  await page.goto('/')
  await click(page, 'Create my checklist')
  await page.getByLabel(m.handbook.setup.arrival).fill('2027-01-31')
  await page.getByLabel(m.handbook.setup.canton).selectOption('VD')
  await expect(page.getByRole('form').getByText(/8 February 2027/)).toBeVisible()
  await click(page, m.handbook.setup.save)
  await click(page, m.handbook.edit)
  await page.getByLabel(m.handbook.setup.canton).selectOption('ZH')
  await expect(page.getByRole('form').getByText(/14 February 2027/)).toBeVisible()
  await expect(page.getByRole('form')).toContainText('Personenmeldeamt Zürich Süd')
  await click(page, m.common.cancel)
  const register = tasks.find(task => task.id === 'register')!
  await click(page, /^Deadlines \(/)
  const checklist = page.getByRole('tabpanel')
  await expect(checklist.getByRole('article')).toHaveCount(3)
  await expect(checklist.getByText(/8 February 2027/)).toBeVisible()
  await click(page, m.handbook.mark(register.title))
  await expect(checklist.getByRole('article')).toHaveCount(2)
  await click(page, 'Undo')
  await expect(checklist.getByRole('article')).toHaveCount(3)
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByRole('navigation')).toBeHidden()
  await expect(checklist.getByText(tasks.find(task => task.id === 'customs')!.title, { exact: true })).toBeVisible()
  await expect(checklist.getByText(/8 February 2027/)).toBeVisible()
  await page.emulateMedia({ media: 'screen' })
  for (const task of tasks.filter(task => applies(task, usual) && typeof task.due === 'object')) {
    await click(page, m.handbook.mark(task.title))
  }
  await expect(page.getByRole('button', { name: m.handbook.calendar })).toBeDisabled()
  await click(page, /^Done \(3\)/)
  await click(page, m.handbook.unmark(register.title))
  await expect(page.getByRole('button', { name: m.handbook.calendar })).toBeEnabled()
})

test('a newcomer sets up the arrival checklist, sees what is overdue and ticks tasks off', async ({ page }) => {
  // Arrived three weeks ago, drives, lives in a canton with its own registration deadline.
  const canton = cantons.find(c => c.register) ?? cantons[0]
  const situation = { ...usual, car: true }
  const mine = tasks.filter(task => applies(task, situation))
  await seed(page, 'en-ch')
  await page.goto('/')
  await click(page, m.nav.handbook)
  await expect(page.getByRole('heading', { name: m.handbook.setup.title })).toBeVisible()
  await page.getByLabel(m.handbook.setup.arrival).fill(dateKey(Date.now(), -21))
  await page.getByRole('combobox', { name: m.handbook.setup.canton }).selectOption(canton.code)
  await page.getByLabel(m.handbook.setup.car).check()
  await click(page, m.handbook.setup.save)
  await expect(page.getByRole('heading', { name: m.handbook.progress(0, mine.length) })).toBeVisible()
  // A deadline of two weeks after arrival has passed.
  const late = mine.find(task => typeof task.due === 'object' && 'days' in task.due && task.due.days < 21)
  if (late) {
    await expect(page.getByRole('region', { name: m.handbook.groups.overdue })).toContainText(late.title)
    await expect(page.getByRole('button', { name: `${m.nav.handbook}, ${m.nav.deadline}`, exact: true })).toBeVisible()
  }
  // The canton's own deadline replaces the usual 14 days.
  if (canton.register) {
    await expect(page.getByRole('link', { name: m.handbook.localRule(canton.name, canton.register.days) }))
      .toHaveAttribute('href', canton.register.source.url)
  }
  // Tasks link the office of the learner's canton.
  const driving = mine.find(task => task.office === 'roads')
  if (driving) {
    // Tasks that aren't due yet open with a tap on their title.
    await page.getByText(driving.title, { exact: true }).click()
    await expect(page.getByRole('link', { name: `${canton.name}: ${m.handbook.canton.offices.roads}` }).first())
      .toHaveAttribute('href', canton.offices.roads!.url)
  }
  const first = mine.find(task => task.id === (late ?? mine[0]).id)!
  await click(page, m.handbook.mark(first.title))
  await expect(page.getByRole('heading', { name: m.handbook.progress(1, mine.length) })).toBeVisible()
  await expect(page.getByRole('region', { name: m.handbook.groups.done })).toContainText(first.title)
  // Deadlines go into any calendar app.
  const download = page.waitForEvent('download')
  await click(page, m.handbook.calendar)
  const file = await (await download).path()
  expect(readFileSync(file!, 'utf8')).toMatch(/^BEGIN:VCALENDAR\r\nVERSION:2\.0/)
  await page.reload()
  await expect(page.getByRole('heading', { name: m.handbook.progress(1, mine.length) })).toBeVisible()
  // The next deadlines also appear next to the learning path.
  await click(page, m.nav.learn)
  await expect(page.getByRole('complementary').getByRole('heading', { name: m.handbook.rail.title })).toBeVisible()
})

test('the handbook lists emergency numbers, finds Swiss terms and shows the offices of a canton', async ({ page }) => {
  const course = await loadCourse('en-ch')
  const word = course.units[1].words[0]
  // A canton where newcomers don't simply register with their commune.
  const canton = cantons.find(c => c.residents) ?? cantons.at(-1)!
  await seed(page, 'en-ch')
  await page.goto('/#ratgeber')
  await page.getByRole('tab', { name: m.handbook.tabs.topics }).click()
  for (const e of emergencies) await expect(page.locator(`a[href="tel:${e.number}"]`)).toBeVisible()
  // Searching also finds an emergency number by what it's for.
  const poison = emergencies.find(e => e.number === '145')!
  await page.getByRole('searchbox').fill(poison.label.split(' ')[0])
  await expect(page.locator('a[href="tel:145"]')).toBeVisible()
  await expect(page.locator('a[href="tel:117"]')).toBeHidden()
  await page.getByRole('searchbox').fill(word.phrase.toUpperCase())
  await expect(page.getByText(word.meaning, { exact: true }).first()).toBeVisible()
  await page.getByRole('searchbox').fill('xyzxyzxyz')
  await expect(page.getByText(m.handbook.none)).toBeVisible()
  await page.getByRole('tab', { name: m.handbook.tabs.canton }).click()
  await expect(page.getByText(m.handbook.canton.pick)).toBeVisible()
  await page.getByRole('combobox', { name: m.handbook.setup.canton }).selectOption(canton.code)
  await expect(page.getByRole('heading', { name: canton.name })).toBeVisible()
  await expect(page.getByRole('link', { name: m.handbook.canton.offices.migration })).toHaveAttribute('href', canton.offices.migration!.url)
  if (canton.residents) {
    await expect(page.getByText(canton.residents.text)).toBeVisible()
    await expect(page.getByText(m.handbook.canton.commune)).toBeHidden()
  }
  await page.reload()
  await page.getByRole('tab', { name: m.handbook.tabs.canton }).click()
  await expect(page.getByRole('heading', { name: canton.name })).toBeVisible()
})
