import { describe, expect, it } from 'vitest'
import { course } from '../course/en-ch'
import type { Source } from '../course/types'
import { cantons, order } from './cantons'
import { emergencies, tasks } from './checklist'

const kinds = ['portal', 'welcome', 'migration', 'roads', 'tax', 'premiums', 'schools']
function checkSource(source: Source | undefined, context: string) {
  expect(source, context).toBeDefined()
  expect(source!.label.trim(), context).not.toBe('')
  expect(source!.label.length, context).toBeLessThanOrEqual(40)
  expect(source!.url, context).toMatch(/^https:\/\/[^\s]+$/)
}

describe('the arrival checklist', () => {
  it('has stable, unique tasks with a valid deadline, situation and source', () => {
    expect(tasks.length).toBeGreaterThanOrEqual(15)
    expect(new Set(tasks.map(task => task.id)).size).toBe(tasks.length)
    const units = course.units.map(unit => unit.id)
    for (const task of tasks) {
      expect(task.id).toMatch(/^[a-z0-9-]+$/)
      expect(task.title.trim(), task.id).not.toBe('')
      expect(task.text.trim(), task.id).not.toBe('')
      checkSource(task.source, task.id)
      const { due } = task
      if (typeof due === 'string') expect(['before', 'soon', 'ongoing']).toContain(due)
      else if ('days' in due) expect(due.days > 0 && due.days <= 400 && Number.isInteger(due.days), task.id).toBe(true)
      else expect(due.months > 0 && due.months <= 24 && Number.isInteger(due.months), task.id).toBe(true)
      if (task.office) expect(kinds).toContain(task.office)
      if (task.learn) expect(units, task.id).toContain(task.learn)
      for (const key of Object.keys(task.when ?? {})) expect(['origin', 'work', 'car', 'children', 'dog']).toContain(key)
    }
  })

  it('lists the emergency numbers once each', () => {
    expect(emergencies.length).toBeGreaterThanOrEqual(6)
    expect(new Set(emergencies.map(e => e.number)).size).toBe(emergencies.length)
    for (const e of emergencies) {
      expect(e.number).toMatch(/^\d{3,4}$/)
      expect(e.label.trim()).not.toBe('')
      checkSource(e.source, e.number)
    }
  })
})

describe('the cantons', () => {
  it('are all 26, with official pages', () => {
    expect(cantons.map(canton => canton.code)).toEqual(order)
    for (const canton of cantons) {
      expect(canton.name.trim()).not.toBe('')
      expect(canton.local.trim()).not.toBe('')
      expect(canton.capital.trim()).not.toBe('')
      expect(canton.languages.length).toBeGreaterThan(0)
      for (const language of canton.languages) expect(['de', 'fr', 'it', 'rm']).toContain(language)
      for (const kind of ['portal', 'migration', 'roads', 'tax'] as const) expect(canton.offices[kind], `${canton.code} ${kind}`).toBeDefined()
      for (const [kind, source] of Object.entries(canton.offices)) {
        expect(kinds).toContain(kind)
        checkSource(source, `${canton.code} ${kind}`)
      }
      if (canton.register) {
        // Newcomers from abroad register within 14 days under federal rules; only a shorter cantonal deadline applies.
        expect(canton.register.days > 0 && canton.register.days < 14 && Number.isInteger(canton.register.days), canton.code).toBe(true)
        checkSource(canton.register.source, `${canton.code} register`)
      }
      expect((canton.notes ?? []).length, canton.code).toBeLessThanOrEqual(3)
      for (const note of [...canton.notes ?? [], ...canton.residents ? [canton.residents] : []]) {
        expect(note.text.trim(), canton.code).not.toBe('')
        expect(note.text.length, canton.code).toBeLessThanOrEqual(300)
        checkSource(note.source, `${canton.code} note`)
      }
    }
  })
})
