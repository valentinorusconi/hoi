import type { Scenario, Unit } from '../types'
import { talks as everydayTalks } from './everyday-talks'
import { leisure } from './leisure'
import { money } from './money'
import { society } from './society'
import { transport } from './transport'

// Units 5–8 of the guide and their conversations; units 1–4 are in settling.ts.
export const units: Unit[] = [money, transport, society, leisure]
export const talks: Scenario[] = everydayTalks
