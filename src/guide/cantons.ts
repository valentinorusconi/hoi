import { cantons as first } from './cantons-a'
import { cantons as second } from './cantons-b'
import type { Canton } from './types'

/** The 26 cantons in the order of the Federal Constitution. */
export const order = ['ZH', 'BE', 'LU', 'UR', 'SZ', 'OW', 'NW', 'GL', 'ZG', 'FR', 'SO', 'BS', 'BL', 'SH', 'AR', 'AI', 'SG',
  'GR', 'AG', 'TG', 'TI', 'VD', 'VS', 'NE', 'GE', 'JU']

export const cantons: Canton[] = [...first, ...second].sort((a, b) => order.indexOf(a.code) - order.indexOf(b.code))
