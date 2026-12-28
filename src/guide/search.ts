import { verdicts } from '../course/author'
import type { Course, Exercise } from '../course/types'
import type { Messages } from '../i18n'
import type { Guide } from '.'
import type { Canton, Note, OfficeKind } from './types'

export const kinds: OfficeKind[] = ['portal', 'welcome', 'migration', 'roads', 'tax', 'premiums', 'schools']
export interface Fact { question: string; answer: string; context?: string; gap?: boolean }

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

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replaceAll('ß', 'ss').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function index<T>(value: T, ...fields: (string | undefined)[]) {
  const original = fields.join(' ').toLowerCase()
  // Accept Zürich, Zurich and Zuerich without treating every "ue" as "u".
  const alternate = original.replace(/[äöü]/g, letter => plain(letter) + 'e')
  const text = plain(original === alternate ? original : `${original} ${alternate}`)
  return { value, text: ` ${text} ` }
}

/** Use the same default and local overrides as the dated checklist, even before setup. */
export function registrationNote(guide: Guide, canton: Canton, h: Messages['handbook']): Note | undefined {
  const task = guide.tasks.find(task => task.registration)
  if (!task || typeof task.due !== 'object' || !('days' in task.due)) return
  const { days, source } = canton.register ?? { days: task.due.days, source: task.source }
  return { text: h.canton.register(days), source }
}

/** Prepare the local index once per language, not on each keystroke. */
export function handbookSearch(guide: Guide, course: Course, h: Messages['handbook']) {
  const numbers = guide.emergencies.map(e => index(e, e.number, e.label, e.text))
  const codes = new Map(guide.cantons.map(c => [c.code.toLowerCase(), plain(c.name)]))
  const rules = guide.cantons.flatMap(canton => {
    const { code, name, local, capital } = canton
    const location = index(null, code, name, local, capital).text
    const rule = (note: Note, isRegistration = false) => {
      const title = isRegistration ? `${name}: ${h.registration}` : name
      const residents = isRegistration ? canton.residents : undefined
      const entry = index({ code, title, ...note, residents }, location, title, note.text, note.source.label,
        residents?.text, residents?.source.label, isRegistration ? h.registrationTerms : undefined)
      // Don't show the same federal rule twenty times on a broad search.
      const shared = isRegistration && !canton.register && !residents
      return { ...entry, scope: shared ? location : undefined }
    }
    const deadline = registrationNote(guide, canton, h)
    const entries = deadline ? [rule(deadline, true)] : []
    for (const note of canton.notes ?? []) entries.push(rule(note))
    return entries
  })
  const offices = guide.cantons.flatMap(canton => kinds.flatMap(kind => {
    const source = canton.offices[kind]
    if (!source) return []
    const title = `${canton.name}: ${h.canton.offices[kind]}`
    return [index({ code: canton.code, kind, title, source }, title, source.label, canton.code, canton.local, canton.capital)]
  }))
  const topics = course.units.map(unit => ({
    unit,
    tips: unit.tips.map(tip => index(tip, tip.title, tip.text, tip.source?.label)),
    words: unit.words.map(word => index(word, word.phrase, word.meaning)),
    facts: unit.lessons.flatMap(lesson => lesson.exercises).flatMap(e => {
      const f = fact(e, h.true, h.false)
      return f ? [index({ ...f, tip: e.tip, source: e.source }, f.context, f.question, f.answer, e.tip, e.source?.label)] : []
    }),
  }))
  return (query: string, preferred?: string | null) => {
    const q = plain(query)
    // Codes also occur as words ("can be shortened"). Allow the whole word
    // or the canton name, but don't let "GE tax" match "change" and "tax".
    const words = q.split(' ')
    const code = words.find(word => codes.has(word))
    const terms = words.map(word => {
      const name = codes.get(word)
      return name ? (text: string) => text.includes(name) || text.includes(` ${word} `)
        : (text: string) => text.includes(word)
    })
    function matching<T>(entries: { text: string; value: T }[]) {
      return entries.filter(entry => !q || terms.every(matches => matches(entry.text))).map(entry => entry.value)
    }
    function localMatches<T extends { code: string; title: string }>(entries: { text: string; value: T }[]) {
      if (q.length < 2) return []
      return matching(entries).filter(entry => !code || entry.code.toLowerCase() === code).sort((a, b) =>
        Number(b.code === preferred) - Number(a.code === preferred) || a.title.localeCompare(b.title))
    }
    // A number can also occur in another service's advice. Put callers through to the number they typed.
    const exact = guide.emergencies.find(e => e.number === q)
    const calls = exact ? [exact] : matching(numbers)
    const places = localMatches(offices)
    const notes = localMatches(rules.filter(({ scope, value }) =>
      !scope || value.code === preferred || words.some(word => scope.includes(` ${word} `))))
    const units = topics.map(({ unit, tips, words, facts }) => ({
      unit, tips: matching(tips), words: matching(words), facts: matching(facts),
    })).filter(entry => !q || entry.tips.length || entry.words.length || entry.facts.length)
    const count = units.reduce((n, entry) => n + entry.tips.length + entry.words.length + entry.facts.length,
      calls.length + places.length + notes.length)
    return { q, calls, places, notes, units, count }
  }
}
