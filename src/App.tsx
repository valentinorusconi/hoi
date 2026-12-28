import { Component, lazy, startTransition, Suspense, use, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { RefreshCw } from 'lucide-react'
import { useLearner, type Learner } from './account'
import { setApiLanguage } from './account/api'
import { selectVoice, stopSpeech } from './audio'
import { Auth, Leagues, Profile } from './Community'
import { asset } from './config'
import { courseIds, languages, loadCourse } from './course'
import { messages } from './i18n'
import { locales, preferredUi } from './lang'
import { savePrefs, warmCourse, onUpdate, applyUpdate } from './offline'
import { CourseOverview, Guide, LessonInfo, Path, placement, Treasure } from './Path'
import { dayName, pressing } from './Deadlines'
import { EmergencyButton, EmergencyDialog } from './Emergency'
import { hasServer, native, onBack, schedule, systemBars } from './native'
import { reminders } from './reminders'
import { useGuide } from './guide'
import { complete, courseOf, daily, dateKey, type Result } from './progress'
import { markPracticed, updatePush } from './push'
import { Report } from './Report'
import { About, Hearts, More, Settings, Setup, Shop, Streak } from './Settings'
import { Missions, Shell } from './Shell'
import { chime, lessonTasks, type Session } from './study'
import { AppContext, handbookTabs, handbookUrl, type HandbookTab, type Overlay, type Page, pages } from './ui'
import { Welcome, type Begin } from './Welcome'
// Welcome and settings also use the lesson answer buttons and mascot sizing.
import './lesson.css'

const Conversation = lazy(() => import('./conversation').then(m => ({ default: m.Conversation })))
const Handbook = lazy(() => import('./Handbook').then(m => ({ default: m.Handbook })))
const Practice = lazy(() => import('./practice').then(m => ({ default: m.Practice })))
const LessonView = lazy(() => import('./Lesson').then(m => ({ default: m.LessonView })))
const Results = lazy(() => import('./Lesson').then(m => ({ default: m.Results })))

function PopUp({ content }: { content: Overlay }) {
  if (content === 'emergency') return <EmergencyDialog/>
  if (typeof content === 'string') {
    const Component = { more: More, hearts: Hearts, streak: Streak, about: About, auth: Auth, setup: Setup, course: CourseOverview }[content]
    return <Component/>
  }
  if ('guide' in content) return <Guide unit={content.guide}/>
  if ('chest' in content) return <Treasure unit={content.chest}/>
  if ('report' in content) return <Report task={content.report} answer={content.answer}/>
  return <LessonInfo lesson={content.lesson}/>
}

function pageFromUrl() {
  const route = location.hash.slice(1).split('?')[0]
  if (!hasServer && route === 'ranglisten') return 'lernen'
  return pages.find(p => p === route) ?? 'lernen'
}

function tabFromUrl() {
  const tab = new URLSearchParams(location.hash.split('?')[1]).get('tab')
  return handbookTabs.find(id => id === tab) ?? 'checklist'
}

/** Follows the system setting unless the learner picked light or dark. */
function useTheme(theme: 'system' | 'light' | 'dark') {
  // Before the browser paints, so a change never flashes the previous theme.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    const dark = matchMedia('(prefers-color-scheme: dark)')
    const paint = () => {
      const night = theme === 'dark' || theme === 'system' && dark.matches
      document.querySelectorAll('meta[name=theme-color]').forEach(meta => meta.setAttribute('content', night ? '#131f24' : '#ffffff'))
      systemBars(night)
    }
    paint()
    dark.addEventListener('change', paint)
    return () => dark.removeEventListener('change', paint)
  }, [theme])
}

class Boundary extends Component<{ children: ReactNode; fallback: (retry: () => void) => ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback(() => this.setState({ failed: false })) : this.props.children }
}

/**
 * The course to show. Progress may name a course this version doesn't have (synced from
 * a newer version, or restored from another instance): show a close match without
 * changing the saved choice.
 */
function available(id: string) {
  if (courseIds.includes(id)) return id
  const from = (ui: string) => courseIds.find(c => languages(c).from === ui)
  return from(languages(id).from) ?? from(preferredUi()) ?? courseIds[0]
}

