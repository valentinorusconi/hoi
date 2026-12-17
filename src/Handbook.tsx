import { Suspense, use, useState, type ReactNode } from 'react'
import { CalendarPlus, Check, ExternalLink, Phone, Search } from 'lucide-react'
import { loadCourse } from './course'
import { verdicts } from './course/author'
import type { Exercise, Source } from './course/types'
import { cantons } from './guide/cantons'
import { emergencies, tasks } from './guide/checklist'
import { calendar, plan, usual, type Item, type Status } from './guide/plan'
import type { Canton, OfficeKind, Situation } from './guide/types'
import { dateKey, type Newcomer } from './progress'
import { Meter, useApp } from './ui'
import './handbook.css'

/** The guide course explains the topics behind the checklist and the handbook. */
export const guideCourse = 'en-ch'
type Tab = 'checklist' | 'topics' | 'canton'
const kinds: OfficeKind[] = ['portal', 'welcome', 'migration', 'roads', 'tax', 'premiums', 'schools']
const sorted = (locale: string) => [...cantons].sort((a, b) => a.name.localeCompare(b.name, locale))
const blank: Newcomer = { arrival: null, canton: null, situation: usual, done: [] }

/** A deadline as a calendar date in the interface language. */
export const dayName = (key: string, locale: string, month: 'long' | 'short' = 'long') => new Intl.DateTimeFormat(locale,
  { day: 'numeric', month, ...month === 'long' ? { year: 'numeric' } : {} }).format(new Date(`${key}T12:00:00`))

/** The first open task that is overdue or due within a week. */
export function pressing(newcomer: Newcomer | undefined, now = Date.now()): Item | undefined {
  if (!newcomer?.arrival) return undefined
  return plan(tasks, newcomer, now, cantons.find(c => c.code === newcomer.canton))
    .find(item => item.status === 'overdue' || item.status === 'soon')
}

function External({ source, children }: { source: Source; children?: ReactNode }) {
  return <a className="source" href={source.url} target="_blank" rel="noopener">
    {children ?? source.label}<ExternalLink size={14} aria-hidden/>
  </a>
}

export function Handbook() {
  const { t } = useApp()
  const [tab, setTab] = useState<Tab>('checklist')
  return <div className="stack handbook">
    <h1>{t.handbook.title}</h1>
    <div className="segmented tabs" role="tablist" aria-label={t.handbook.title}>
      {(['checklist', 'topics', 'canton'] as const).map(id =>
        <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{t.handbook.tabs[id]}</button>)}
    </div>
    {tab === 'checklist' && <Checklist/>}
    {tab === 'topics' && <Suspense fallback={<p role="status" className="sub">{t.course.loading}</p>}><Topics/></Suspense>}
    {tab === 'canton' && <CantonOffices/>}
  </div>
}

