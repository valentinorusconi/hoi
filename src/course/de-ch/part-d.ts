import type { Scenario, Unit } from '../types'
import { returnTalk } from './return-talk'
import { safety } from './safety'
import { school } from './school'
import { schoolTalk } from './school-talk'
import { shopping } from './shopping'

// Units 10–12 of “Leben in der Schweiz”: children and school, shopping and safety, with their conversations.
export const units: Unit[] = [school, shopping, safety]
export const talks: Scenario[] = [schoolTalk, returnTalk]
