import { Suspense, use, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { CalendarDays, CalendarPlus, Check, ExternalLink, Phone, Printer, Search, X } from 'lucide-react'
import { loadCourse } from './course'
import type { Source } from './course/types'
import { dayName } from './Deadlines'
import { Numbers } from './Emergency'
import { guideCourseFor, loadGuide } from './guide'
import { calendar, openDeadline, plan, usual, type Item, type Status } from './guide/plan'
import { handbookSearch, kinds, registrationNote, type Fact } from './guide/search'
import type { Canton, Note, Situation } from './guide/types'
import { dateKey, type Newcomer } from './progress'
import { handbookTabs, type HandbookTab, Meter, OfficialInfo, useApp } from './ui'
import './handbook.css'
import { hasServer, native, notificationsAllowed, saveFile } from './native'

const sorted = (cantons: Canton[], locale: string) => [...cantons].sort((a, b) => a.name.localeCompare(b.name, locale))
const blank: Newcomer = { arrival: null, canton: null, situation: usual, done: [] }

function External({ source, children }: { source: Source; children?: ReactNode }) {
  return <a className="source" href={source.url} target="_blank" rel="noopener">
    {children ?? source.label}<ExternalLink size={14} aria-hidden/>
  </a>
}

export function Handbook({ tab }: { tab: HandbookTab }) {
  const { t, go, open } = useApp()
  const [query, setQuery] = useState('')
  return <div className="stack handbook">
    <header className="spread">
      <h1>{t.handbook.title}</h1>
      {(tab !== 'topics' || !!query) && <button className="emergency-link" onClick={() => open('emergency')}>
        <Phone size={16} aria-hidden/>{t.handbook.emergency}
      </button>}
    </header>
    <div className="segmented tabs" role="tablist" aria-label={t.handbook.title}>
      {handbookTabs.map((id, i) =>
        <button key={id} id={`tab-${id}`} role="tab" aria-selected={tab === id} tabIndex={tab === id ? 0 : -1}
          aria-controls="handbook-panel" onClick={() => go('ratgeber', id)}
          onKeyDown={e => {
            const n = handbookTabs.length
            const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]
            if (next === undefined) return
            e.preventDefault()
            const target = handbookTabs[next]
            document.getElementById(`tab-${target}`)?.focus()
            go('ratgeber', target)
          }}>{t.handbook.tabs[id]}</button>)}
    </div>
    <div className="stack" id="handbook-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
      {tab === 'checklist' && <Checklist/>}
      {tab === 'topics' && <Suspense fallback={<p role="status" className="sub">{t.course.loading}</p>}>
        <Topics query={query} setQuery={setQuery}/>
      </Suspense>}
      {tab === 'canton' && <CantonOffices/>}
    </div>
    <OfficialInfo/>
  </div>
}

