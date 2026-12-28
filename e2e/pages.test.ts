import { expect, test } from '@playwright/test'
import { click, t } from './helpers'

for (const lang of ['en', 'de']) {
  const m = t(`${lang}-ch`)
  test(`public site (${lang}): open Hoi, save a checklist and return offline`, async ({ page, context }) => {
    const failures: string[] = []
    page.on('request', request => {
      if (new URL(request.url()).pathname.startsWith('/api/')) failures.push(request.url())
    })
    page.on('response', response => { if (response.status() >= 400) failures.push(response.url()) })
    page.on('pageerror', error => failures.push(error.message))
    await page.goto(lang === 'de' ? '/de/' : '/')
    await expect(page.locator('#employers .price')).toContainText('CHF 490')
    await expect(page.locator('#sample .print-sample')).toBeVisible()
    await page.locator('a.launch').click()
    await expect(page.getByRole('button', { name: m.welcome.checklist })).toBeVisible()
    await expect(page.getByRole('button', { name: m.auth.login })).toHaveCount(0)
    await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller?.scriptURL)).toMatch(/\/app\/sw\.js$/)
    await click(page, m.welcome.checklist)
    await page.getByLabel(m.handbook.setup.canton).selectOption('ZH')
    await click(page, m.handbook.setup.save)
    const progress = page.getByRole('progressbar').first()
    await expect(progress).toBeVisible()
    await context.setOffline(true)
    await page.reload()
    await expect(progress).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('button', { name: m.nav.leagues })).toHaveCount(0)
    await click(page, m.nav.learn)
    await expect.poll(() => page.locator('.landmark').first().evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
    expect(failures).toEqual([])
  })
}
