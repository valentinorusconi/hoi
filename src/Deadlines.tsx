import { useGuide, type Guide } from './guide'
import { plan, type Item } from './guide/plan'
import type { Newcomer } from './progress'
import { useApp } from './ui'

/** A deadline as a calendar date in the interface language. */
export const dayName = (key: string, locale: string, month: 'long' | 'short' = 'long') => new Intl.DateTimeFormat(locale,
  { day: 'numeric', month, ...month === 'long' ? { year: 'numeric' } : {} }).format(new Date(`${key}T12:00:00`))

/** The first open task that is overdue or due within a week. */
export function pressing(newcomer: Newcomer | undefined, guide: Guide | null, now = Date.now()): Item | undefined {
  if (!newcomer?.arrival || !guide) return undefined
  return plan(guide.tasks, newcomer, now, guide.cantons.find(c => c.code === newcomer.canton))
    .find(item => item.status === 'overdue' || item.status === 'soon')
}

/** The next deadlines next to the learning path, or an invitation to set up the checklist. */
export function ChecklistCard() {
  const { p, go, t, course } = useApp()
  const guide = useGuide(course.from)
  const newcomer = p.newcomer
  if (!newcomer?.arrival) return <section className="panel group checklist-card">
    <h2>{t.handbook.rail.title}</h2>
    <p className="sub">{t.handbook.rail.setup}</p>
    <button className="secondary" onClick={() => go('ratgeber')}>{t.handbook.rail.start}</button>
  </section>
  if (!guide) return null
  const next = plan(guide.tasks, newcomer, Date.now(), guide.cantons.find(c => c.code === newcomer.canton))
    .filter(item => item.status !== 'done').slice(0, 3)
  return <section className="panel group checklist-card">
    <header className="spread"><h2>{t.handbook.rail.title}</h2>
      <button className="link" onClick={() => go('ratgeber')}>{t.handbook.rail.all}</button></header>
    {!next.length ? <p className="sub">{t.handbook.complete}</p> : <ul>{next.map(({ task, due, status }) => <li key={task.id} className={status}>
      <b>{task.title}</b>
      <small className="sub">{due ? t.handbook.by(dayName(due, t.locale, 'short'))
        : typeof task.due === 'string' ? t.handbook.due[task.due] : ''}</small>
    </li>)}</ul>}
  </section>
}
