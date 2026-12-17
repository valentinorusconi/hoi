import { expect, it } from 'vitest'
import { guide } from './guide/english'
import { messages } from './i18n'
import { fresh, type Progress } from './progress'
import { reminders } from './reminders'

const t = messages.en
const now = new Date('2026-03-02T08:00:00').getTime()
const learner = (change: Partial<Progress> = {}): Progress => ({ ...fresh(now), ...change })

it('reminds daily at the learner’s time, but not today after a lesson', () => {
  const p = learner({ settings: { ...fresh(now).settings, reminder: '18:30' } })
  const list = reminders(p, null, t, now)
  expect(list).toHaveLength(14)
  expect(list[0].at).toEqual(new Date('2026-03-02T18:30:00'))
  expect(list[0]).toMatchObject({ title: t.reminder.title, body: t.reminder.body })
  const practised = { ...p, days: { '2026-03-02': { lessons: 1, xp: 10, correct: 5, perfect: 1, seconds: 60, claimed: [] } } }
  expect(reminders(practised, null, t, now)[0].at).toEqual(new Date('2026-03-03T18:30:00'))
  expect(reminders(learner(), null, t, now)).toEqual([])
})

it('reminds of each open deadline a week and a day before, in order', () => {
  const p = learner({ newcomer: { arrival: '2026-03-01', canton: 'ZH',
    situation: { origin: 'eu', work: 'employed', car: false, children: false, dog: false }, done: ['health-insurance'] } })
  const list = reminders(p, guide, t, now)
  const register = guide.tasks.find(task => task.id === 'register')!
  // Registering is due on 15 March: reminders on 8 and 14 March at 9:00.
  expect(list.filter(r => r.body.endsWith(register.title)).map(r => r.at)).toEqual([
    new Date('2026-03-08T09:00:00'), new Date('2026-03-14T09:00:00')])
  expect(list.some(r => r.body.includes(guide.tasks.find(task => task.id === 'health-insurance')!.title))).toBe(false)
  expect(list.every((r, i) => i === 0 || r.at >= list[i - 1].at)).toBe(true)
  expect(list.every(r => r.title === t.reminder.checklist && r.at.getTime() > now)).toBe(true)
})