function Setup({ initial, done }: { initial: Newcomer; done: () => void }) {
  const { update, t } = useApp()
  const s = t.handbook.setup
  const [arrival, setArrival] = useState(initial.arrival ?? dateKey())
  const [canton, setCanton] = useState(initial.canton ?? '')
  const [situation, setSituation] = useState<Situation>(initial.situation)
  const choice = <K extends 'origin' | 'work'>(key: K, values: Situation[K][], note?: string) => <div className="choice">
    <span id={`setup-${key}`}>{s[key]}</span>
    <div className="segmented" role="radiogroup" aria-labelledby={`setup-${key}`} aria-describedby={note ? `setup-${key}-note` : undefined}>
      {values.map(value => <label key={value}>
        <input type="radio" name={key} checked={situation[key] === value} onChange={() => setSituation({ ...situation, [key]: value })}/>
        {s[value]}
      </label>)}
    </div>
    {note && <small className="sub" id={`setup-${key}-note`}>{note}</small>}
  </div>
  return <form className="panel group setup" onSubmit={e => {
    e.preventDefault()
    update(p => ({ ...p, newcomer: { ...p.newcomer ?? blank, arrival, canton: canton || null, situation } }))
    done()
    // On a phone the form ends far down the page; the checklist starts at the top.
    window.scrollTo(0, 0)
  }}>
    <h2>{s.title}</h2>
    <p className="sub">{s.text}</p>
    <label className="field">{s.arrival}<input type="date" required value={arrival} onChange={e => setArrival(e.target.value)}/></label>
    <label className="field">{s.canton}
      <select value={canton} onChange={e => setCanton(e.target.value)}>
        <option value="">{s.choose}</option>
        {sorted(t.locale).map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
      </select>
    </label>
    {choice('origin', ['eu', 'other'])}
    {choice('work', ['employed', 'self', 'none'], s.workNote)}
    {(['car', 'children', 'dog'] as const).map(key => <label key={key} className="spread">{s[key]}
      <input type="checkbox" role="switch" checked={situation[key]} onChange={e => setSituation({ ...situation, [key]: e.target.checked })}/>
    </label>)}
    <button className="primary">{s.save}</button>
  </form>
}

function Checklist() {
  const { p, update, t } = useApp()
  const [editing, setEditing] = useState(false)
  // Set by the tick that finishes the checklist, so the celebration doesn't replay on later visits.
  const [cheer, setCheer] = useState(false)
  const newcomer = p.newcomer
  if (!newcomer?.arrival || editing) return <Setup initial={newcomer ?? blank} done={() => setEditing(false)}/>
  const canton = cantons.find(c => c.code === newcomer.canton)
  const items = plan(tasks, newcomer, Date.now(), canton)
  const done = items.filter(item => item.status === 'done').length
  const groups = new Map<Status, Item[]>()
  for (const item of items) groups.set(item.status, [...groups.get(item.status) ?? [], item])
  function toggle(id: string) {
    const open = items.filter(item => item.status !== 'done')
    setCheer(open.length === 1 && open[0].task.id === id)
    update(p => {
      const current = p.newcomer ?? blank
      const marked = current.done.includes(id)
      return { ...p, newcomer: { ...current, done: marked ? current.done.filter(other => other !== id) : [...current.done, id] } }
    })
  }
  function download() {
    const url = URL.createObjectURL(new Blob([calendar(items, 'Hoi')], { type: 'text/calendar' }))
    const a = document.createElement('a')
    a.href = url
    a.download = t.handbook.calendarFile
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <>
    <section className={cheer && done === items.length ? 'panel group cheer' : 'panel group'}>
      <div className="spread">
        <h2>{t.handbook.progress(done, items.length)}</h2>
        <button className="link" onClick={() => { setCheer(false); setEditing(true) }}>{t.handbook.edit}</button>
      </div>
      <Meter value={done} max={items.length} name={t.handbook.progress(done, items.length)}/>
      <button className="secondary" onClick={download}><CalendarPlus size={20} aria-hidden/>{t.handbook.calendar}</button>
    </section>
    {[...groups].map(([status, list]) => <section key={status} className="group" aria-label={t.handbook.groups[status]}>
      <h2 className={`task-group ${status}`}>{t.handbook.groups[status]}</h2>
      {list.map(item => <Task key={item.task.id} item={item} canton={canton} toggle={() => toggle(item.task.id)}/>)}
    </section>)}
  </>
}

function Task({ item, canton, toggle }: { item: Item; canton?: Canton; toggle: () => void }) {
  const { course, jump, switchCourse, t } = useApp()
  const { task, due, status, local } = item
  const office = task.office && canton?.offices[task.office]
  // Some cantons keep the residents' register themselves.
  const residents = task.registration ? canton?.residents : undefined
  const date = due && dayName(due, t.locale)
  const unit = course.units.findIndex(u => u.id === task.learn)
  const finished = status === 'done'
  // What is due now is open; everything else opens with a tap on its title.
  return <article className={`panel task ${status}`}>
    <button className="tick" aria-pressed={finished} onClick={toggle}
      aria-label={finished ? t.handbook.unmark(task.title) : t.handbook.mark(task.title)}>{finished && <Check strokeWidth={4}/>}</button>
    <details open={status === 'overdue' || status === 'soon'}>
      <summary>
        <h3>{task.title}</h3>
        {/* Open-ended tasks are already grouped under their timing. */}
        {date && <p className="due">{t.handbook.by(date)}</p>}
      </summary>
      <p>{task.text}</p>
      {local && <p className="local">
        <External source={local.source}>{t.handbook.localRule(canton!.name, local.days)}</External>
      </p>}
      {residents && <p className="local">{residents.text} <External source={residents.source}/></p>}
      <div className="task-links">
        {office && <External source={office}>{`${canton!.name}: ${t.handbook.canton.offices[task.office!]}`}</External>}
        <External source={task.source}>{t.exercise.source(task.source.label)}</External>
        {task.learn && <button className="link" onClick={() => course.id === guideCourse && unit >= 0 ? jump(unit) : switchCourse(guideCourse, task.learn)}>
          {t.handbook.learn}</button>}
      </div>
    </details>
  </article>
}

/** Accents and case don't matter when searching (Gemeinde = gemeinde, Rösti = Rosti). */
const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

interface Fact { question: string; answer: string; context?: string; gap?: boolean }
/** What an exercise teaches, as a question and its answer; matching pairs are in the glossary. */
function fact(e: Exercise, yes: string, no: string): Fact | null {
  if (e.kind === 'choice') {
    const judged = Object.values(verdicts).find(pair => (pair as readonly string[]).includes(e.meaning))
    return { question: e.phrase, answer: judged ? e.meaning === judged[0] ? yes : no : e.meaning }
  }
  if (e.kind === 'gap' && e.prompt?.includes('___')) return { question: e.prompt, answer: e.answer ?? '', gap: true }
  if (e.kind === 'story' || e.kind === 'dialogue') return { context: e.phrase, question: e.prompt ?? '', answer: e.answer ?? '' }
  return null
}

/** A completed sentence shows the answer in place of the gap. */
function Question({ fact }: { fact: Fact }) {
  if (!fact.gap) return <><b>{fact.question}</b> <span className="answer">{fact.answer}</span></>
  const [before, after] = fact.question.split('___')
  return <b>{before}<span className="answer">{fact.answer}</span>{after}</b>
}

function Topics() {
  const { t } = useApp()
  const guide = use(loadCourse(guideCourse))
  const [query, setQuery] = useState('')
  const q = plain(query.trim())
  const match = (...texts: (string | undefined)[]) => !q || plain(texts.join(' ')).includes(q)
  const numbers = emergencies.filter(e => match(e.number, e.label, e.text))
  const units = guide.units.map(unit => {
    const facts = unit.lessons.flatMap(lesson => lesson.exercises)
      .flatMap(e => { const f = fact(e, t.handbook.true, t.handbook.false); return f ? [{ ...f, tip: e.tip, source: e.source }] : [] })
    return {
      unit,
      tips: unit.tips.filter(tip => match(tip.title, tip.text)),
      words: unit.words.filter(word => match(word.phrase, word.meaning)),
      facts: facts.filter(f => match(f.context, f.question, f.answer, f.tip)),
    }
  }).filter(entry => !q || entry.tips.length || entry.words.length || entry.facts.length)
  return <>
    <label className="search-field"><Search size={20} aria-hidden/>
      <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.handbook.search} aria-label={t.handbook.searchLabel}/>
    </label>
    {!!numbers.length && <section className="panel group emergency" aria-labelledby="emergency">
      <h2 id="emergency">{t.handbook.emergency}</h2>
      <ul className="numbers">{numbers.map(e => <li key={e.number}>
        <a className="number" href={`tel:${e.number}`}><Phone size={17} aria-hidden/>{e.number}</a>
        <span><b>{e.label}</b><small className="sub">{e.text}</small></span>
      </li>)}</ul>
    </section>}
    {!units.length && !numbers.length && <p className="sub" role="status">{t.handbook.none}</p>}
    {/* Starting or clearing a search opens or closes every topic: new keys show that at once instead of animating each. */}
    {units.map(({ unit, tips, words, facts }) => <details key={q ? `found:${unit.id}` : unit.id} className="panel topic" open={!!q}>
      <summary><h2>{unit.title}</h2></summary>
      {tips.map(tip => <section key={tip.title} className="topic-tip">
        <h3>{tip.title}</h3><p>{tip.text}</p>
        {tip.source && <External source={tip.source}>{t.exercise.source(tip.source.label)}</External>}
      </section>)}
      {!!words.length && <section>
        <h3>{t.handbook.terms}</h3>
        <dl className="terms">{words.map(word => <div key={word.phrase}><dt>{word.phrase}</dt><dd>{word.meaning}</dd></div>)}</dl>
      </section>}
      {!!facts.length && <details className="facts" open={!!q}>
        <summary>{t.handbook.facts(facts.length)}</summary>
        <ul>{facts.map((f, i) => <li key={i}>
          {f.context && <p className="context">{f.context}</p>}
          <Question fact={f}/>
          <p className="sub">{f.tip}</p>
          {f.source && <External source={f.source}>{t.exercise.source(f.source.label)}</External>}
        </li>)}</ul>
      </details>}
    </details>)}
  </>
}

function CantonOffices() {
  const { p, update, t } = useApp()
  const code = p.newcomer?.canton ?? ''
  const canton = cantons.find(c => c.code === code)
  return <>
    <label className="field">{t.handbook.setup.canton}
      <select value={code} onChange={e => {
        const value = e.target.value || null
        update(p => ({ ...p, newcomer: { ...p.newcomer ?? blank, canton: value } }))
      }}>
        <option value="">{t.handbook.setup.choose}</option>
        {sorted(t.locale).map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
      </select>
    </label>
    {canton ? <section className="panel group">
      <div>
        <h2>{canton.name}</h2>
        <p className="sub">{[canton.local, t.handbook.canton.capital(canton.capital),
          canton.languages.map(l => t.handbook.canton.languages[l]).join(', ')].join(' · ')}</p>
      </div>
      <ul className="offices">{kinds.filter(kind => canton.offices[kind]).map(kind => <li key={kind}>
        <External source={canton.offices[kind]!}>{t.handbook.canton.offices[kind]}</External>
        <small className="sub">{canton.offices[kind]!.label}</small>
      </li>)}</ul>
      {canton.residents ? <p>{canton.residents.text} <External source={canton.residents.source}/></p>
        : <p className="sub">{t.handbook.canton.commune}</p>}
    </section> : <p className="sub">{t.handbook.canton.pick}</p>}
    {canton && (canton.register || !!canton.notes?.length) && <section className="panel group" aria-labelledby="differences">
      <h2 id="differences">{t.handbook.canton.differences}</h2>
      <ul className="notes">
        {canton.register && <li>{t.handbook.canton.register(canton.register.days)} <External source={canton.register.source}/></li>}
        {canton.notes?.map(note => <li key={note.text}>{note.text} <External source={note.source}/></li>)}
      </ul>
    </section>}
  </>
}

/** The next deadlines next to the learning path, or an invitation to set up the checklist. */
export function ChecklistCard() {
  const { p, go, t } = useApp()
  const newcomer = p.newcomer
  if (!newcomer?.arrival) return <section className="panel group checklist-card">
    <h2>{t.handbook.rail.title}</h2>
    <p className="sub">{t.handbook.rail.setup}</p>
    <button className="secondary" onClick={() => go('ratgeber')}>{t.handbook.rail.start}</button>
  </section>
  const next = plan(tasks, newcomer, Date.now(), cantons.find(c => c.code === newcomer.canton))
    .filter(item => item.status !== 'done').slice(0, 3)
  return <section className="panel group checklist-card">
    <header className="spread"><h2>{t.handbook.rail.title}</h2>
      <button className="link" onClick={() => go('ratgeber')}>{t.handbook.rail.all}</button></header>
    <ul>{next.map(({ task, due, status }) => <li key={task.id} className={status}>
      <b>{task.title}</b>
      <small className="sub">{due ? t.handbook.by(dayName(due, t.locale, 'short'))
        : typeof task.due === 'string' ? t.handbook.due[task.due] : ''}</small>
    </li>)}</ul>
  </section>
}