export function App() {
  const learner = useLearner()
  const { p } = learner
  const [begin, setBegin] = useState<Begin | null>(null)
  const [fresh, setFresh] = useState(false)
  useTheme(p.settings.theme)
  useEffect(() => onUpdate(() => setFresh(true)), [])
  const lang = p.welcomed ? languages(available(p.course)).from : preferredUi()
  const t = messages[lang]
  // Offered on every screen, also the welcome and error screens.
  const update = fresh && <div className="update" role="status">
    <span>{t.update.text}</span>
    <button className="link" onClick={() => applyUpdate()}>{t.update.reload}</button>
  </div>
  return <>
    <Boundary fallback={retry => <main className="splash">
      <img src={asset('read.webp')} alt=""/><p role="alert">{t.course.failed}</p>
      {/* React.lazy remembers rejected downloads until the page reloads. Keep local help if still offline. */}
      <button className="primary" onClick={() => navigator.onLine && !native ? location.reload() : retry()}>
        <RefreshCw size={20}/>{t.course.retry}
      </button>
      <EmergencyButton lang={lang}/>
    </main>}>
      {!p.welcomed ? <Welcome learner={learner} done={setBegin}/> :
        <Suspense fallback={<main className="splash" aria-busy="true"><img src={asset('mascot.webp')} alt=""/><p>{t.course.loading}</p></main>}>
          <Main learner={learner} begin={begin} started={() => setBegin(null)}/>
        </Suspense>}
    </Boundary>
    {update}
  </>
}

