import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, expect, type Browser, type Page } from '@playwright/test'
import { createHoiServer } from '../server/index.mjs'
import { click, loadCourse, seed, select, solve, t } from './helpers'

// Both courses have an English interface. Examples come from the course data.
const m = t('en-ch')

test('a newcomer gets a fact wrong, reads why and where it comes from, retries it and keeps learning offline', async ({ page, context }) => {
  const course = await loadCourse('en-ch')
  const unit = course.units[0]
  const [lesson, next] = unit.lessons
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  await seed(page, 'en-ch')
  await page.goto('/')
  // The unit guide names the source of every tip.
  await page.getByRole('region', { name: m.path.region(1, unit.title) }).getByRole('button', { name: m.path.guide }).click()
  const guide = page.getByRole('dialog')
  await expect(guide).toContainText(unit.tips[0].title)
  await expect(guide.getByRole('link', { name: m.exercise.source(unit.tips[0].source!.label) }).first())
    .toHaveAttribute('href', unit.tips[0].source!.url)
  await page.keyboard.press('Escape')

  await click(page, `${m.path.state.start}: ${lesson.title}`)
  const [first, ...rest] = lesson.exercises
  await expect(page.getByRole('button', { name: m.exercise.check })).toBeDisabled()
  // No hint that would give the answer away, and no audio in a guide course.
  await expect(page.getByRole('button', { name: m.exercise.tip })).toHaveCount(0)
  await expect(page.getByRole('button', { name: m.common.listenTo(first.phrase) })).toHaveCount(0)
  await select(page, first.distractors![0])
  await page.keyboard.press('Enter')
  const feedback = page.getByRole('main').getByRole('status')
  await expect(feedback).toContainText(first.meaning)
  await expect(feedback).toContainText(first.tip)
  await expect(feedback.getByRole('link', { name: m.exercise.source(first.source!.label) })).toHaveAttribute('href', first.source!.url)
  await expect(page.locator('.prompt img')).toHaveAttribute('src', '/mascot-oops.webp')
  await click(page, m.common.next)
  for (const task of rest) await solve(page, task, m)
  await expect(page.getByText(m.lesson.again)).toBeVisible()
  await solve(page, first, m)
  await expect(page.getByRole('heading', { name: m.results.done })).toBeVisible()
  const n = lesson.exercises.length
  await expect(page.getByText(m.common.percent(Math.round(100 * n / (n + 1))))).toBeVisible()
  await click(page, m.common.next)
  await expect(page.getByRole('heading', { name: m.results.streakStart })).toBeVisible()
  await click(page, m.common.next)
  await expect(page.getByRole('button', { name: m.common.gems(155) })).toBeVisible()
  await expect(page.getByRole('button', { name: m.common.hearts(4) })).toBeVisible()
  await click(page, m.nav.practice)
  await expect(page.getByText(m.practice.mistakes)).toBeVisible()
  await click(page, m.nav.shop)
  await click(page, '30')
  await expect(page.getByRole('button', { name: m.common.gems(125) })).toBeVisible()
  await click(page, m.nav.learn)
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('button', { name: m.common.hearts(5) })).toBeVisible()
  await click(page, `${m.path.state.start}: ${next.title}`)
  await expect(page.locator('.question h1')).toBeVisible()
  expect(errors).toEqual([])
})

test('a typed slip in German is accepted without losing a heart and a problem can be reported', async ({ page }) => {
  const course = await loadCourse('en-de')
  const unit = course.units.find(u => u.lessons.some(l => l.exercises.some(e => e.kind === 'type' && /\p{L}{5}/u.test(e.phrase))))!
  const index = unit.lessons.findIndex(l => l.exercises.some(e => e.kind === 'type' && /\p{L}{5}/u.test(e.phrase)))
  const lesson = unit.lessons[index]
  const done = course.units.slice(0, course.units.indexOf(unit)).flatMap(u => u.lessons).concat(unit.lessons.slice(0, index))
  await seed(page, 'en-de', p => ({ ...p, courses: { 'en-de': {
    done: done.map(l => l.id), mastered: [], chests: [], mistakes: [], favorites: [], review: {},
  } } }))
  await page.goto('/')
  await click(page, `${m.path.state.start}: ${lesson.title}`)
  for (const task of lesson.exercises) {
    if (task.kind !== 'type' || !/\p{L}{5}/u.test(task.phrase)) {
      await solve(page, task, m)
      continue
    }
    // Swap two letters near the start of the first long word.
    const words = task.phrase.split(' ')
    const long = words.findIndex(word => /^\p{L}{5}/u.test(word))
    const word = words[long]
    words[long] = word[0] + word[2] + word[1] + word.slice(3)
    await page.getByRole('textbox').fill(words.join(' '))
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main').getByRole('status')).toContainText(m.exercise.typo)
    await expect(page.locator('.lesson-top .hearts')).toContainText('5')
    await click(page, m.exercise.report)
    await page.getByLabel(m.report.reasons.translation).check()
    await page.getByLabel(m.report.comment).fill('Test report from the e2e suite')
    await click(page, m.common.send)
    await expect(page.locator('.toast')).toHaveText(m.report.thanks)
    await click(page, m.common.next)
    break
  }
})

