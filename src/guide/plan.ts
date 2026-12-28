import { dateKey, type Newcomer } from '../progress'
import type { Source } from '../course/types'
import type { Canton, Due, Situation, Task } from './types'

/** A newcomer before answering: from the EU/EFTA, employed, without car, children or dog. */
export const usual: Situation = { origin: 'eu', work: 'employed', car: false, children: false, dog: false }

/** Whether a task concerns this situation: every listed condition must match. */
export function applies(task: Task, situation: Situation) {
  return Object.entries(task.when ?? {}).every(([key, value]) => situation[key as keyof Situation] === value)
}

/** The deadline as a calendar day, counted from the day of arrival; none for open-ended tasks. */
export function deadline(due: Due, arrival: string): string | null {
  if (typeof due === 'string') return null
  const date = new Date(`${arrival}T12:00:00`)
  if ('days' in due) date.setDate(date.getDate() + due.days)
  else {
    // A month later on the same day, or the month's last day (31 January + 1 month = 28 or 29 February).
    const day = date.getDate()
    date.setDate(1)
    date.setMonth(date.getMonth() + due.months)
    date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()))
  }
  return dateKey(date.getTime())
}

export type Status = 'overdue' | 'soon' | 'later' | 'before' | 'open' | 'ongoing' | 'done'
export interface Item {
  task: Task
  due: string | null
  status: Status
  /** The canton's own deadline, when it replaces the usual one. */
  local?: { days: number; source: Source }
}
const rank: Status[] = ['overdue', 'soon', 'later', 'before', 'open', 'ongoing', 'done']
// Before the move, what must happen before arriving comes first.
const ahead: Status[] = ['before', 'overdue', 'soon', 'later', 'open', 'ongoing', 'done']

/** The learner's tasks: what is late first, then by deadline; open-ended and done ones last. */
export function plan(tasks: Task[], newcomer: Newcomer, now = Date.now(), canton?: Canton): Item[] {
  const today = dateKey(now)
  const week = dateKey(now, 7)
  const items = tasks.filter(task => applies(task, newcomer.situation)).map((task): Item => {
    const local = task.registration ? canton?.register : undefined
    const due = newcomer.arrival ? deadline(local ? { days: local.days } : task.due, newcomer.arrival) : null
    const status: Status = newcomer.done.includes(task.id) ? 'done'
      : due ? due < today ? 'overdue' : due <= week ? 'soon' : 'later'
      : task.due === 'before' ? 'before' : task.due === 'ongoing' ? 'ongoing' : 'open'
    return local ? { task, due, status, local } : { task, due, status }
  })
  const order = newcomer.arrival && newcomer.arrival > today ? ahead : rank
  return items.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || (a.due ?? '').localeCompare(b.due ?? ''))
}

// RFC 5545: escape text, and fold lines longer than 75 octets.
const escape = (text: string) => text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')
function fold(line: string) {
  const bytes = new TextEncoder().encode(line)
  if (bytes.length <= 75) return line
  const parts: string[] = []
  let part = ''
  for (const char of line) {
    if (new TextEncoder().encode(part + char).length > (parts.length ? 74 : 75)) {
      parts.push(part)
      part = ''
    }
    part += char
  }
  return [...parts, part].join('\r\n ')
}

export function openDeadline(item: Item) {
  return !!item.due && item.status !== 'done'
}

interface LocalInfo {
  canton: Canton
  localRule: (name: string, days: number) => string
}

function description({ task, local }: Item, info?: LocalInfo) {
  const office = task.office && info?.canton.offices[task.office]
  const residents = task.registration && info?.canton.residents
  const link = (source: Source) => `${source.label}: ${source.url}`
  return [
    local && info && info.localRule(info.canton.name, local.days),
    local && link(local.source),
    residents && residents.text,
    residents && link(residents.source),
    task.text,
    office && link(office),
    link(task.source),
  ].filter(Boolean).join('\n')
}

/** Open tasks with a deadline as all-day events, for any calendar app, with reminders a week and a day before at 9:00. */
export function calendar(items: Item[], app: string, stamp = new Date(), info?: LocalInfo): string {
  const day = (key: string) => key.replaceAll('-', '')
  const next = (key: string) => day(dateKey(new Date(`${key}T12:00:00`).getTime(), 1))
  const utc = stamp.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const events = items.filter(openDeadline).flatMap(item => [
    'BEGIN:VEVENT',
    `UID:${item.task.id}@${app.toLowerCase()}`,
    `DTSTAMP:${utc}`,
    `DTSTART;VALUE=DATE:${day(item.due!)}`,
    `DTEND;VALUE=DATE:${next(item.due!)}`,
    `SUMMARY:${escape(`${app}: ${item.task.title}`)}`,
    `DESCRIPTION:${escape(description(item, info))}`,
    // Triggers count from midnight at the start of the deadline's day.
    ...['-P6DT15H', '-PT15H'].flatMap(trigger => [
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escape(item.task.title)}`, `TRIGGER:${trigger}`, 'END:VALARM',
    ]),
    'END:VEVENT',
  ])
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${app}//Arrival checklist//EN`, 'CALSCALE:GREGORIAN',
    ...events, 'END:VCALENDAR', '',
  ].map(fold).join('\r\n')
}
