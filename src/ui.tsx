import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react'
import { Volume2, X } from 'lucide-react'
import type { Learner } from './account'
import type { Course, Lesson, Unit } from './course/types'
import type { Messages } from './i18n'
import type { Session, Task } from './study'
import { speak } from './audio'

export const pages = ['lernen', 'ratgeber', 'ueben', 'ranglisten', 'missionen', 'shop', 'profil', 'einstellungen'] as const
export type Page = typeof pages[number]
export const handbookTabs = ['checklist', 'topics', 'canton'] as const
export type HandbookTab = typeof handbookTabs[number]
export const handbookUrl = (tab: HandbookTab) => tab === 'checklist' ? '#ratgeber' : `#ratgeber?tab=${tab}`
export type Overlay = 'course' | 'streak' | 'hearts' | 'more' | 'auth' | 'setup' | 'about' | 'emergency'
  | { guide: Unit } | { lesson: Lesson } | { chest: Unit } | { report: Task; answer: string }
export interface AppState extends Learner {
  course: Course
  t: Messages
  go: (page: Page, tab?: HandbookTab) => void
  open: (overlay: Overlay | null) => void
  start: (session: Session) => void
  jump: (index: number) => void
  toast: (message: string) => void
  /** Switch to another course, optionally scrolled to one of its units. */
  switchCourse: (id: string, unit?: string) => void
}
export const AppContext = createContext<AppState | null>(null)
export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('AppContext missing')
  return value
}

export function OfficialInfo() {
  const { course, t } = useApp()
  return <p className="sub">
    {t.about.independent}{' '}
    <a className="link" href={`https://www.ch.ch/${course.from}/`} target="_blank" rel="noopener">{t.about.official}</a>
  </p>
}

export function Modal({ title, children, close, wide = false, closeLabel }: {
  title: string; children: ReactNode; close: () => void; wide?: boolean; closeLabel: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  return <dialog ref={dialog} className={wide ? 'modal wide' : 'modal'} aria-label={title}
    onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === dialog.current) close() }}>
    <div className="modal-body">
      <header><h2>{title}</h2><button className="icon-btn" aria-label={closeLabel} onClick={close}><X/></button></header>
      {children}
    </div>
  </dialog>
}

/** A dialog inside the app, labelled in the interface language. */
export function Dialog(props: { title: string; children: ReactNode; close: () => void; wide?: boolean }) {
  const { t } = useApp()
  return <Modal {...props} closeLabel={t.common.close}/>
}

/** Whether a phrase of the course can be played: guide courses and text-only lines have no audio. */
export function audible(course: Course, text: string) {
  return course.kind !== 'guide' && !course.silent?.includes(text.trim())
}

/** Plays a phrase of a language course. */
export function Voice({ text }: { text: string }) {
  const { t, course } = useApp()
  if (!audible(course, text)) return null
  return <button className="icon-btn voice" aria-label={t.common.listenTo(text)} onClick={() => speak(text)}>
    <Volume2 strokeWidth={2.6}/>
  </button>
}

/** A progress bar; `label` is also shown inside, `name` only read out. */
export function Meter({ value, max, label, name }: { value: number; max: number; label?: string; name?: string }) {
  return <div className="meter" role="progressbar" aria-label={name ?? label}
    aria-valuenow={Math.min(value, max)} aria-valuemax={max}>
    <div style={{ width: `${Math.min(value * 100 / max, 100)}%` }}/>
    {label && <span>{label}</span>}
  </div>
}