test('phone navigation, the glossary, dark mode and leaving a lesson', async ({ page }) => {
  const course = await loadCourse('en-ch')
  const [unit] = course.units
  const term = unit.words[0]
  await seed(page, 'en-ch')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.setViewportSize({ width: 375, height: 730 })
  await page.goto('/')
  const background = () => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)
  await expect.poll(background).toBe('rgb(19, 31, 36)')
  await click(page, `${m.path.state.locked}: ${unit.lessons[1].title}`)
  await expect(page.getByRole('dialog')).toContainText(m.path.locked)
  await click(page, m.common.close)
  await click(page, m.nav.practice)
  await click(page, new RegExp(m.practice.glossary))
  await page.getByRole('searchbox').fill(term.phrase)
  await click(page, m.vocab.favorite(term.phrase))
  await click(page, m.vocab.scopes.starred)
  await click(page, m.vocab.cards)
  await expect(page.getByText(term.meaning, { exact: true })).toBeVisible()
  await click(page, m.nav.learn)
  await click(page, `${m.path.state.start}: ${unit.lessons[0].title}`)
  await click(page, m.lesson.exit)
  await click(page, m.lesson.quit)
  await expect(page.getByRole('button', { name: `${m.path.state.start}: ${unit.lessons[0].title}` })).toBeVisible()
  await click(page, m.nav.more)
  await click(page, m.nav.settings)
  await page.getByLabel(m.settings.name).fill('Lina')
  await page.getByText(m.settings.themes.light, { exact: true }).click()
  await expect.poll(background).toBe('rgb(255, 255, 255)')
  await click(page, m.common.save)
  await click(page, m.nav.profile)
  await expect(page.getByRole('heading', { name: 'Lina' })).toBeVisible()
  await page.reload()
  await expect.poll(background).toBe('rgb(255, 255, 255)')
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(375)
})

async function register(browser: Browser, name: string, setup?: (page: Page) => Promise<void>) {
  const page = await browser.newPage()
  await seed(page, 'en-ch')
  await page.goto('/#profil')
  await setup?.(page)
  await click(page, m.auth.both)
  await page.getByLabel(m.auth.username).fill(name)
  await page.getByLabel(m.auth.password).fill('e2e-example-password')
  await click(page, m.auth.create)
  await expect(page.getByText(m.status.synced)).toBeVisible()
  return page
}

test('accounts preserve guest progress and support a shared ranking across browsers', async ({ browser }) => {
  const id = Date.now().toString(36)
  const a = await register(browser, 'Anna' + id, async page => {
    await click(page, m.nav.shop)
    await click(page, '50')
    await click(page, m.nav.profile)
  })
  const b = await register(browser, 'Leo' + id)
  await click(a, m.nav.leagues)
  await click(a, m.community.follow(`Leo${id}`))
  await expect(a.getByRole('button', { name: m.community.unfollow(`Leo${id}`) })).toBeVisible()
  await click(a, m.community.cheer(`Leo${id}`))
  await expect(a.getByRole('button', { name: m.community.cheer(`Leo${id}`) })).toBeDisabled()
  await click(a, m.community.inviteShort)
  const invite = await a.getByLabel(m.community.link).inputValue()
  await click(a, m.common.close)
  await click(b, m.nav.leagues)
  await expect(b.getByText(new RegExp(`${m.community.followers(1)} · ${m.community.cheersFrom(`Anna${id}`)}`))).toBeVisible()
  await b.goto(invite)
  await expect(b.getByRole('searchbox')).toHaveValue('Anna' + id)
  await click(b, m.community.follow(`Anna${id}`))
  await expect(b.getByText(new RegExp(`@Anna${id}`)).first()).toBeVisible()
  const other = await browser.newPage()
  await seed(other, 'en-ch')
  await other.goto(invite)
  await expect(other.getByText(m.community.invited(`Anna${id}`))).toBeVisible()
  await click(other, m.nav.profile)
  await click(other, m.auth.both)
  await click(other, m.auth.haveAccount)
  await other.getByLabel(m.auth.username).fill('Anna' + id)
  await other.getByLabel(m.auth.password).fill('e2e-example-password')
  await click(other, m.auth.login)
  await expect(other.getByText(m.status.synced)).toBeVisible()
  await expect(other.getByRole('button', { name: m.common.gems(100) })).toBeVisible()
  await other.context().setOffline(true)
  await click(other, m.profile.edit)
  await other.getByLabel(m.settings.name).fill('Annalisa')
  await click(other, m.common.save)
  await click(other, m.nav.profile)
  await expect(other.getByText(m.status.pending)).toBeVisible()
  await other.context().setOffline(false)
  await expect(other.getByText(m.status.synced)).toBeVisible()
  await click(a, m.nav.profile)
  await click(a, m.profile.sync)
  await expect(a.getByRole('heading', { name: 'Annalisa' })).toBeVisible()
  await other.close()
  await a.close()
  await b.close()
})

