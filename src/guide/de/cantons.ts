import type { Translation } from '../types'
import { cantons as first } from './cantons-a'
import { cantons as second } from './cantons-b'

/** German texts for the 26 cantons, translated in two halves like the English data. */
export const cantons: Translation['cantons'] = { ...first, ...second }
