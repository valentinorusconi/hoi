import { useState } from 'react'
import { Flag } from 'lucide-react'
import { contact, repository } from './config'
import { native } from './native'
import { errorText } from './i18n'
import { cleanReport, reasons, sendReport, type Reason } from './outbox'
import { answer, type Task } from './study'
import { Dialog, useApp } from './ui'

export function Report({ task, answer: given }: { task: Task; answer: string }) {
  const { open, toast, course, t } = useApp()
  const [reason, setReason] = useState<Reason>(given ? 'accept' : 'translation')
  const [comment, setComment] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const prompt = task.kind === 'gap' ? task.prompt ?? '' : ['bank', 'type', 'image'].includes(task.kind) ? task.meaning : task.phrase
  const entry = cleanReport({
    course: course.id, exercise: task.key, reason, prompt, expected: answer(task), answer: given, comment,
  })
  const title = `[${course.id}] ${task.key}: ${t.report.reasons[reason]}`
  const body = `Course: ${entry.course}\nExercise: ${entry.exercise}\nPrompt: ${entry.prompt}\nExpected: ${entry.expected}\nAnswer: ${entry.answer}\n\n${entry.comment}`
  const issue = repository && `${repository}/issues/new?${new URLSearchParams({ title, body })}`
  // The store apps have no server to collect reports: they go by email, or else to GitHub.
  const email = contact && `mailto:${contact}?subject=${encodeURIComponent(`Hoi ${title}`)}&body=${encodeURIComponent(body)}`
  if (native && !email && !issue) return null
  return <Dialog title={t.report.title} close={() => open(null)}>
    <form className="group" onSubmit={async e => {
      e.preventDefault()
      if (native) {
        window.open(email || issue, '_blank')
        open(null)
        return
      }
      setBusy(true)
      setError('')
      try {
        toast(await sendReport(entry) ? t.report.thanks : t.report.queued)
        open(null)
      } catch (error) {
        // The server refused this report; sending it again wouldn't help.
        setError(errorText(t, error))
        setBusy(false)
      }
    }}>
      <fieldset className="group report-reasons">
        <legend>{t.report.question}</legend>
        {/* Guide courses have no audio, and their explanations are facts that may change. */}
        {reasons.filter(id => course.kind !== 'guide' || id !== 'audio').map(id => <label key={id} className="answer-option">
          <input type="radio" name="reason" value={id} checked={reason === id} onChange={() => setReason(id)}/>
          {course.kind === 'guide' && id === 'translation' ? t.report.outdated : t.report.reasons[id]}
        </label>)}
      </fieldset>
      <label className="field">{t.report.comment}
        <textarea className="writing" rows={3} maxLength={1000} value={comment} onChange={e => setComment(e.target.value)}/>
      </label>
      {error && <p role="alert" className="alert">{error}</p>}
      <button className="primary" disabled={busy}><Flag size={18}/>{native ? email ? t.report.email : t.report.onGithub : t.common.send}</button>
      {issue && (!native || email) && <a className="link center" href={issue} target="_blank" rel="noopener">{t.report.github}</a>}
    </form>
  </Dialog>
}