test('a learner changes the password, then deletes the account and keeps learning as a guest', async ({ browser }) => {
  const name = 'Mia' + Date.now().toString(36)
  const page = await register(browser, name, async p => {
    await click(p, m.nav.shop)
    await click(p, '50')
    await click(p, m.nav.profile)
  })
  await page.getByRole('navigation').getByRole('button', { name: m.nav.settings }).click()
  await click(page, m.settings.password)
  await page.getByLabel(m.settings.current).fill('e2e-example-password')
  await page.getByLabel(m.settings.newPassword).fill('a-new-e2e-password')
  await page.getByRole('dialog').getByRole('button', { name: m.common.save }).click()
  await expect(page.locator('.toast')).toHaveText(m.settings.passwordSaved)
  await click(page, m.settings.delete)
  await page.getByLabel(m.settings.confirm).fill('e2e-example-password')
  await click(page, m.settings.deleteNow)
  await expect(page.getByRole('dialog').getByRole('alert')).toBeVisible()
  await page.getByLabel(m.settings.confirm).fill('a-new-e2e-password')
  await click(page, m.settings.deleteNow)
  await expect(page.locator('.toast')).toHaveText(m.settings.deleted)
  await expect(page.getByText(m.profile.local)).toBeVisible()
  await expect(page.getByRole('button', { name: m.common.gems(100) })).toBeVisible()
  await click(page, m.auth.both)
  await click(page, m.auth.haveAccount)
  await page.getByLabel(m.auth.username).fill(name)
  await page.getByLabel(m.auth.password).fill('a-new-e2e-password')
  await click(page, m.auth.login)
  await expect(page.getByRole('alert')).toBeVisible()
  await page.close()
})

test('a conversation in German: a reply that doesn\'t fit, a typed answer and practice XP', async ({ page }) => {
  const course = await loadCourse('en-de')
  const scenario = course.talks[0]
  await seed(page, 'en-de', p => ({ ...p, settings: { ...p.settings, autoSpeak: false } }))
  await page.setViewportSize({ width: 390, height: 760 })
  await page.goto('/#ueben')
  await click(page, new RegExp(m.practice.talks))
  await click(page, new RegExp(scenario.title))
  let turn = scenario.turns.start
  const retry = turn.options.find(option => option.id === 'retry')!
  await select(page, retry.phrase)
  await expect(page.getByRole('alert')).toContainText('reason' in retry ? retry.reason : '')
  for (let step = 0; step < scenario.length; step++) {
    const reply = turn.options.find(option => 'next' in option)!
    if (step === 1) {
      // Write the reply instead of choosing it.
      await click(page, m.talk.type)
      await page.getByRole('textbox').fill(reply.phrase)
      await click(page, m.talk.send)
      await click(page, m.talk.pick)
    } else await select(page, reply.phrase)
    if ('next' in reply && typeof reply.next === 'string') turn = scenario.turns[reply.next]
  }
  await expect(page.getByRole('heading', { name: m.talk.done })).toBeVisible()
  await click(page, m.talk.finish)
  await expect(page.getByText('10 XP', { exact: true })).toBeVisible()
})

test('timed practice ends after 90 seconds without deducting a heart', async ({ page }) => {
  await seed(page, 'en-ch')
  await page.clock.install()
  await page.goto('/#ueben')
  await click(page, new RegExp(m.practice.timed))
  await click(page, m.practice.play)
  await expect(page.getByRole('heading', { name: m.exercise.guide.match })).toBeVisible()
  await page.clock.fastForward('01:31')
  await expect(page.getByText(m.results.almost)).toBeVisible()
  await expect(page.getByText('0 XP')).toBeVisible()
  await click(page, m.common.next)
  await expect(page.getByRole('button', { name: m.common.hearts(5) })).toBeVisible()
})

