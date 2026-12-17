import type { Source } from '../course/types'

// Practical data for newcomers: the arrival checklist, the cantons and emergency numbers.
// Everything here is in English for now and names an official source.

/** The learner's situation; a task can be limited to some situations. */
export interface Situation {
  /** EU/EFTA citizen (free movement), or from another country. */
  origin: 'eu' | 'other'
  /** Employed, self-employed, or not working (student, family, retired). */
  work: 'employed' | 'self' | 'none'
  /** Drives a car in Switzerland. */
  car: boolean
  /** Lives with children of school age or younger. */
  children: boolean
  /** Has a dog. */
  dog: boolean
}

/**
 * When a task is due, counted from the day of arrival (the move into the new home).
 * `before`: before arriving; `soon`: as soon as possible, without a legal deadline;
 * `ongoing`: when it applies, e.g. every year.
 */
export type Due = { days: number } | { months: number } | 'before' | 'soon' | 'ongoing'

/** Kinds of cantonal pages the app links for the learner's canton. */
export type OfficeKind = 'portal' | 'welcome' | 'migration' | 'roads' | 'tax' | 'premiums' | 'schools'

export interface Task {
  /** Stable key, saved in progress: never rename it after release. */
  id: string
  /** Short and imperative, e.g. "Register with your commune". */
  title: string
  /** Two to four sentences: what to do, where, what to bring; how it varies by canton. */
  text: string
  due: Due
  /** Only for these situations; every listed condition must match. Omit for everyone. */
  when?: Partial<Situation>
  /** The cantonal office that handles it, linked for the learner's canton. */
  office?: OfficeKind
  /** A unit of the guide course that explains the topic, e.g. `arrival`. */
  learn?: string
  /** Registering with the commune: a canton's own deadline (`Canton.register`) replaces `due`. */
  registration?: true
  source: Source
}

export interface Canton {
  /** Official two-letter abbreviation, e.g. `ZH`. */
  code: string
  /** English name, e.g. "Zurich". */
  name: string
  /** Official name(s) in the canton's language(s), e.g. "Zürich" or "Fribourg / Freiburg". */
  local: string
  /** Official languages of the canton. */
  languages: ('de' | 'fr' | 'it' | 'rm')[]
  capital: string
  /** Official pages of the canton; leave out a kind without a fitting page. */
  offices: Partial<Record<OfficeKind, Source>>
  /**
   * Days to register with the commune after moving in, if the canton's own rule sets a deadline
   * shorter than the federal 14 days; the source is the cantonal law or the canton's page.
   */
  register?: { days: number; source: Source }
  /**
   * Where newcomers register, if it isn't the residents' office of their commune (for example
   * a cantonal office for some or all communes): one or two sentences.
   */
  residents?: Note
  /** Up to three differences from other cantons that matter to newcomers, each one or two sentences. */
  notes?: Note[]
}

export interface Note {
  text: string
  source: Source
}

export interface Emergency {
  number: string
  /** e.g. "Police". */
  label: string
  /** When to call, in one short sentence. */
  text: string
  source: Source
}

/**
 * The guide data in another language, keyed like the English data. Deadlines, situations and
 * links stay shared; texts, labels and sources are translated, with a page in that language
 * where one exists.
 */
export interface Translation {
  tasks: Record<string, { title: string; text: string; source: Source }>
  /** By emergency number. */
  emergencies: Record<string, { label: string; text: string; source: Source }>
  /** By canton code. */
  cantons: Record<string, {
    name: string
    capital: string
    /** The same kinds of office as in English. */
    offices: Partial<Record<OfficeKind, Source>>
    /** Only where the English data has `register`. */
    register?: Source
    /** Only where the English data has `residents`. */
    residents?: Note
    /** As many notes as in English, in the same order. */
    notes?: Note[]
  }>
}
