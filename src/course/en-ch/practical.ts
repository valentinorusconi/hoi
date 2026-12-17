import type { Scenario, Unit } from '../types'
import { safety } from './safety'
import { school } from './school'
import { talk as schoolOffice } from './school-talks'
import { shopping } from './shopping'
import { returnTalk } from './shopping-talks'
import { work } from './work'

// Units 9–12: shopping and contracts, work, school and safety.
export const units: Unit[] = [shopping, work, school, safety]
export const talks: Scenario[] = [returnTalk, schoolOffice]