test('offline listening plays a real German clip at both speeds without a system voice', async ({ page, context }) => {
  await seed(page, 'en-de')
  await page.goto('/')
  await click(page, m.nav.about)
  await expect(page.getByRole('dialog')).toContainText(m.about.ready, { timeout: 30_000 })
  await context.setOffline(true)
  await page.reload()
  await page.evaluate(() => {
    Object.defineProperty(window, 'speechSynthesis', { value: undefined })
    // Observe real decoding and playback; keep the browser's native play().
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      this.addEventListener('ended', () => {
        if (this.currentTime > 0 && this.src.startsWith('blob:')) {
          document.body.dataset.finishedRate = String(this.playbackRate)
        }
      }, { once: true })
      return play.call(this)
    }
  })
  await click(page, m.nav.practice)
  await click(page, new RegExp(`^${m.practice.listening} `))
  await expect(page.locator('body')).toHaveAttribute('data-finished-rate', '1')
  await click(page, m.common.slow)
  await expect(page.locator('body')).toHaveAttribute('data-finished-rate', '0.7')
  await click(page, m.exercise.cantListen)
  await expect(page.locator('.challenge p[lang=de]')).toBeVisible()
  await page.goto('/licenses.txt')
  await expect(page.getByText(/SIL OPEN FONT LICENSE/)).toBeVisible()
})

test('an installed app offers a new version and a reminder notification', async ({ browser }) => {
  const course = await loadCourse('en-ch')
  // A separate copy of the build, so a new version can be deployed mid-test.
  const dist = mkdtempSync(join(tmpdir(), 'hoi-update-'))
  cpSync('dist', dist, { recursive: true })
  const server = createHoiServer({ distDir: dist, dbPath: ':memory:' }).listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  const origin = `http://127.0.0.1:${(server.address() as { port: number }).port}`
  const context = await browser.newContext({ baseURL: origin })
  const start = `${m.path.state.start}: ${course.units[0].lessons[0].title}`
  try {
    await context.grantPermissions(['notifications'], { origin })
    const page = await context.newPage()
    await seed(page, 'en-ch')
    await page.goto('/')
    await page.evaluate(async () => { await navigator.serviceWorker.ready })
    await expect(page.getByRole('button', { name: start })).toBeVisible()
    // The service worker shows the reminder text the app saved for it.
    const cdp = await context.newCDPSession(page)
    await cdp.send('ServiceWorker.enable')
    const registration = await new Promise<string>(resolve => cdp.on('ServiceWorker.workerRegistrationUpdated', e => {
      const found = e.registrations.find(r => r.scopeURL.startsWith(origin))
      if (found) resolve(found.registrationId)
    }))
    await expect.poll(() => page.evaluate(async () => !!await caches.open('hoi-prefs').then(c => c.match('/__prefs')))).toBe(true)
    // Record what the worker shows: headless browsers on Linux don't display notifications.
    const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker')
    await worker.evaluate(() => {
      const scope = self as any
      const show = scope.registration.showNotification.bind(scope.registration)
      scope.shown = []
      scope.registration.showNotification = (title: string, options: object) => {
        scope.shown.push(title)
        return show(title, options).catch(() => {})
      }
    })
    await cdp.send('ServiceWorker.deliverPushMessage', { origin, registrationId: registration, data: '' })
    await expect.poll(() => worker.evaluate(() => (self as any).shown)).toEqual([m.reminder.title])
    // Deploy a new version.
    writeFileSync(join(dist, 'sw.js'), readFileSync(join(dist, 'sw.js'), 'utf8') + '\n// next version\n')
    await page.evaluate(async () => { await (await navigator.serviceWorker.ready).update() })
    await expect(page.getByRole('status').filter({ hasText: m.update.text })).toBeVisible()
    const reloaded = page.waitForEvent('load')
    await click(page, m.update.reload)
    await reloaded
    await expect(page.getByRole('button', { name: start })).toBeVisible()
    expect(await page.evaluate(async () => (await fetch('/sw.js')).text())).toContain('next version')
    await expect(page.getByText(m.update.text)).toHaveCount(0)
  } finally {
    await context.close()
    await new Promise(resolve => server.close(resolve))
    rmSync(dist, { recursive: true, force: true })
  }
})
