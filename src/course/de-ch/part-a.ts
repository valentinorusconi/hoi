import type { Scenario, Unit } from '../types'
import { arrival } from './arrival'
import { home } from './home'
import { neighbour, office } from './settling-talks'
import { welcome } from './welcome'

// Units 1–3 of the German guide and their conversations: first steps after arriving in Switzerland.
export const units: Unit[] = [welcome, arrival, home]
export const talks: Scenario[] = [office, neighbour]