function Setup({ initial, done }: { initial: Newcomer; done: () => void }) {
  const { update, t, course } = useApp()
  const { cantons, tasks } = use(loadGuide(course.from))
  const s = t.handbook.setup
  const [arrival, setArrival] = useState(initial.arrival ?? dateKey())
  const [canton, setCanton] = useState(initial.canton ?? '')
  const [situation, setSituation] = useState<Situation>(initial.situation)
  const selected = cantons.find(c => c.code === canton)
  const registration = selected && arrival >= '1900-01-01' && arrival.length === 10
    ? plan(tasks, { arrival, canton, situation, done: [] }, Date.now(), selected).find(item => item.task.registration)
    : undefined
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
  return <form className="group setup" aria-labelledby="setup-title" onSubmit={e => {
    e.preventDefault()
    update(p => ({ ...p, newcomer: { ...p.newcomer ?? blank, arrival, canton: canton || null, situation } }))
    // The store apps remind of deadlines with notifications; this is the moment to ask.
    if (native) void notificationsAllowed(true)
    done()
  }}>
    <h2 id="setup-title">{s.title}</h2>
    <div className="move-details">
      <label className="field">{s.arrival}
        <input type="date" required min="1900-01-01" max="9998-12-31" value={arrival} onChange={e => setArrival(e.target.value)}/>
      </label>
      <label className="field">{s.canton}
        <select value={canton} onChange={e => setCanton(e.target.value)}>
          <option value="">{s.choose}</option>
          {sorted(cantons, t.locale).map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
        </select>
      </label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {registration?.due ? <div className="registration">
        <CalendarDays size={22} aria-hidden/>
        <div>
          <b>{registration.task.title}</b>
          <p><time dateTime={registration.due}>{t.handbook.by(dayName(registration.due, t.locale))}</time></p>
          {situation.work !== 'none' && <small>{s.beforeWork}</small>}
          {selected?.residents && <small>{selected.residents.text} <External source={selected.residents.source}/></small>}
          {registration.local && selected && <External source={registration.local.source}>
            {t.handbook.localRule(selected.name, registration.local.days)}
          </External>}
        </div>
      </div> : !selected && <small className="sub">{s.preview}</small>}
    </div>
    {choice('origin', ['eu', 'other'])}
    {choice('work', ['employed', 'self', 'none'], s.workNote)}
    <div className="situations">
      {(['car', 'children', 'dog'] as const).map(key => <label key={key} className="spread">{s[key]}
        <input type="checkbox" role="switch" checked={situation[key]} onChange={e => setSituation({ ...situation, [key]: e.target.checked })}/>
      </label>)}
    </div>
    <small className="sub">{hasServer ? s.text : s.textApp}</small>
    <div className="row">
      {initial.arrival && <button type="button" className="secondary" onClick={done}>{t.common.cancel}</button>}
      <button className="primary expand">{initial.arrival ? t.common.save : s.save}</button>
    </div>
  </form>
}

const filters = ['all', 'deadlines', 'done'] as const
type Filter = typeof filters[number]

function Checklist() {
  const { p, update, t, course } = useApp()
  const { tasks, cantons, emergencies } = use(loadGuide(course.from))
  const h = t.handbook
  const [editing, setEditing] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [last, setLast] = useState<{ id: string; marked: boolean } | null>(null)
  useEffect(() => {
    if (!last) return
    const timer = window.setTimeout(() => setLast(null), 7500)
    return () => window.clearTimeout(timer)
  }, [last])
  // Set by the tick that finishes the checklist, so the celebration doesn't replay on later visits.
  const [cheer, setCheer] = useState(false)
  const newcomer = p.newcomer
  if (!newcomer?.arrival || editing) return <Setup initial={newcomer ?? blank} done={() => {
    setEditing(false)
    window.scrollTo(0, 0)
  }}/>
  const canton = cantons.find(c => c.code === newcomer.canton)
  const items = plan(tasks, newcomer, Date.now(), canton)
  const done = items.filter(item => item.status === 'done').length
  const counts = { all: items.length, deadlines: items.filter(openDeadline).length, done }
  const changed = last && items.find(item => item.task.id === last.id && (item.status === 'done') === last.marked)
  const groups = new Map<Status, Item[]>()
  for (const item of items) groups.set(item.status, [...groups.get(item.status) ?? [], item])
  function mark(id: string, marked: boolean, undo = false) {
    setCheer(marked && done === items.length - 1)
    setLast(undo ? null : { id, marked })
    update(p => {
      const current = p.newcomer
      if (!current || current.done.includes(id) === marked) return p
      return { ...p, newcomer: { ...current, done: marked ? [...current.done, id] : current.done.filter(other => other !== id) } }
    })
  }
  function download() {
    const file = calendar(items, 'Hoi', new Date(), canton && { canton, localRule: h.localRule })
    void saveFile(h.calendarFile, file, 'text/calendar', h.calendar)
  }
  return <>
    <section className={`plan-summary group${cheer && done === items.length ? ' cheer' : ''}`}>
      <h2 className="print-only">Hoi · {h.setup.title}</h2>
      <div className="spread">
        <div>
          <h2>{h.progress(done, items.length)}</h2>
          <p className="sub">{canton && `${canton.name} · `}<time dateTime={newcomer.arrival}>{dayName(newcomer.arrival, t.locale)}</time></p>
        </div>
        <button className="link" onClick={() => {
          setLast(null)
          setCheer(false)
          setEditing(true)
        }}>{h.edit}</button>
      </div>
      <Meter value={done} max={items.length} name={h.progress(done, items.length)}/>
      {done === items.length && <p className="complete" role="status"><Check size={20} aria-hidden/>{h.complete}</p>}
      <div className="plan-actions">
        <button disabled={!counts.deadlines} onClick={download}><CalendarPlus size={18} aria-hidden/>{h.calendar}</button>
        {!native && <button onClick={() => window.print()}><Printer size={18} aria-hidden/>{h.print}</button>}
      </div>
      {native && counts.deadlines > 0 && <small className="sub">{h.notify}</small>}
    </section>
    <div className="task-filters" role="group" aria-label={h.filter}>
      {filters.map(key => <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
        {h.filters[key]} ({counts[key]})
      </button>)}
    </div>
    {!counts[filter] && <p className="sub empty-filter" role="status">{filter === 'done' ? h.noDone : h.noDeadlines}</p>}
    {[...groups].map(([status, list]) => {
      // Keep every group in the printout, including those filtered out on screen.
      const show = filter === 'all' || (filter === 'deadlines' ? openDeadline(list[0]) : status === 'done')
      return <section key={status} className={`task-list group${show ? '' : ' print-only'}`} aria-label={h.groups[status]}>
        <h2 className={`task-group ${status}`}>{h.groups[status]}</h2>
        {list.map(item => <Task key={item.task.id} item={item} canton={canton} toggle={() => mark(item.task.id, status !== 'done')}/>)}
      </section>
    })}
    <p className="print-only print-numbers"><b>{h.emergency}</b> · {emergencies.map(e => `${e.number} ${e.label}`).join(' · ')}</p>
    {changed && createPortal(<div className="toast undo-task">
      <span role="status">{last.marked ? h.groups.done : h.reopened}: {changed.task.title}</span>
      <button onClick={() => mark(last.id, !last.marked, true)}>{h.undo}</button>
      <button aria-label={t.common.close} onClick={() => setLast(null)}><X size={18}/></button>
    </div>, document.body)}
  </>
}

function Task({ item, canton, toggle }: { item: Item; canton?: Canton; toggle: () => void }) {
  const { course, jump, switchCourse, t } = useApp()
  const guideCourse = guideCourseFor(course.from)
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
        {date && <time className="due" dateTime={due!}>{t.handbook.by(date)}</time>}
      </summary>
      {local && <p className="local">
        <External source={local.source}>{t.handbook.localRule(canton!.name, local.days)}</External>
      </p>}
      {residents && <p className="local">{residents.text} <External source={residents.source}/></p>}
      {task.registration && !canton && <p className="local">{t.handbook.setup.preview}</p>}
      <p>{task.text}</p>
      <div className="task-links">
        {office && <External source={office}>{`${canton!.name}: ${t.handbook.canton.offices[task.office!]}`}</External>}
        <External source={task.source}>{t.exercise.source(task.source.label)}</External>
        {task.learn && <button className="link" onClick={() => course.id === guideCourse && unit >= 0 ? jump(unit) : switchCourse(guideCourse, task.learn)}>
          {t.handbook.learn}</button>}
      </div>
    </details>
  </article>
}

/** A completed sentence shows the answer in place of the gap. */
function Question({ fact }: { fact: Fact }) {
  if (!fact.gap) return <><b>{fact.question}</b> <span className="answer">{fact.answer}</span></>
  const [before, after] = fact.question.split('___')
  return <b>{before}<span className="answer">{fact.answer}</span>{after}</b>
}

function LocalResults<T>({ title, entries, render }: { title: string; entries: T[]; render: (entry: T) => ReactNode }) {
  const { t } = useApp()
  if (!entries.length) return null
  return <section className="panel group office-results">
    <h2>{title}</h2>
    <ul className="offices">{entries.slice(0, 4).map(render)}</ul>
    {entries.length > 4 && <details>
      <summary>{t.handbook.showMore(entries.length - 4)}</summary>
      <ul className="offices">{entries.slice(4).map(render)}</ul>
    </details>}
  </section>
}

function LocalNote({ note }: { note: Note }) {
  return <><span>{note.text}</span> <External source={note.source}/></>
}

function Topics({ query, setQuery }: { query: string; setQuery: (value: string) => void }) {
  const { t, course, p } = useApp()
  const lessons = use(loadCourse(guideCourseFor(course.from)))
  const guide = use(loadGuide(course.from))
  const input = useRef<HTMLInputElement>(null)
  const search = useMemo(() => handbookSearch(guide, lessons, t.handbook), [guide, lessons, t])
  const { q, calls, places, notes, units, count } = search(query, p.newcomer?.canton)
  return <>
    <div className="search-field"><Search size={20} aria-hidden/>
      <input ref={input} type="search" value={query} onChange={e => setQuery(e.target.value)}
        placeholder={t.handbook.search} aria-label={t.handbook.searchLabel}/>
      {query && <button className="icon-btn" aria-label={t.handbook.clear} onClick={() => {
        setQuery('')
        input.current?.focus()
      }}><X size={19}/></button>}
    </div>
    {q && <p className="sub" role="status">{count ? t.handbook.found(count) : t.handbook.none}</p>}
    {!!calls.length && <section className="panel group emergency" aria-labelledby="emergency">
      <h2 id="emergency">{t.handbook.emergency}</h2>
      <Numbers numbers={calls}/>
    </section>}
    <LocalResults title={t.handbook.offices} entries={places} render={({ code, kind, source, title }) =>
      <li key={`${code}-${kind}`}>
        <External source={source}>{title}</External>
        <small className="sub">{source.label}</small>
      </li>}/>
    <LocalResults title={t.handbook.rules} entries={notes} render={note =>
      <li key={`${note.code}-${note.text}`}>
        <b>{note.title}</b><LocalNote note={note}/>
        {note.residents && <LocalNote note={note.residents}/>}
      </li>}/>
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
  const { p, update, t, course } = useApp()
  const guide = use(loadGuide(course.from))
  const { cantons } = guide
  const code = p.newcomer?.canton ?? ''
  const canton = cantons.find(c => c.code === code)
  const registration = canton && registrationNote(guide, canton, t.handbook)
  return <>
    <label className="field">{t.handbook.setup.canton}
      <select value={code} onChange={e => {
        const value = e.target.value || null
        update(p => ({ ...p, newcomer: { ...p.newcomer ?? blank, canton: value } }))
      }}>
        <option value="">{t.handbook.setup.choose}</option>
        {sorted(cantons, t.locale).map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
      </select>
    </label>
    {canton ? <section className="panel group">
      <div>
        <h2>{canton.name}</h2>
        <p className="sub">{[canton.local, t.handbook.canton.capital(canton.capital),
          canton.languages.map(l => t.handbook.canton.languages[l]).join(', ')].join(' · ')}</p>
      </div>
      {registration && <p><LocalNote note={registration}/></p>}
      {canton.residents ? <p><LocalNote note={canton.residents}/></p>
        : <p className="sub">{t.handbook.canton.commune}</p>}
      <ul className="offices">{kinds.filter(kind => canton.offices[kind]).map(kind => <li key={kind}>
        <External source={canton.offices[kind]!}>{t.handbook.canton.offices[kind]}</External>
        <small className="sub">{canton.offices[kind]!.label}</small>
      </li>)}</ul>
    </section> : <p className="sub">{t.handbook.canton.pick}</p>}
    {!!canton?.notes?.length && <section className="panel group" aria-labelledby="differences">
      <h2 id="differences">{t.handbook.canton.differences}</h2>
      <ul className="notes">
        {canton.notes.map(note => <li key={note.text}><LocalNote note={note}/></li>)}
      </ul>
    </section>}
  </>
}
