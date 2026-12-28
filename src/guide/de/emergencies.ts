import type { Translation } from '../types'

const src = {
  emergencies: { label: 'ch.ch: Notfälle und Gefahren', url: 'https://www.ch.ch/de/sicherheit-und-recht/gefahren-und-notfalle/' },
  rega: { label: 'Rega: Alarmnummern', url: 'https://www.rega.ch/ueber-uns/alarmnummern' },
  poison: { label: 'Tox Info Suisse: Notruf 145', url: 'https://www.toxinfo.ch/notruf-145' },
  // The helpline's German page: the service in German, French and Italian; its English line doesn't concern German speakers.
  helpline: { label: '143.ch: Kontaktmöglichkeiten', url: 'https://www.143.ch/hilfesuchende/hilfesuchende-kontakt/' },
}

export const emergencies: Translation['emergencies'] = {
  '112': {
    label: 'Europäische Notrufnummer',
    text: 'In jedem Notfall: Die Nummer verbindet dich mit der Alarmzentrale der Polizei, auch mit einer ausländischen SIM-Karte oder einer Prepaid-Karte ohne Guthaben.',
    source: src.emergencies,
  },
  '117': {
    label: 'Polizei',
    text: 'Wenn du dringend die Polizei brauchst, zum Beispiel nach einer Straftat oder einem Verkehrsunfall.',
    source: src.emergencies,
  },
  '118': {
    label: 'Feuerwehr',
    text: 'Wenn es brennt: zuerst anrufen, dann Menschen warnen und retten, ohne dich selbst zu gefährden.',
    source: src.emergencies,
  },
  '144': { label: 'Ambulanz', text: 'Bei einem medizinischen Notfall, wenn jemand schwer krank oder verletzt ist.', source: src.emergencies },
  '145': {
    label: 'Tox Info Suisse',
    text: 'Tag und Nacht, wenn jemand etwas Giftiges geschluckt, eingeatmet oder berührt haben könnte; ist die Person bewusstlos oder atmet sie nicht, ruf stattdessen 144 an.',
    source: src.poison,
  },
  '1414': {
    label: 'Rega',
    text: 'Für eine Rettung aus der Luft, zum Beispiel nach einem Unfall in den Bergen; im Kanton Wallis wählst du 144.',
    source: src.rega,
  },
  '143': {
    label: 'Die Dargebotene Hand',
    text: 'Wenn du jemanden zum Reden brauchst, egal worum es geht: rund um die Uhr, anonym und vertraulich; auf 143.ch auch per Chat oder Mail.',
    source: src.helpline,
  },
  '147': {
    label: 'Pro Juventute Beratung + Hilfe 147',
    text: 'Für Kinder und Jugendliche, die Rat oder jemanden zum Reden brauchen.',
    source: src.emergencies,
  },
}
