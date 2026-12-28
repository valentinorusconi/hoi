// Client side of the service worker built by offline.mjs.

import { native } from './native'
import { asset } from './config'

const listeners = new Set<() => void>()
let waiting: ServiceWorker | null = null
let applying = false
/** Another tab installed a new version, whose worker no longer serves this page's files. */
let replaced = false

export function registerWorker() {
  if (native) return
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  // The first install also takes control; only an update replaces a worker.
  const updating = !!navigator.serviceWorker.controller
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (applying || updating && document.visibilityState === 'hidden') return location.reload()
    if (!updating) return
    // Don't interrupt a lesson in this tab: offer the reload instead.
    replaced = true
    listeners.forEach(listener => listener())
  })
  navigator.serviceWorker.register(asset('sw.js')).then(registration => {
    const watch = (worker: ServiceWorker | null) => {
      if (!worker) return
      const check = () => {
        if (worker.state !== 'installed' || !navigator.serviceWorker.controller) return
        waiting = worker
        listeners.forEach(listener => listener())
      }
      check()
      worker.addEventListener('statechange', check)
    }
    watch(registration.waiting)
    registration.addEventListener('updatefound', () => watch(registration.installing))
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {})
    })
  }).catch(() => console.warn('Offline storage is not available.'))
}

/** Called when a new version is ready. Returns an unsubscribe function. */
export function onUpdate(listener: () => void) {
  listeners.add(listener)
  if (waiting || replaced) listener()
  return () => { listeners.delete(listener) }
}

export function applyUpdate() {
  // Another tab may already have activated the waiting version.
  if (!waiting || waiting.state !== 'installed') return location.reload()
  applying = true
  waiting.postMessage('skip-waiting')
}

/** The text of reminder notifications, shown by the service worker in the interface language. */
export function savePrefs(prefs: { title: string; body: string }) {
  if (typeof caches === 'undefined') return
  caches.open('hoi-prefs').then(cache => cache.put('/__prefs', new Response(JSON.stringify(prefs), {
    headers: { 'Content-Type': 'application/json' },
  }))).catch(() => {})
}

/** The audio files of a course; none if it has no speech pack. */
async function voiceFiles(course: string) {
  const response = await fetch(asset(`voice/${course}/index.json`))
  if (response.status === 404) return []
  if (!response.ok) throw new Error(`Voice index ${response.status}`)
  const index = await response.json() as Record<string, [string, number, number]>
  return [...new Set(Object.values(index).map(([file]) => asset(`voice/${course}/${file}.mp3`)))]
}

let warming = ''
/** Download the audio of the active course in the background so it also plays offline. */
export function warmCourse(course: string) {
  if (native || !import.meta.env.PROD || !('serviceWorker' in navigator) || warming === course) return
  if (!navigator.serviceWorker.controller) {
    // On the first visit the worker takes control a moment after it is installed.
    navigator.serviceWorker.addEventListener('controllerchange', () => warmCourse(course), { once: true })
    return
  }
  warming = course
  setTimeout(async () => {
    try {
      for (const file of await voiceFiles(course)) {
        if (warming !== course) return
        if (!await caches.match(file)) await fetch(file).then(r => r.blob())
      }
    } catch {
      if (warming === course) warming = ''
    }
  }, 2500)
}

/** The app, the course and its audio (if it has any) are stored for offline use. */
export async function offlineReady(course: string, audio = true) {
  // The store apps carry everything inside.
  if (native) return true
  if (!import.meta.env.PROD || !('serviceWorker' in navigator) || typeof caches === 'undefined') return false
  try {
    const registration = await navigator.serviceWorker.getRegistration()
    if (!registration?.active) return false
    for (const file of audio ? await voiceFiles(course) : []) if (!await caches.match(file)) return false
    return true
  } catch {
    return false
  }
}
