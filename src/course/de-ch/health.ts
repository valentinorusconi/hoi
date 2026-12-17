import { complete, factDe as fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'

const bag = 'https://www.bag.admin.ch/de'

const requirement: Source = {
  label: 'BAG: Versicherungspflicht',
  url: `${bag}/krankenversicherung-versicherungspflicht-fuer-in-der-schweiz-wohnhafte-versicherte`,
}
const keyPoints: Source = { label: 'BAG: Krankenversicherung in Kürze', url: `${bag}/krankenversicherung-das-wichtigste-in-kuerze` }
const coPayment: Source = {
  label: 'BAG: Kostenbeteiligung',
  url: `${bag}/krankenversicherung-kostenbeteiligung-fuer-in-der-schweiz-wohnhafte-versicherte`,
}
const deductibles: Source = { label: 'BAG: Wahlfranchisen', url: `${bag}/krankenversicherung-wahlfranchisen` }
const premiums: Source = { label: 'BAG: Prämien und Kosten (FAQ)', url: `${bag}/praemien-und-kosten-antworten-auf-haeufige-fragen` }
const models: Source = {
  label: 'BAG: Versicherungsmodelle',
  url: `${bag}/krankenversicherung-versicherungsmodelle-mit-eingeschraenkter-wahl-der-leistungserbringer`,
}
const benefits: Source = { label: 'BAG: Leistungen und Tarife', url: `${bag}/krankenversicherung-leistungen-und-tarife` }
const accident: Source = { label: 'ch.ch: Unfallversicherung', url: 'https://www.ch.ch/de/arbeit/unfallversicherung/' }
const emergencies: Source = { label: 'ch.ch: Notfälle und Gefahren', url: 'https://www.ch.ch/de/sicherheit-und-recht/gefahren-und-notfalle/' }
const rega: Source = { label: 'Rega: Alarmnummern', url: 'https://www.rega.ch/ueber-uns/alarmnummern' }
const alarm: Source = {
  label: 'Rega: Die korrekte Alarmierung',
  url: 'https://www.rega.ch/aktuell/neues-aus-der-rega-welt/detailseite/die-korrekte-alarmierung',
}
const medical: Source = { label: 'Kanton Bern: Medizinische Versorgung', url: 'https://www.hallo-bern.ch/de/gesundheit/medizinische-versorgung' }
const emergencyNumbers: Source = {
  label: 'Kanton Bern: Notfallnummern',
  url: 'https://www.hallo-bern.ch/de/notfaelle-und-beratungsstellen/notfallnummern',
}
const insurance: Source = {
  label: 'Kanton Bern: Krankenversicherung',
  url: 'https://www.hallo-bern.ch/de/gesundheit/kranken--und-unfallversicherung',
}

// Swiss terms of health care; German words that mean the same in Germany and Austria (Hausarzt, Apotheke) are left out.
const w = {
  grundversicherung: pair('Grundversicherung', 'Obligatorische Krankenversicherung, die du selbst abschliesst; jede Krankenkasse bietet dieselben Leistungen'),
  krankenkasse: pair('Krankenkasse', 'Krankenversicherer: In der Schweiz sind das private Kassen, unter denen du frei wählst'),
  praemie: pair('Prämie', 'Beitrag für eine Versicherung, meist monatlich; bei der Krankenkasse unabhängig vom Lohn'),
  verbilligung: pair('Prämienverbilligung', 'Zuschuss des Kantons an die Krankenkassenprämie bei tiefem Einkommen'),
  franchise: pair('Franchise', 'Fester Jahresbetrag, den du selbst zahlst, bevor die Krankenkasse Kosten übernimmt'),
  selbstbehalt: pair('Selbstbehalt', 'Dein Anteil von 10 Prozent an den Kosten über der Franchise, mit einer Obergrenze pro Jahr'),
  zusatz: pair('Zusatzversicherung', 'Freiwillige Versicherung für Leistungen, die die Grundversicherung nicht deckt, etwa Zahnbehandlungen; die Kasse darf dich ablehnen'),
  modell: pair('Hausarztmodell', 'Versicherungsmodell: Du gehst immer zuerst in deine gewählte Hausarztpraxis, meist für eine tiefere Prämie'),
  hmo: pair('HMO', 'Ärztezentrum, das im HMO-Versicherungsmodell deine erste Anlaufstelle ist'),
  notfallapotheke: pair('Notfallapotheke', 'Apotheke mit Notdienst ausserhalb der normalen Öffnungszeiten'),
  spital: pair('Spital', 'Krankenhaus'),
  notfallstation: pair('Notfallstation', 'Notaufnahme im Spital'),
  ambulanz: pair('Ambulanz', 'Krankenwagen, Rettungsdienst (Notruf 144)'),
  unfallversicherung: pair('Unfallversicherung', 'Versicherung gegen Unfälle; Arbeitgeber müssen ihre Angestellten versichern, ab acht Stunden pro Woche auch für die Freizeit'),
  rega: pair('Rega', 'Schweizerische Rettungsflugwacht, in der Schweiz unter 1414 erreichbar'),
  trottoir: pair('Trottoir', 'Gehsteig, Bürgersteig'),
}

export const health: Unit = {
  id: 'health',
  title: 'Gesundheit und Notfälle',
  tips: [
    {
      title: 'Innerhalb von drei Monaten versichern',
      text: 'Die Grundversicherung ist für fast alle Pflicht, die in der Schweiz wohnen, und jedes Familienmitglied braucht eine eigene: Eine Familienversicherung gibt es nicht. Schliess sie innerhalb von drei Monaten nach dem Zuzug ab, dann gilt der Schutz rückwirkend ab dem Tag, an dem du deinen Wohnsitz genommen hast. Meldest du dich zu spät an, bist du erst ab der Anmeldung versichert und zahlst eventuell einen Prämienzuschlag. Für einige Gruppen, etwa Diplomatinnen und Diplomaten oder Angestellte internationaler Organisationen, gelten Sonderregeln.',
      source: requirement,
    },
    {
      title: 'Gleiche Leistungen, andere Preise',
      text: 'Die Grundversicherung bietet bei jeder Krankenkasse dieselben Leistungen, und die Kassen müssen alle aufnehmen. Deine Prämie zahlst du selbst, und sie hängt nicht vom Lohn ab: Sie unterscheidet sich nach Krankenkasse, Wohnort und Versicherungsform. Wer wenig verdient, bekommt vom Kanton oft eine Prämienverbilligung.',
      source: keyPoints,
    },
    {
      title: 'Was du selbst zahlst',
      text: 'Neben der Prämie zahlst du jedes Jahr die Franchise: CHF 300 für Erwachsene, wenn du keine höhere wählst; Kinder unter 18 haben keine. Von den Kosten darüber trägst du 10 Prozent selbst, den Selbstbehalt – höchstens CHF 700 im Jahr für Erwachsene und CHF 350 für Kinder. Das sind die Beträge 2026. Merk dir: Die Franchise ist der feste Jahresbetrag, der Selbstbehalt der Prozentanteil.',
      source: coPayment,
    },
    {
      title: 'Notfallnummern',
      text: 'Wähl 144 für die Ambulanz, 117 für die Polizei, 118 für die Feuerwehr und 145 bei Vergiftungen. Auch 112, die europäische Notrufnummer, funktioniert – sogar mit einer ausländischen SIM-Karte oder einer Prepaid-Karte ohne Guthaben.',
      source: emergencies,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('health-insurance', 'Krankenversicherung: das Wichtigste', 'star', [
      quiz('Du bist am 1. März in die Schweiz gezogen. Bis wann musst du die Grundversicherung abschliessen?', 'Innerhalb von drei Monaten nach dem Zuzug',
        ['Innerhalb von 14 Tagen nach dem Zuzug', 'Innerhalb eines Jahres nach dem Zuzug'],
        'Wer sich in der Schweiz niederlässt, muss sich spätestens drei Monate nach der Wohnsitznahme versichern. Dieselbe Frist gilt für Babys, die hier zur Welt kommen.',
        requirement),
      fact('Versicherst du dich innerhalb der drei Monate, gilt der Schutz rückwirkend ab deinem Zuzug.', true,
        'Bei rechtzeitigem Beitritt beginnt der Versicherungsschutz am Tag, an dem du deinen Wohnsitz genommen hast, und Kosten seit diesem Tag werden vergütet. Die Prämien zahlst du ebenfalls ab diesem Datum.',
        requirement),
      quiz('Was passiert, wenn du dich erst nach Ablauf der drei Monate anmeldest?',
        'Du bist erst ab der Anmeldung versichert und zahlst eventuell einen Prämienzuschlag',
        ['Nichts, es gibt keine Folgen', 'Du kannst dich ein Jahr lang nicht versichern'],
        'Meldest du dich zu spät an, bist du vorher nicht versichert, und ohne entschuldbaren Grund zahlst du einen Prämienzuschlag. Melde dich also früh an.',
        requirement),
      fact('Eine Krankenkasse darf dich wegen deiner Gesundheit für die Grundversicherung ablehnen.', false,
        'In der Grundversicherung müssen die Krankenkassen alle aufnehmen, unabhängig von Alter und Gesundheit, ohne Vorbehalte und ohne Wartefrist. Bei Zusatzversicherungen ist das anders: Dort dürfen sie nach deiner Gesundheit fragen oder dich ablehnen.',
        requirement),
      complete('Jedes Familienmitglied, ob erwachsen oder Kind, wird einzeln versichert.', 'einzeln', ['über den Arbeitgeber', 'einmal pro Haushalt'],
        'Jede Person braucht ihre eigene Grundversicherung, auch Kinder: Eine Familienversicherung gibt es nicht. Babys müssen innerhalb von drei Monaten nach der Geburt versichert werden.',
        requirement),
      quiz('Was passiert, wenn du dich überhaupt nicht versicherst?', 'Der Kanton weist dich einer Krankenkasse zu',
        ['Nichts, die Versicherung ist freiwillig', 'Dein Arbeitgeber wählt eine Kasse für dich'],
        'Die vom Kanton bezeichnete Behörde weist alle, die sich nicht rechtzeitig versichern, einer Krankenkasse zu – wählen kannst du sie dann nicht. Vergleiche lieber rechtzeitig und wähle selbst.',
        requirement),
    ]),
    lesson('health-costs', 'Was du selbst zahlst', 'star', [
      quiz('Wie hoch ist die ordentliche Franchise für Erwachsene pro Jahr?', 'CHF 300', ['CHF 100', 'CHF 1000'],
        'Die ordentliche Franchise beträgt CHF 300 pro Jahr für Erwachsene und CHF 0 für Kinder (2026). Wählst du eine höhere Franchise, sinkt deine Prämie.',
        deductibles),
      complete('Nach der Franchise zahlst du 10 Prozent der weiteren Kosten selbst, höchstens CHF 700 im Jahr.', '10 Prozent', ['50 Prozent', '1 Prozent'],
        'Dieser Anteil heisst Selbstbehalt und ist für Erwachsene auf CHF 700, für Kinder auf CHF 350 im Jahr begrenzt (2026). Bei bestimmten Medikamenten beträgt er 40 Prozent.',
        coPayment),
      quiz('Annas Franchise beträgt CHF 300. Ihre einzige Arztrechnung in diesem Jahr: CHF 1300. Wie viel zahlt sie selbst?', 'CHF 400',
        ['CHF 300', 'CHF 1300'],
        'Sie zahlt die ersten CHF 300 (Franchise) und 10 Prozent der restlichen CHF 1000, also CHF 100 Selbstbehalt: zusammen CHF 400. Die Krankenkasse übernimmt die übrigen CHF 900.',
        coPayment),
      fact('Wählst du eine höhere Franchise, sinkt deine Prämie.', true,
        'Erwachsene wählen ihre Franchise zwischen CHF 300 und CHF 2500 (2026). Je höher sie ist, desto tiefer die Prämie – aber du musst den Betrag bezahlen können, wenn du krank wirst.',
        premiums),
      fact('Die Krankenkassenprämie wird als Prozentsatz deines Lohns berechnet.', false,
        'Die Prämien hängen nicht vom Einkommen ab: Sie unterscheiden sich nach Krankenkasse, Wohnort und Versicherungsform. Wer wenig verdient, bekommt vom Kanton oft eine Prämienverbilligung.',
        keyPoints),
      quiz('Wo vergleichst du die Prämien der Grundversicherung offiziell?', 'Auf Priminfo, dem Prämienrechner des Bundes',
        ['Am Anschlagbrett deiner Gemeinde', 'Im Newsletter jeder Krankenkasse'],
        'Priminfo (priminfo.ch) ist der einzige offizielle Prämienrechner des Bundes. Die Berechnung ist anonym, unabhängig und werbefrei.',
        premiums),
      quiz('Du willst per 1. Januar die Krankenkasse wechseln. Bis wann muss deine Kündigung bei der jetzigen Kasse eintreffen?', '30. November',
        ['31. Dezember', '1. Oktober'],
        'Die Kassen teilen dir die neue Prämie bis spätestens 31. Oktober mit, und deine Kündigung muss bis 30. November bei ihnen sein. Schick sie zur Sicherheit bis Mitte November eingeschrieben oder per A-Post Plus.',
        premiums),
    ]),
    lesson('health-models', 'Modelle und Unfallversicherung', 'star', [
      quiz('Du bist im Hausarztmodell versichert. An wen wendest du dich zuerst, wenn du ein gesundheitliches Problem hast?',
        'An deine gewählte Hausarztpraxis', ['An eine beliebige Fachärztin', 'An die Notfallstation im Spital'],
        'In diesen Modellen ist die erste Anlaufstelle immer eine vorgegebene Praxis, zum Beispiel deine Hausärztin oder ein Ärztezentrum; sie überweist dich bei Bedarf weiter. Dafür kann die Prämie tiefer sein.',
        models),
      terms([
        pair('PRAXIS', 'Erste Anlaufstelle: eine vorgegebene Arztpraxis'),
        pair('TEL_DIG', 'Erste Anlaufstelle: per Telefon oder App'),
        pair('PHARM', 'Erste Anlaufstelle: eine Partnerapotheke'),
        pair('FLEX', 'Erste Anlaufstelle: frei wählbar aus mehreren'),
      ], 'Ab den Prämien 2027 ordnet Priminfo, der Prämienrechner des Bundes, die Modelle in diese Kategorien ein; Hausarzt- und HMO-Modelle gehören beide zu PRAXIS. Die Krankenkassen geben ihren Modellen eigene Namen und Regeln – lies sie, bevor du wählst.', models),
      fact('Alle Krankenkassen bieten dieselben alternativen Modelle mit denselben Regeln an.', false,
        'Die Krankenkassen bieten unterschiedliche Modelle an. Lies vor der Wahl die Versicherungsbedingungen und prüfe, ob das Modell zu deiner Situation passt.',
        models),
      quiz('Du arbeitest 30 Stunden pro Woche bei einem Arbeitgeber. Wer zahlt nach einem Skiunfall am Wochenende?', 'Die Unfallversicherung deines Arbeitgebers',
        ['Nur deine Krankenkasse', 'Niemand, Freizeitunfälle sind nicht versichert'],
        'Arbeitest du mindestens acht Stunden pro Woche bei deinem Arbeitgeber, deckt seine Unfallversicherung auch Unfälle in der Freizeit. Für die Behandlung zahlst du dann weder Franchise noch Selbstbehalt.',
        accident),
      fact('Arbeitest du weniger als acht Stunden pro Woche, deckt die Unfallversicherung deines Arbeitgebers keine Freizeitunfälle.', true,
        'Unter acht Stunden pro Woche sind nur Berufsunfälle versichert, auch die auf dem Arbeitsweg. Freizeitunfälle deckt dann die Krankenkasse – prüfe, ob deine Police die Unfalldeckung enthält.',
        accident),
      quiz('Dein Arbeitgeber versichert dich vollständig gegen Unfälle. Was kannst du bei der Krankenkasse tun?', 'Die Unfalldeckung aufheben und so Prämie sparen',
        ['Die Grundversicherung kündigen', 'Nichts, beide müssen Unfälle decken'],
        'Bist du über deinen Job vollständig gegen Unfall versichert, empfiehlt ch.ch, die Unfalldeckung in der Krankenversicherung aufzuheben. Deine Prämie sinkt dann.',
        accident),
    ]),
    lesson('health-care', 'Arztpraxis, Apotheke, Zahnarzt', 'book', [
      situation('story', [
        'Sam hat seit zwei Tagen eine Erkältung und Halsweh.',
        'Es ist nichts Schlimmes, aber Sam hätte gern einen Rat.',
        'Sam überlegt, in die Notfallstation des Spitals zu gehen.',
      ], 'Was ist der sinnvollste erste Schritt?', 'In einer Apotheke um Rat fragen', ['Direkt ins Spital gehen', 'Die 144 anrufen'],
      'Bei leichten Erkrankungen ist die Apotheke eine gute erste Anlaufstelle: Apothekerinnen und Apotheker sind gut ausgebildet und beraten dich. Direkt ins Spital gehst du nur bei wirklich schweren Notfällen.',
      medical),
      quiz('Wer ist bei gesundheitlichen Problemen meist deine erste Ansprechperson?', 'Deine Hausärztin oder dein Hausarzt', ['Das Spital', 'Deine Krankenkasse'],
        'Viele Menschen in der Schweiz haben eine Hausärztin oder einen Hausarzt, die ihre Krankengeschichte kennen. Wenn nötig, überweisen sie dich an eine Fachärztin, einen Facharzt oder ins Spital.',
        medical),
      fact('Die Grundversicherung bezahlt gewöhnliche Zahnkontrollen und Füllungen.', false,
        'Zahnbehandlungen musst du in der Regel selbst bezahlen. Eine Zusatzversicherung kann sie decken.',
        medical),
      quiz('Du brauchst nachts ein Medikament, und alle Apotheken sind zu. Wohin gehst du?', 'In eine Notfallapotheke',
        ['In den Supermarkt', 'Zu deiner Hausärztin nach Hause'],
        'Regionale Notfallapotheken verkaufen Medikamente auch ausserhalb der Öffnungszeiten. Rechne mit einem Nacht- oder Dienstzuschlag, den du meist sofort und bar bezahlst.',
        emergencyNumbers),
      quiz('Was kann eine Zusatzversicherung bieten?', 'Leistungen, die die Grundversicherung nicht deckt, zum Beispiel Zahnbehandlungen',
        ['Dasselbe wie die Grundversicherung, aber obligatorisch', 'Eine Rückzahlung deiner Franchise'],
        'Zusatzversicherungen sind freiwillig. Anders als bei der Grundversicherung dürfen die Krankenkassen hier Auflagen machen oder dich ablehnen.',
        insurance),
      complete('Ausserhalb der Praxisöffnungszeiten sagt dir im Kanton Bern eine kantonale Notfallnummer, an welche Ärztin oder welches Spital du dich wenden kannst.',
        'Notfallnummer', ['Faxnummer', 'Poststelle'],
        'Bei Problemen, die nicht lebensbedrohlich sind, rufst du zuerst deine Hausarztpraxis an; ausserhalb der Öffnungszeiten übernehmen Notfalldienste und Beratungsnummern. Finde heraus, welche Nummer dein Kanton hat.',
        emergencyNumbers),
    ]),
    lesson('health-emergency', 'Im Notfall', 'talk', [
      situation('dialogue', [
        'Ein Mann liegt auf dem Trottoir und reagiert nicht.',
        'Du wählst die 144.',
        'Notrufzentrale: Sanitätsnotruf 144. Wo genau sind Sie?',
      ], 'Was antwortest du am besten?', 'An der Bahnhofstrasse 12 in Aarau, vor der Bäckerei.',
      ['Ich weiss es nicht genau. Können Sie mein Handy orten?', 'Kommen Sie schnell, die Adresse sage ich später.'],
      'Die Rettungskräfte müssen zuerst wissen, wo der Notfall ist, dann, was passiert ist und wie viele Personen verletzt sind. Nenne also zuerst den genauen Ort.',
      alarm),
      terms([
        pair('117', 'Polizei'),
        pair('118', 'Feuerwehr'),
        pair('144', 'Ambulanz'),
        pair('145', 'Vergiftungsnotruf'),
      ], 'Speichere diese Nummern in deinem Handy. Auch 112, die europäische Notrufnummer, verbindet dich mit Hilfe.', emergencies),
      quiz('Eine Wanderin bricht sich auf einem abgelegenen Bergweg das Bein. Mit welcher Nummer erreichst du die Rega, die Schweizer Luftrettung, direkt?', '1414',
        ['145', '118'],
        'In der Schweiz erreichst du die Rega unter 1414, aus dem Ausland unter +41 333 333 333. Im Wallis ist die Kantonale Walliser Rettungsorganisation zuständig: Dort wählst du die 144.',
        rega),
      quiz('Dein Kleinkind hat einen Geschirrspültab verschluckt. Wer berät dich am Telefon?', 'Der Vergiftungsnotruf 145',
        ['Die Polizei unter 117', 'Die Feuerwehr unter 118'],
        'Unter 145 erklären dir Ärztinnen, Ärzte und Fachpersonen, was bei einer Vergiftung zu tun ist. Ist der Zustand lebensbedrohlich, wählst du sofort die 144.',
        emergencyNumbers),
      fact('Die 112 kannst du auch mit einer ausländischen SIM-Karte oder einer Prepaid-Karte ohne Guthaben anrufen.', true,
        '112 ist die wichtigste Notrufnummer in der Schweiz und in Europa. Sie verbindet dich mit der Alarmzentrale der Polizei.',
        emergencies),
      quiz('Eine Pfanne mit Öl fängt Feuer, und die Flammen breiten sich aus. Welche Nummer wählst du?', '118', ['144', '1414'],
        'Wähl 118 für die Feuerwehr. Bei einem Brand gilt: alarmieren, retten, löschen – und dich selbst nicht in Gefahr bringen.',
        emergencies),
    ]),
    lesson('health-review', 'Gesund bleiben', 'trophy', [
      complete('Die Grundversicherung musst du innerhalb von drei Monaten nach dem Zuzug in die Schweiz abschliessen.', 'drei Monaten',
        ['14 Tagen', 'einem Jahr'],
        'Versicherst du dich rechtzeitig, gilt der Schutz rückwirkend ab dem Zuzug. Die Prämien vergleichst du auf Priminfo, dem offiziellen Prämienrechner des Bundes.',
        requirement),
      terms([
        pair('Grundversicherung', 'Pflicht für alle, du schliesst sie selbst ab'),
        pair('Krankenkasse', 'Privater Versicherer, frei wählbar'),
        pair('Zusatzversicherung', 'Freiwillig, die Kasse darf dich ablehnen'),
        pair('Prämienverbilligung', 'Zuschuss bei knappem Einkommen'),
      ], 'Diese Begriffe findest du auf Briefen und Formularen. Die Grundversicherung bieten viele private Krankenkassen an, und du schliesst sie selbst ab, nicht dein Arbeitgeber. Die Prämienverbilligung beantragst du im Kanton Bern zum Beispiel jedes Jahr neu.', insurance),
      situation('story', [
        'Mia zieht am 1. Januar von Hamburg nach Lausanne.',
        'Mitte Januar geht sie wegen eines starken Hustens zum Arzt.',
        'Am 20. Februar schliesst sie die Grundversicherung ab.',
      ], 'Hilft ihre Krankenkasse bei der Rechnung vom Januar?', 'Ja, sie hat sich innerhalb von drei Monaten versichert, also gilt der Schutz ab 1. Januar',
      ['Nein, sie ist erst ab 20. Februar versichert', 'Nur wenn sie zuerst eine Busse bezahlt'],
      'Wer sich innerhalb von drei Monaten versichert, ist rückwirkend ab dem Zuzug versichert, und Kosten seit diesem Tag werden vergütet. Die Prämien schuldest du ebenfalls ab diesem Datum.',
      requirement),
      quiz('Welche Kosten übernimmt die Grundversicherung in der Regel nicht?', 'Gewöhnliche Zahnbehandlungen',
        ['Besuche bei deiner Hausärztin', 'Kontrollen in der Schwangerschaft und die Geburt'],
        'Zahnbehandlungen werden grundsätzlich nicht übernommen, ausser in seltenen Fällen wegen einer schweren Krankheit. Krankheit und Mutterschaft deckt die Grundversicherung, Unfälle nur, wenn du keine andere Versicherung dafür hast.',
        benefits),
      quiz('Du verletzt dich bei einem Arbeitsunfall. Zahlst du für die Behandlung eine Franchise?', 'Nein, die Unfallversicherung kennt keine Franchise',
        ['Ja, CHF 300', 'Ja, 10 Prozent der Kosten'],
        'Die Unfallversicherung über deinen Arbeitgeber bezahlt die Behandlung von Unfallfolgen ohne Franchise und ohne Selbstbehalt. Bist du stattdessen über die Krankenkasse gegen Unfall versichert, fallen beide an.',
        accident),
      fact('Die Rega, die Schweizer Luftrettung, erreichst du in der Schweiz unter 1414.', true,
        'Speichere die 1414 in deinem Handy, wenn du wanderst oder Ski fährst. Aus dem Ausland erreichst du die Rega unter +41 333 333 333.',
        rega),
    ]),
  ],
}
