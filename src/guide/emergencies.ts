import { emergencies as de } from './de/emergencies'
import type { Emergency } from './types'

// Part of the app shell so no further download is needed to get help.
const src = {
  emergencies: { label: 'ch.ch: Emergencies and danger', url: 'https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/' },
  rega: { label: 'Rega: Emergency numbers', url: 'https://www.rega.ch/en/about-us/contact/emergency-numbers' },
  poison: { label: 'Tox Info Suisse: Emergency 145', url: 'https://www.toxinfo.ch/notruf-145_en' },
  // The helpline's own English pages: its English name and its English-language line.
  helpline: { label: '143.ch: Contact options', url: 'https://www.143.ch/en/a-conversation-often-helps/' },
}

export const emergencies: Emergency[] = [
  {
    number: '112',
    label: 'European emergency number',
    text: 'In any emergency: it reaches the police emergency centre, even from a foreign SIM card or a prepaid phone with no credit.',
    source: src.emergencies,
  },
  { number: '117', label: 'Police', text: 'When you need the police urgently, for example after a crime or a traffic accident.', source: src.emergencies },
  {
    number: '118',
    label: 'Fire service',
    text: 'If there’s a fire: call first, then warn and rescue people without putting yourself in danger.',
    source: src.emergencies,
  },
  { number: '144', label: 'Ambulance', text: 'For a medical emergency, when someone is seriously ill or injured.', source: src.emergencies },
  {
    number: '145',
    label: 'Poison control (Tox Info Suisse)',
    text: 'Day and night, if someone may have swallowed, inhaled or touched something poisonous; if they’re unconscious or not breathing, call 144 instead.',
    source: src.poison,
  },
  {
    number: '1414',
    label: 'Rega air rescue',
    text: 'For an air rescue, for example after an accident in the mountains; in the canton of Valais, call 144.',
    source: src.rega,
  },
  {
    number: '143',
    label: 'Heart2Heart (Die Dargebotene Hand)',
    text: 'If you need someone to talk to: day and night in German, French or Italian, and in English on 0800 143 000 from 6 to 11 pm.',
    source: src.helpline,
  },
  {
    number: '147',
    label: 'Pro Juventute helpline',
    text: 'For children and young people who need advice or someone to talk to.',
    source: src.emergencies,
  },
]

export const emergenciesDe = emergencies.map(e => ({ ...e, ...de[e.number] }))
