import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core'

// The app also runs inside the native shells for iOS and Android (Capacitor). There it has no
// server, no service worker and no downloads: files go through the share sheet, reminders are
// local notifications, and the progress is mirrored to a file the operating system doesn't evict.

/** True inside the iOS or Android app. */
export const native = Capacitor.isNativePlatform()
/** Only the self-hosted web build has accounts, push and a reports API. */
export const hasServer = !native && import.meta.env.MODE !== 'static'
export const platform = Capacitor.getPlatform() as 'ios' | 'android' | 'web'

const guestKey = 'hoi:guest:v2'
const progressFile = 'progress.json'

/**
 * Before the first render: if the web view lost its storage (iOS may clear it when the device
 * runs out of space), bring back the copy from the app's own files.
 */
export async function restore() {
  if (!native) return
  try {
    if (localStorage.getItem(guestKey)) return
    const { Directory, Encoding, Filesystem } = await import('@capacitor/filesystem')
    const { data } = await Filesystem.readFile({ path: progressFile, directory: Directory.Data, encoding: Encoding.UTF8 })
    if (typeof data === 'string' && data) localStorage.setItem(guestKey, data)
  } catch {
    // No copy yet: a fresh install.
  }
}

let pending: string | null | undefined
let writing = false
/** Keep a copy of the guest progress in the app's files; the last of several quick saves wins. */
export function mirror(key: string, raw: string | null) {
  if (!native || key !== guestKey) return
  pending = raw
  if (writing) return
  writing = true
  void (async () => {
    const { Directory, Encoding, Filesystem } = await import('@capacitor/filesystem')
    while (pending !== undefined) {
      const value = pending
      pending = undefined
      try {
        if (value) await Filesystem.writeFile({ path: progressFile, data: value, directory: Directory.Data, encoding: Encoding.UTF8 })
        else await Filesystem.deleteFile({ path: progressFile, directory: Directory.Data })
      } catch {
        // Keep going: the web view still has the data.
      }
    }
    writing = false
  })()
}

/** Fade out the launch screen once the app has drawn its first screen. */
export function ready() {
  if (!native) return
  requestAnimationFrame(() => requestAnimationFrame(() => {
    void import('@capacitor/splash-screen').then(({ SplashScreen }) => SplashScreen.hide()).catch(() => {})
  }))
}

/** A download on the web; in the app, the share sheet (save to Files, mail, open in Calendar…). */
export async function saveFile(name: string, text: string, type: string, title: string) {
  if (!native) {
    const url = URL.createObjectURL(new Blob([text], { type }))
    const a = document.createElement('a')
    a.href = url
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    return
  }
  const { Directory, Encoding, Filesystem } = await import('@capacitor/filesystem')
  const { Share } = await import('@capacitor/share')
  const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 })
  try {
    await Share.share({ title, files: [uri] })
  } catch {
    // The learner closed the share sheet.
  }
}

/** Light or dark status bar icons to match the app's theme. */
export function systemBars(dark: boolean) {
  if (!native) return
  void SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {})
}

/** Android's back button closes a dialog, goes back a page, or leaves the app from the start page. */
export async function onBack(back: () => boolean) {
  if (platform !== 'android') return () => {}
  const { App } = await import('@capacitor/app')
  const handle = await App.addListener('backButton', () => {
    if (!back()) void App.minimizeApp()
  })
  return () => void handle.remove()
}

export interface Reminder { at: Date; title: string; body: string }

/** Whether the app may show notifications; asks only when `ask` is true (after the learner turned reminders on). */
export async function notificationsAllowed(ask: boolean) {
  if (!native) return false
  const { LocalNotifications } = await import('@capacitor/local-notifications')
  let { display } = await LocalNotifications.checkPermissions()
  if (display !== 'granted' && display !== 'denied' && ask) ({ display } = await LocalNotifications.requestPermissions())
  return display === 'granted'
}

/**
 * Replace all scheduled notifications. iOS keeps at most 64 pending ones, so only the
 * soonest 60 are scheduled; the app reschedules them whenever it opens.
 */
export async function schedule(reminders: Reminder[]) {
  if (!native || !await notificationsAllowed(false)) return
  const { LocalNotifications } = await import('@capacitor/local-notifications')
  await LocalNotifications.cancelAll()
  const soon = reminders.filter(r => r.at.getTime() > Date.now() + 60_000)
    .sort((a, b) => a.at.getTime() - b.at.getTime()).slice(0, 60)
  if (!soon.length) return
  await LocalNotifications.schedule({
    notifications: soon.map((r, i) => ({
      id: i + 1, title: r.title, body: r.body,
      // Reminders don't need an exact alarm; asking for one would open Android's alarm settings.
      schedule: { at: r.at, allowWhileIdle: true }, isExactNotification: false,
    })),
  })
}
