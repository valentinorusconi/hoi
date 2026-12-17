import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { cantons } from '../src/guide/cantons'
import { emergencies, tasks } from '../src/guide/checklist'
import { applies, usual } from '../src/guide/plan'
import { dateKey } from '../src/progress'
import { click, loadCourse, seed, t } from './helpers'

const m = t('en-ch')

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
  await page.getByLabel(m.handbook.setup.canton).selectOption(canton.code)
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
  await page.getByLabel(m.handbook.setup.canton).selectOption(canton.code)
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
