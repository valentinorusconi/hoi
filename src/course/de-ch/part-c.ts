import type { Scenario, Unit } from '../types'
import { apero } from './apero-talk'
import { leisure } from './leisure'
import { society } from './society'
import { work } from './work'

// Units society, leisure and work, adapted from en-ch, and the Apéro conversation.
export const units: Unit[] = [society, leisure, work]
export const talks: Scenario[] = [apero]
