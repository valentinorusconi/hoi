import type { Scenario, Unit } from '../types'
import { health } from './health'
import { money } from './money'
import { doctor, post, ticket } from './part-b-talks'
import { transport } from './transport'

// Units 4–6 of “Leben in der Schweiz”: health, money and getting around, with their conversations.
export const units: Unit[] = [health, money, transport]
export const talks: Scenario[] = [doctor, ticket, post]
