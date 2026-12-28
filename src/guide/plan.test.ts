import { expect, it } from 'vitest'
import type { Newcomer } from '../progress'
import { applies, calendar, deadline, plan, usual } from './plan'
import type { Task } from './types'

const source = { label: 'ch.ch', url: 'https://www.ch.ch/en/' }
const task = (id: string, due: Task['due'], when?: Task['when']): Task => ({ id, title: id, text: `About ${id}.`, due, when, source })
const tasks = [
  task('register', { days: 14 }), task('insurance', { months: 3 }), task('licence', { months: 12 }, { car: true }),
  task('visa', 'before', { origin: 'other' }), task('bank', 'soon'), task('move', 'ongoing'), task('school', { days: 7 }, { children: true }),
]
const newcomer = (change: Partial<Newcomer> = {}): Newcomer =>
  ({ arrival: '2026-01-31', canton: 'ZH', situation: usual, done: [], ...change })

it('limits tasks to the learner’s situation', () => {
  expect(applies(tasks[2], usual)).toBe(false)
  expect(applies(tasks[2], { ...usual, car: true })).toBe(true)
  expect(applies(tasks[3], { ...usual, origin: 'other' })).toBe(true)
  expect(applies(tasks[0], { ...usual, dog: true })).toBe(true)
})

it('counts deadlines from the day of arrival, ending months on their last day', () => {
  expect(deadline({ days: 14 }, '2026-01-31')).toBe('2026-02-14')
  expect(deadline({ months: 1 }, '2026-01-31')).toBe('2026-02-28')
  expect(deadline({ months: 1 }, '2028-01-31')).toBe('2028-02-29')
  expect(deadline({ months: 3 }, '2026-12-17')).toBe('2027-03-17')
  expect(deadline('soon', '2026-01-31')).toBeNull()
})

it('puts late tasks first, then deadlines in order, then open-ended and done ones', () => {
  const now = new Date('2026-02-10T09:00:00').getTime()
  const items = plan(tasks, newcomer({ situation: { ...usual, car: true }, done: ['bank'] }), now)
  expect(items.map(item => [item.task.id, item.status, item.due])).toEqual([
    ['register', 'soon', '2026-02-14'],
    ['insurance', 'later', '2026-04-30'],
    ['licence', 'later', '2027-01-31'],
    ['move', 'ongoing', null],
    ['bank', 'done', null],
  ])
  const late = plan(tasks, newcomer(), new Date('2026-02-20T09:00:00').getTime())
  expect(late[0]).toMatchObject({ status: 'overdue', task: { id: 'register' } })
  // Someone who hasn't moved yet sees first what must happen before arriving.
  const planned = plan(tasks, newcomer({ arrival: '2026-03-01', situation: { ...usual, origin: 'other' } }), now)
  expect(planned.map(item => item.status).slice(0, 2)).toEqual(['before', 'later'])
  // Without an arrival date there are no deadlines yet.
  expect(plan(tasks, newcomer({ arrival: null })).map(item => item.status)).toEqual(['open', 'open', 'open', 'ongoing'])
})

it('uses a canton’s own registration deadline', () => {
  const canton = { code: 'VD', name: 'Vaud', local: 'Vaud', languages: ['fr' as const], capital: 'Lausanne', offices: {},
    register: { days: 8, source } }
  const register = { ...tasks[0], registration: true as const }
  const [item] = plan([register], newcomer(), new Date('2026-02-01T09:00:00').getTime(), canton)
  expect(item).toMatchObject({ due: '2026-02-08', local: { days: 8 } })
  expect(plan([register], newcomer(), new Date('2026-02-01T09:00:00').getTime())[0]).toEqual(
    { task: register, due: '2026-02-14', status: 'later' })
})

it('carries the shorter local rule and registration office into the calendar', () => {
  const rule = { label: 'Eight days', url: 'https://example.ch/rule' }
  const office = { label: 'Residents', url: 'https://example.ch/register' }
  const canton = { code: 'VD', name: 'Vaud', local: 'Vaud', languages: ['fr' as const], capital: 'Lausanne',
    offices: {}, register: { days: 8, source: rule }, residents: { text: 'Register here.', source: office } }
  const items = plan([{ ...tasks[0], registration: true }], newcomer(), Date.now(), canton)
  const file = calendar(items, 'Hoi', new Date(), { canton, localRule: (name, n) => `${name}: ${n} days` }).replaceAll('\r\n ', '')
  expect(file).toContain('DTSTART;VALUE=DATE:20260208')
  expect(file).toContain('Vaud: 8 days')
  expect(file).toContain(rule.url)
  expect(file).toContain(office.url)
  expect(file).toContain(source.url)
})

it('exports open deadlines as all-day calendar events', () => {
  const items = plan(tasks, newcomer({ done: ['register'] }), new Date('2026-02-01T09:00:00').getTime())
  const ics = calendar(items, 'Hoi', new Date('2026-02-01T08:00:00Z'))
  expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true)
  expect(ics).toContain('DTSTART;VALUE=DATE:20260430\r\nDTEND;VALUE=DATE:20260501\r\nSUMMARY:Hoi: insurance')
  expect(ics).not.toContain('SUMMARY:Hoi: register')
  expect(ics).toContain('BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:insurance\r\nTRIGGER:-P6DT15H\r\nEND:VALARM')
  expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(2 * ics.match(/BEGIN:VEVENT/g)!.length)
  expect(ics).not.toContain('SUMMARY:Hoi: bank')
  expect(ics.split('\r\n').every(line => new TextEncoder().encode(line).length <= 75)).toBe(true)
  expect(calendar([{ task: { ...tasks[0], text: 'A; b, c\nd' }, due: '2026-02-14', status: 'soon' }], 'Hoi'))
    .toContain('DESCRIPTION:A\\; b\\, c\\nd\\nch.ch: https://www.ch.ch/en/')
})
