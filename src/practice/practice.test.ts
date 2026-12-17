import { describe, expect, it } from 'vitest'
import { course } from '../course/en-de'
import { complete, courseOf, fresh, inCourse, rememberMiss, type Progress } from '../progress'
import { advance, initialRound } from '../study'
import { deck, learnedWords, plan, recall, searchWords, wordRound } from './practice'

// The examples come from the course itself, so corrections to its content don't break these checks.
const now = new Date(2026, 5, 17, 13).getTime()
const first = course.units[0].lessons[0]
const d = deck(course)
const { words, stories } = d
const state = (p: Progress) => courseOf(p, course.id)
const spaced = (text: string) => ` ${text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `
const firstLines = first.exercises.flatMap(e => e.pairs ?? [e]).map(line => spaced(line.phrase))
/** A vocabulary entry of the first lesson, and one that only comes up later in the course. */
const early = words.find(w => firstLines.some(line => line.includes(spaced(w.phrase))))!
const later = words.find(w => w.unit === course.units[1].id && !firstLines.some(line => line.includes(spaced(w.phrase))))!
/** An entry with an umlaut, to type without it. */
const umlaut = words.find(w => /[äöü]/.test(w.phrase))!
const plain = (text: string) => text.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')

describe('practice sessions', () => {
  it('gives a beginner a free round and keeps each skill drill on task', () => {
    const p = { ...fresh(now), hearts: 0 }
    const { mix, listen, speak, match, mistakes } = plan(d, state(p), now)
    expect(mistakes).toEqual([])
    expect(mix[0]).toMatchObject({ ...first.exercises[0], key: `${first.id}:0` })
    expect(listen.every(e => e.kind === 'listen')).toBe(true)
    expect(speak.every(e => e.kind === 'speak')).toBe(true)
    expect(match.every(e => e.kind === 'match' && e.pairs?.length === 4)).toBe(true)
    for (const tasks of [mix, listen, speak, match]) {
      expect(tasks.length).toBeGreaterThanOrEqual(5)
      expect(tasks.length).toBeLessThanOrEqual(8)
      expect(new Set(tasks.map(e => e.key)).size).toBe(tasks.length)
    }
  })

  it('reviews overdue items oldest first, including today, ignoring obsolete keys', () => {
    const keys = first.exercises.map((_, i) => `${first.id}:${i}`)
    const s = {
      done: [], mistakes: ['removed', keys[4], keys[4]],
      review: {
        [keys[0]]: { level: 3, due: now + 1000 }, [keys[3]]: { level: 2, due: now },
        [keys[4]]: { level: 0, due: now - 1000 }, removed: { level: 0, due: 0 },
      },
    }
    const { due, mix, mistakes, retry } = plan(d, s, now)
    expect(due.map(e => e.key)).toEqual([keys[4], keys[3]])
    expect(mix.slice(0, 2)).toEqual(due)
    expect(mistakes.map(e => e.key)).toEqual([keys[4]])
    expect(retry[0]).toEqual(mistakes[0])
    expect(new Set(retry.map(e => e.key)).size).toBeGreaterThanOrEqual(5)
  })

  it('replays a single intact story in authored order, with its original review keys', () => {
    const lesson = course.units[1].lessons.find(l => l.icon === 'book')!
    const story = stories.find(s => s.id === lesson.id)!
    expect(story.exercises).toEqual(lesson.exercises.map((e, i) => ({ ...e, key: `${lesson.id}:${i}` })))
  })

  it('keeps short error reviews on topic even when a lesson was interrupted', () => {
    const lesson = course.units[2].lessons[0]
    const { retry } = plan(d, { done: [], review: {}, mistakes: [`${lesson.id}:2`] }, now)
    expect(retry[0].key).toBe(`${lesson.id}:2`)
    expect(retry.every(e => e.key.startsWith(`${lesson.id}:`))).toBe(true)
  })
})