type Active = Session | { conversation: number } | { result: Result; xp: number; gems: number; streak: boolean }
function Main({ learner, begin, started }: { learner: Learner; begin: Begin | null; started: () => void }) {
  const { p, update } = learner
  const wanted = available(p.course)
  const [shown, setShown] = useState(wanted)
  const course = use(loadCourse(shown))
  const t = messages[course.from]
  const [page, setPage] = useState<Page>(pageFromUrl)
  const [tab, setTab] = useState(tabFromUrl)
  const [target, setTarget] = useState<{ unit: number | null }>({ unit: null })
  const [modal, open] = useState<Overlay | null>(null)
  const [activity, setActivity] = useState<Active | null>(null)
  const [message, toast] = useState('')
  const reminded = useRef('')
  useEffect(() => {
    // Another tab or device switched the course: follow it, but never in the middle of an activity.
    if (wanted !== shown && !activity) startTransition(() => setShown(wanted))
  }, [wanted, shown, activity])
  function show(next: Page, index: number | null = null) {
    stopSpeech()
    open(null)
    toast('')
    setActivity(null)
    setTarget({ unit: index })
    setPage(next)
    setTab(tabFromUrl())
    window.scrollTo(0, 0)
  }
  function go(next: Page, section: HandbookTab = 'checklist') {
    if (pageFromUrl() !== next || next === 'ratgeber' && section !== tabFromUrl()) {
      history.pushState(null, '', next === 'ratgeber' ? handbookUrl(section) : `#${next}`)
    }
    show(next)
  }
  function jump(index: number) {
    if (page !== 'lernen') history.pushState(null, '', '#lernen')
    show('lernen', index)
  }
  function start(session: Session | { conversation: number }) {
    if ('exercises' in session && !session.exercises.length) return toast(t.errors.empty)
    stopSpeech()
    setActivity(session)
    open(null)
    toast('')
    window.scrollTo(0, 0)
  }
  function finish(result: Result) {
    stopSpeech()
    const now = Date.now()
    const after = complete(p, result, now)
    update(state => state === p ? after : complete(state, result, now))
    if (p.settings.sound) chime(result.passed === false ? 'wrong' : 'win')
    if (result.passed !== false) markPracticed()
    setActivity({ result, xp: after.xp - p.xp, gems: after.gems - p.gems, streak: after.streak > p.streak })
    window.scrollTo(0, 0)
  }
  function exit() {
    if (activity && 'result' in activity && activity.result.mode === 'placement') go('lernen')
    else show(page)
  }
  function switchCourse(id: string, unit?: string) {
    void loadCourse(id).then(next => {
      update(state => ({ ...state, course: id }))
      setShown(id)
      if (pageFromUrl() !== 'lernen') history.pushState(null, '', '#lernen')
      const index = next.units.findIndex(u => u.id === unit)
      show('lernen', index >= 0 ? index : null)
      toast(messages[next.from].course.switched(next))
      void updatePush(p.settings.reminder, next.from).catch(() => {})
    }, () => toast(t.course.failed))
  }

  useEffect(() => {
    document.documentElement.lang = course.from
    document.title = t.course.title(course)
    setApiLanguage(course.from)
    selectVoice(course.id, locales[course.to], course.kind === 'guide', course.silent)
    if (course.kind !== 'guide') warmCourse(course.id)
  }, [course, t])
  const guide = useGuide(course.from)
  const practised = daily(p).lessons > 0
  useEffect(() => {
    // The store apps schedule their own notifications: the daily reminder and the checklist's deadlines.
    if (!native) return
    const id = setTimeout(() => void schedule(reminders(p, guide, t)).catch(() => {}), 800)
    return () => clearTimeout(id)
    // Only these parts of the progress change what is scheduled.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.settings.reminder, practised, p.newcomer, guide, t])
  const back = useRef<() => boolean>(() => false)
  back.current = () => {
    // Android's back button: close a dialog, leave a lesson (it asks first), or go back to the path.
    const dialog = document.querySelector('dialog[open]')
    if (dialog) {
      // Dialogs close through their own cancel handler, like with the Escape key.
      if (dialog.dispatchEvent(new Event('cancel', { cancelable: true }))) (dialog as HTMLDialogElement).close()
      return true
    }
    const leave = document.querySelector<HTMLButtonElement>(`button[aria-label="${CSS.escape(t.lesson.exit)}"]`)
    if (activity && leave) return leave.click(), true
    if (activity) return exit(), true
    if (page !== 'lernen') return go('lernen'), true
    return false
  }
  useEffect(() => {
    let off = () => {}
    let active = true
    void onBack(() => back.current()).then(remove => { if (active) off = remove; else remove() })
    return () => { active = false; off() }
  }, [])
  useEffect(() => {
    // The daily notification names a checklist deadline that has passed or is due within a week.
    if (!hasServer) return
    const next = pressing(p.newcomer, guide)
    savePrefs(next?.due ? { title: t.reminder.checklist, body: `${t.handbook.by(dayName(next.due, t.locale))}: ${next.task.title}` }
      : { title: t.reminder.title, body: t.reminder.body })
  }, [t, p.newcomer, guide])
  useEffect(() => {
    // The first lesson or the placement test chosen on the welcome screen.
    if (!begin) return
    started()
    const first = course.units[0].lessons[0]
    if (begin === 'lesson') start({ course: course.id, title: first.title, id: first.id, mode: 'path', exercises: lessonTasks(first) })
    else {
      const test = placement(course, courseOf(p, course.id), 2, t)
      if (test) start(test)
    }
  })
  useEffect(() => {
    const pop = () => show(pageFromUrl())
    const failed = () => toast(t.errors.audio)
    window.addEventListener('popstate', pop)
    window.addEventListener('hoi:speech-error', failed)
    return () => {
      window.removeEventListener('popstate', pop)
      window.removeEventListener('hoi:speech-error', failed)
    }
  }, [t])
  useEffect(() => {
    if (!message) return
    const id = window.setTimeout(() => toast(''), 3200)
    return () => window.clearTimeout(id)
  }, [message])
  useEffect(() => {
    if (!p.settings.reminder) return
    const id = window.setInterval(() => {
      if (reminded.current !== dateKey() && !daily(p).lessons && p.settings.reminder === new Date().toTimeString().slice(0, 5)) {
        reminded.current = dateKey()
        toast(t.reminder.toast)
        if (p.settings.sound) chime('right')
      }
    }, 15_000)
    return () => window.clearInterval(id)
  }, [p, t, course])
  const c = courseOf(p, course.id)
  const pending = <p role="status" className="sub">{t.common.wait}</p>
  const screens = {
    lernen: <Path target={target}/>, ranglisten: <Leagues/>,
    ratgeber: <Handbook tab={tab}/>, missionen: <Missions/>, shop: <Shop/>,
    profil: <Profile/>, einstellungen: <Settings key={learner.username}/>,
    ueben: <Practice p={p} state={c} update={update} course={course} t={t} study={(title, exercises, mode = 'practice') =>
      start({ course: course.id, title, exercises, mode, id: 'practice' })} onTalk={() => start({ conversation: Date.now() })}/>,
  }
  return <AppContext.Provider value={{ ...learner, course, t, go, jump, open, start, toast, switchCourse }}>
    <Suspense fallback={<div className="center" role="status">{activity && 'conversation' in activity ? t.talk.loading : t.common.wait}</div>}>
      {!activity ? <Shell page={page}><Suspense fallback={pending}>{screens[page]}</Suspense></Shell> :
        'result' in activity ? <Results {...activity} exit={exit}/> :
          'conversation' in activity ? <Conversation t={t} scenarios={course.talks} lang={course.to}
            sound={p.settings.autoSpeak} bilingual={course.kind !== 'guide'} silent={course.silent} onExit={exit}
            onComplete={(correct, attempts) => finish({
              course: course.id, id: 'talk', correct, attempts, mode: 'talk',
              seconds: Math.round((Date.now() - activity.conversation) / 1000), reviewed: [], missed: [],
            })}/> : <LessonView session={activity} exit={exit} finish={finish}/>}
    </Suspense>
    {modal && <PopUp content={modal}/>}
    {message && <div className="toast" role="status">{message}</div>}
  </AppContext.Provider>
}
