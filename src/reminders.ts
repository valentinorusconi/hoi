import { dayName } from './Deadlines'
import type { Guide } from './guide'
import { plan } from './guide/plan'
import type { Messages } from './i18n'
import type { Reminder } from './native'
import { daily, type Progress } from './progress'

/** Days of daily reminders scheduled ahead; the app reschedules them whenever it opens. */
const ahead = 14

/**
 * The notifications the app schedules on a phone: the daily reminder at the learner's time,
 * except today once they've practised, and each open deadline a week and a day before, at 9:00.
 */
export function reminders(p: Progress, guide: Guide | null, t: Messages, now = Date.now()): Reminder[] {
  const list: Reminder[] = []
  const time = /^(\d\d):(\d\d)$/.exec(p.settings.reminder)
  if (time) {
    const practised = daily(p, now).lessons > 0
    for (let day = practised ? 1 : 0; day < ahead; day++) {
      const at = new Date(now)
      at.setDate(at.getDate() + day)
      at.setHours(Number(time[1]), Number(time[2]), 0, 0)
      list.push({ at, title: t.reminder.title, body: t.reminder.body })
    }
  }
  const newcomer = p.newcomer
  if (guide && newcomer?.arrival) {
    const canton = guide.cantons.find(c => c.code === newcomer.canton)
    for (const { task, due, status } of plan(guide.tasks, newcomer, now, canton)) {
      if (!due || status === 'done') continue
      for (const before of [7, 1]) {
        const at = new Date(`${due}T09:00:00`)
        at.setDate(at.getDate() - before)
        list.push({ at, title: t.reminder.checklist, body: `${t.handbook.by(dayName(due, t.locale))}: ${task.title}` })
      }
    }
  }
  return list.filter(r => r.at.getTime() > now).sort((a, b) => a.at.getTime() - b.at.getTime())
}
