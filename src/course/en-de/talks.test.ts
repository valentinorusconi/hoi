import { describe, expect, it } from 'vitest'
import { answer, begin, score } from '../../conversation/dialogue'
import { talks } from './talks'

const scene = (id: string) => talks.find(talk => talk.id === id)!
const start = (id: string) => begin(scene(id), 'de')

describe('en-de: Swiss conversations', () => {
  it('accepts a Swiss greeting before a Standard German reply', () => {
    expect(answer(start('bakery'), 'Grüezi, zwei Gipfeli, bitte!').step).toBe('gipfeli')
    expect(answer(start('ticket'), 'Grüezi! Einmal Luzern, bitte.').step).toBe('lucerne')
    expect(answer(start('apero'), 'Hoi, ein Mineral, bitte').step).toBe('water')
    expect(answer(start('laundry'), 'Grüezi, ich heisse Sam').step).toBe('name')
  })

  it('accepts ß for ss and missing umlauts in typed replies', () => {
    const zopf = answer(start('bakery'), 'Einen Zopf')
    expect(answer(zopf, 'Einen großen, bitte').step).toBe('big')
    const ticket = answer(start('ticket'), 'Nach Bern')
    expect(answer(ticket, 'Hin und zurueck').step).toBe('return')
    const lake = answer(start('directions'), 'Wie komme ich zum See?')
    expect(answer(lake, 'Ist es weit zu Fuß?').step).toBe('lakeFar')
  })

  it('explains Swiss customs instead of advancing on a reply that does not fit', () => {
    const toast = answer(start('apero'), 'Ein Glas Weisswein, bitte.')
    const wish = answer(toast, 'Guten Appetit!')
    expect(wish.step).toBe('wine')
    expect(wish.mistake?.reason).toContain('Zum Wohl')
    const points = answer(start('checkout'), 'Ja, mit Karte.')
    expect(points.mistake?.reason).toContain('points card')
  })

  it('takes “Merci” as thanks and counts first tries once per turn', () => {
    const result = ['Ist es weit?', 'Ja, ich suche die Altstadt.', 'Nach der Brücke links?', 'Merci vielmal!'].reduce(answer, start('directions'))
    expect(result.step).toMatchObject({ phrase: expect.stringContaining('Gärn gscheh') })
    expect(score(result)).toEqual({ correct: 2, total: 3 })
  })
})
