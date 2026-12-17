import { describe, expect, it } from 'vitest'
import type { Source } from '../../course/types'
import { cantons, order } from '../cantons'
import { emergencies, tasks } from '../checklist'
import { cantons as cantonsDe } from './cantons'
import { emergencies as emergenciesDe, tasks as tasksDe } from './checklist'

function checkSource(source: Source | undefined, context: string) {
  expect(source, context).toBeDefined()
  expect(source!.label.trim(), context).not.toBe('')
  expect(source!.label.length, context).toBeLessThanOrEqual(40)
  expect(source!.url, context).toMatch(/^https:\/\/[^\s]+$/)
}
describe('the German guide data', () => {
  it('translates every task, emergency number and canton, and nothing else', () => {
    expect(Object.keys(tasksDe).sort()).toEqual(tasks.map(task => task.id).sort())
    expect(Object.keys(emergenciesDe).sort()).toEqual(emergencies.map(e => e.number).sort())
    expect(Object.keys(cantonsDe).sort()).toEqual([...order].sort())
    const german = (text: string, context: string) => {
      expect(text.trim(), context).not.toBe('')
      expect(text, `${context}: Swiss spelling has no ß`).not.toMatch(/ß/)
    }
    for (const [id, task] of Object.entries(tasksDe)) {
      german(task.title, id)
      german(task.text, id)
      checkSource(task.source, id)
    }
    for (const [number, e] of Object.entries(emergenciesDe)) {
      german(e.label, number)
      german(e.text, number)
      checkSource(e.source, number)
    }
    for (const canton of cantons) {
      const text = cantonsDe[canton.code]
      german(text.name, canton.code)
      german(text.capital, canton.code)
      expect(Object.keys(text.offices).sort(), canton.code).toEqual(Object.keys(canton.offices).sort())
      for (const [kind, source] of Object.entries(text.offices)) checkSource(source, `${canton.code} ${kind}`)
      expect(!!text.register, `${canton.code} register`).toBe(!!canton.register)
      if (text.register) checkSource(text.register, `${canton.code} register`)
      expect(!!text.residents, `${canton.code} residents`).toBe(!!canton.residents)
      expect(text.notes?.length ?? 0, `${canton.code} notes`).toBe(canton.notes?.length ?? 0)
      for (const note of [...text.notes ?? [], ...text.residents ? [text.residents] : []]) {
        german(note.text, canton.code)
        expect(note.text.length, canton.code).toBeLessThanOrEqual(300)
        checkSource(note.source, `${canton.code} note`)
      }
    }
  })
})
