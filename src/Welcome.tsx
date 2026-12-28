import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Bell, Globe2, Search } from 'lucide-react'
import type { Learner } from './account'
import { setApiLanguage } from './account/api'
import { AuthForm } from './Community'
import { asset } from './config'
import { courseIds, courseMeta, languages, loadCourse } from './course'
import { Art } from './Art'
import { EmergencyButton } from './Emergency'
import { guideCourseFor } from './guide'
import { messages } from './i18n'
import { preferredUi, uiLanguages } from './lang'
import { CourseChoice } from './Path'
import { enablePush, preparePush, pushSupport } from './push'
import { handbookUrl } from './ui'
import './welcome.css'
import { hasServer, native, onBack } from './native'

/** What to do once the welcome screen is complete. */
export type Begin = 'lesson' | 'placement'
const goals = [15, 30, 50, 100]

export function Welcome({ learner, done }: { learner: Learner; done: (begin: Begin) => void }) {
  const { p, update } = learner
  const [course, setCourse] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState(p.settings.goal)
  const [level, setLevel] = useState<Begin>('lesson')
  const [time, setTime] = useState(p.settings.reminder || '19:00')
  const [remind, setRemind] = useState(true)
  const [account, setAccount] = useState(false)
  // Speak the browser's language only if there are courses in it.
  const offered = uiLanguages.filter(from => courseIds.some(id => languages(id).from === from))
  const requested = new URLSearchParams(location.search).get('lang')
  const browser = offered.find(from => from === requested) ?? preferredUi()
  const [preferred, setPreferred] = useState(offered.includes(browser) ? browser : offered.includes('en') ? 'en' : offered[0] ?? 'en')
  const lang = step && course ? languages(course).from : preferred
  const t = messages[lang]
  const order = [preferred, ...offered.filter(l => l !== preferred)]
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  // Reminders after 23:00 couldn't be delivered on the same day.
  const late = remind && time > '22:59'
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = 'Hoi'
    setApiLanguage(lang)
  }, [lang])
  useEffect(() => {
    // The pressed button is gone: move focus to the new step's question.
    if (moved.current) heading.current?.focus()
    moved.current = true
    if (step === 3) preparePush()
  }, [step, account])
  useEffect(() => {
    if (!account && !step) return
    const listener = onBack(() => {
      if (account) setAccount(false)
      else setStep(step - 1)
      return true
    })
    return () => { void listener.then(remove => remove()) }
  }, [step, account])
  function handbook(tab: 'checklist' | 'topics') {
    history.replaceState(null, '', handbookUrl(tab))
    window.scrollTo(0, 0)
    update(state => ({ ...state, course: guideCourseFor(lang), welcomed: true }))
  }
  function finish() {
    if (!course || late) return
    update(state => ({
      ...state, course, welcomed: true, settings: { ...state.settings, goal, reminder: remind ? time : '' },
    }))
    if (remind && time && pushSupport() === 'yes') void enablePush(time, lang).catch(() => {})
    done(level)
  }
  const meta = course ? courseMeta(course) : undefined
  if (!step && !account) return <main className="arrival">
    <header className="spread">
      <div className="wordmark"><img src={asset('logo.webp')} alt=""/>hoi</div>
      <div className="welcome-tools">
        {offered.filter(from => from !== lang).map(from =>
          <button key={from} lang={from} onClick={() => setPreferred(from)}>
            <Globe2 size={18} aria-hidden/>{messages[from].names[from]}
          </button>)}
        {hasServer && <button className="sign-in" onClick={() => setAccount(true)}>{t.auth.login}</button>}
      </div>
    </header>
    <div className="arrival-grid">
      <div className="greeting">
        <div>
          <h1 ref={heading} tabIndex={-1}>{t.welcome.title}</h1>
          <p>{t.welcome.intro}</p>
        </div>
        <div className="swiss-scene" aria-hidden>
          <img src={asset('ch-viaduct.webp')} alt=""/>
          <img src={asset('mascot.webp')} alt=""/>
        </div>
      </div>
      <div className="welcome-actions">
        <button className="create-plan" aria-label={t.welcome.checklist} aria-describedby="plan-intro"
          onClick={() => handbook('checklist')}>
          <Art name="clipboard" size={48}/>
          <span><b>{t.welcome.checklist}</b><small id="plan-intro">{t.welcome.deadlines}</small></span>
          <ArrowRight size={24} strokeWidth={2.6} aria-hidden/>
        </button>
        <div className="quick-links">
          <button onClick={() => handbook('topics')}><Search size={18} aria-hidden/>{t.handbook.search}</button>
          <EmergencyButton lang={lang}/>
        </div>
        <h2>{t.welcome.pick}</h2>
        {order.map(from => <section key={from} lang={from}>
          <h3>{messages[from].welcome.speak}</h3>
          <div className="course-list">{courseIds.filter(id => languages(id).from === from).map(id =>
            <CourseChoice key={id} id={id} current={course === id} choose={() => {
              setCourse(id)
              void loadCourse(id).catch(() => {})
              setStep(1)
            }}/>)}</div>
        </section>)}
      </div>
    </div>
  </main>
  return <main className="welcome">
    <div className="welcome-card">
      <header className="spread">
        {step > 0 ? <button className="icon-btn" aria-label={t.common.back} onClick={() => setStep(step - 1)}><ArrowLeft/></button> : <span/>}
        {step > 0 && <span className="sub">{t.welcome.step(step, 3)}</span>}
        <span/>
      </header>
      <img className="welcome-mascot" src={asset(step === 3 ? 'mascot-happy.webp' : step === 2 ? 'mascot-think.webp' : 'mascot.webp')} alt=""/>
      {step === 0 && account && <>
        <h1 ref={heading} tabIndex={-1}>{t.auth.login}</h1>
        <AuthForm t={t} learner={learner} initial="login" done={() => setAccount(false)}/>
        <button className="link" onClick={() => setAccount(false)}>{t.common.back}</button>
      </>}
      {step === 1 && <>
        <h1 ref={heading} tabIndex={-1}>{t.welcome.goal}</h1>
        <div className="group">{goals.map((n, i) =>
          <button key={n} className="answer-option spread" aria-pressed={goal === n} onClick={() => setGoal(n)}>
            <span>{t.goal.levels[i]}<small className="sub"> · {t.welcome.goalMinutes[i]}</small></span><b>{n} XP</b>
          </button>)}</div>
        <button className="primary" onClick={() => setStep(2)}>{t.common.next}</button>
      </>}
      {step === 2 && <>
        <h1 ref={heading} tabIndex={-1}>{meta && t.welcome.level(meta)}</h1>
        <div className="group">
          <button className="answer-option level" aria-pressed={level === 'lesson'} onClick={() => setLevel('lesson')}>
            <b>{t.welcome.beginner}</b><small className="sub">{t.welcome.beginnerText}</small>
          </button>
          <button className="answer-option level" aria-pressed={level === 'placement'} onClick={() => setLevel('placement')}>
            <b>{t.welcome.some}</b><small className="sub">{t.welcome.someText}</small>
          </button>
        </div>
        <button className="primary" onClick={() => setStep(3)}>{t.common.next}</button>
      </>}
      {step === 3 && <>
        <h1 ref={heading} tabIndex={-1}>{t.welcome.remind}</h1>
        <p>{native || hasServer ? t.welcome.remindText : t.settings.pushOpen}</p>
        <label className="spread">{t.welcome.remindOn}
          <input type="checkbox" role="switch" checked={remind} onChange={e => setRemind(e.target.checked)}/>
        </label>
        {remind && <label className="field"><span className="row"><Bell size={19}/>{t.welcome.time}</span>
          <input type="time" value={time} max="22:59" required aria-invalid={late} aria-describedby={late ? 'late' : undefined}
            onChange={e => setTime(e.target.value)}/>
        </label>}
        {late && <p id="late" className="alert" role="alert">{t.welcome.late}</p>}
        <button className="primary" disabled={remind && (!time || late)} onClick={finish}>{t.welcome.start}</button>
      </>}
    </div>
  </main>
}