describe('vocabulary', () => {
  it('only counts encountered entries, including pairs, even without completing a whole unit', () => {
    expect(learnedWords(d, { done: [], review: {}, mistakes: [] }).size).toBe(0)
    const learned = learnedWords(d, { done: [first.id], review: {}, mistakes: [] })
    expect(learned.has(early.phrase)).toBe(true)
    expect(learned.has(later.phrase)).toBe(false)
    const lesson = course.units[1].lessons.find(l => l.exercises.some(e => e.kind === 'match'))!
    const index = lesson.exercises.findIndex(e => e.kind === 'match')
    const paired = lesson.exercises[index].pairs!.map(pair => pair.phrase).find(phrase => words.some(w => w.phrase === phrase))!
    const review = { [`${lesson.id}:${index}`]: { level: 1, due: now } }
    expect(learnedWords(d, { done: [first.id], review, mistakes: [] }).has(paired)).toBe(true)
  })

  it('finds entries in either language with case, accents and apostrophes ignored', () => {
    expect(searchWords(words, `  ${plain(umlaut.phrase).toUpperCase()} `)).toContainEqual(expect.objectContaining({ phrase: umlaut.phrase }))
    expect(searchWords(words, later.meaning)).toContainEqual(expect.objectContaining({ phrase: later.phrase }))
    expect(searchWords(words, 'xyzxyz')).toHaveLength(0)
  })

  it('turns a small selection into a solvable round, and resolves missed words in later sessions', () => {
    const tasks = wordRound(d, [later])
    expect(tasks).toHaveLength(5)
    expect(tasks[0].key).toBe(`word:${later.phrase}`)
    expect(new Set(tasks.map(e => e.key)).size).toBe(tasks.length)
    const p = complete(fresh(now), {
      course: course.id, id: 'vocabulary', mode: 'practice', correct: 5, attempts: 6, seconds: 40,
      missed: [tasks[0].key], reviewed: tasks.map(e => e.key),
    }, now)
    const next = plan(d, state(p), now)
    expect(next.retry[0]).toEqual(tasks[0])
    expect(next.due).toEqual([tasks[0]])
    expect(learnedWords(d, state(p)).has(tasks[1].phrase)).toBe(true)
    expect(learnedWords(d, state(p)).has(later.phrase)).toBe(false)
  })

  it('gives every entry a persistent, unique key and distinct answer options', () => {
    expect(new Set(words.map(word => word.key)).size).toBe(words.length)
    for (const word of words) {
      expect(word.key.length).toBeLessThanOrEqual(128)
      expect(word.kind).toBe('choice')
      const options = [word.meaning, ...word.distractors!]
      expect(new Set(options).size).toBe(options.length)
      expect(options.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('checks recall in the language learned and revisits a missed card', () => {
    const other = words.find(w => w !== umlaut)!
    const round = initialRound([umlaut, other])
    expect(recall(d, umlaut, '  ')).toBeNull()
    expect(recall(d, umlaut, plain(umlaut.phrase))).toBe('accent')
    const result = recall(d, umlaut, umlaut.meaning)
    expect(result).toBe('wrong')
    const retry = advance(round, result !== 'wrong', true)
    expect(retry.queue).toEqual([other, umlaut])
    const last = advance(retry, true, true)
    expect(recall(d, last.queue[0], `${umlaut.phrase.toUpperCase()}!`)).toBe('right')
    const done = advance(last, true, true)
    expect(done.queue).toHaveLength(0)
    expect(done.missed).toEqual([umlaut.key])
  })

  it('also carries a difficult flashcard into the next graded practice without granting XP', () => {
    const p = rememberMiss(rememberMiss(fresh(now), course.id, later.key), course.id, later.key)
    expect(state(p).mistakes).toEqual([later.key])
    expect(p.xp).toBe(0)
    const { retry } = plan(d, state(p), now)
    expect(retry[0]).toEqual(later)
    expect(retry.every(e => words.some(w => w.key === e.key && w.unit === later.unit))).toBe(true)
    const resolved = complete(p, {
      course: course.id, id: 'practice', mode: 'practice', correct: 5, attempts: 5, missed: [],
      reviewed: retry.map(e => e.key), seconds: 30,
    }, now)
    expect(state(resolved).mistakes).toEqual([])
    expect(inCourse(resolved, 'en-ch', c => c)).toBe(resolved)
  })
})
