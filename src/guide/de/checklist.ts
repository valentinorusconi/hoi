import type { Source } from '../../course/types'
import type { Translation } from '../types'

// German texts for the arrival checklist and the emergency numbers, keyed like the English data. Each source is the
// German version of the English one, found with the site's language switcher; where the German page differs from the
// English one, the text follows the German page and a comment says so.

const src = {
  working: {
    label: 'ch.ch: Als Ausländer/in arbeiten',
    url: 'https://www.ch.ch/de/arbeit/als-auslander-in-der-schweiz-arbeiten/',
  },
  withoutWork: {
    label: 'ch.ch: Aufenthalt ohne Arbeit',
    url: 'https://www.ch.ch/de/auslander-in-der-schweiz/einreise-in-die-schweiz/aufenthalt-in-der-schweiz-ohne-arbeit/',
  },
  visas: { label: 'ch.ch: Visa für Ausländer/innen', url: 'https://www.ch.ch/de/auslander-in-der-schweiz/einreise-in-die-schweiz/visa/' },
  // Form 18.44 is one PDF in German and English; the German BAZG page links it under /dam/de/.
  customs: {
    label: 'BAZG: Formular 18.44 (PDF)',
    url: 'https://www.bazg.admin.ch/dam/de/sd-web/lokVGdOnQG-l/18_44_uebersiedlungsgut_d.pdf',
  },
  dogs: { label: 'BLV: Hunde', url: 'https://www.blv.admin.ch/de/hunde' },
  freeMovement: { label: 'SEM: FAQ Personenfreizügigkeit', url: 'https://www.sem.admin.ch/de/faq-personenfreizuegigkeit' },
  insurance: {
    label: 'BAG: Versicherungspflicht',
    url: 'https://www.bag.admin.ch/de/krankenversicherung-versicherungspflicht-fuer-in-der-schweiz-wohnhafte-versicherte',
  },
  // Like the English data: the ASTRA blog stopped answering, Zurich's page has the same federal rules and list.
  licence: {
    label: 'Kanton Zürich: Ausweis umtauschen',
    url: 'https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis.html',
  },
  car: { label: 'BAZG: Umzug mit Fahrzeugen', url: 'https://www.bazg.admin.ch/de/umzug-fahrzeuge' },
  accident: { label: 'ch.ch: Unfallversicherung', url: 'https://www.ch.ch/de/arbeit/unfallversicherung/' },
  subsidies: { label: 'BAG: Prämienverbilligung', url: 'https://www.bag.admin.ch/de/krankenversicherung-praemienverbilligung' },
  oasi: { label: 'ch.ch: AHV-Beiträge', url: 'https://www.ch.ch/de/steuern-und-finanzen/altersvorsorge/ahv/' },
  accounts: {
    label: 'Kanton Bern: Konto und Zahlungsverkehr',
    url: 'https://www.hallo-bern.ch/de/geld-und-steuern/konto--zahlungsverkehr',
  },
  // The German page of the canton's welcome section, parallel to the English one.
  arriving: { label: 'Kanton Zürich: Ankommen', url: 'https://www.zh.ch/de/migration-integration/willkommen/deutsch/ankommen.html' },
  school: {
    label: 'ch.ch: Schule und Kindergarten',
    url: 'https://www.ch.ch/de/schule-und-bildung/obligatorische-schule/schule-und-kindergarten/',
  },
  allowance: { label: 'ch.ch: Familienzulagen', url: 'https://www.ch.ch/de/arbeit/familie-und-arbeit/familienzulagen/' },
  liability: { label: 'ch.ch: Privathaftpflichtversicherung', url: 'https://www.ch.ch/de/versicherungen/privathaftpflichtversicherung/' },
  medical: { label: 'Kanton Bern: Medizinische Versorgung', url: 'https://www.hallo-bern.ch/de/gesundheit/medizinische-versorgung' },
  noise: { label: 'ch.ch: Ruhezeiten, Mietzins und Mängel', url: 'https://www.ch.ch/de/wohnen/miete/larm--mangel--mietzins/' },
  waste: { label: 'Kanton Bern: Abfallentsorgung', url: 'https://www.hallo-bern.ch/de/wohnen/abfallentsorgung' },
  halfFare: { label: 'SBB: Halbtax-Abo', url: 'https://www.sbb.ch/de/angebote/halbtax' },
  integration: { label: 'SEM: Ich bin zugewandert', url: 'https://www.sem.admin.ch/de/ich-bin-zugewandert' },
  fee: { label: 'BAKOM: FAQ zur Radio- und TV-Abgabe', url: 'https://www.bakom.admin.ch/de/fragen-und-antworten-faqs' },
  atSource: {
    label: 'ESTV: Besteuerung an der Quelle (PDF)',
    url: 'https://www.estv2.admin.ch/stp/ds/e-besteuerung-an-der-quelle-de.pdf#page=11',
  },
  moving: {
    label: 'ch.ch: Ab- und Anmelden beim Umzug',
    url: 'https://www.ch.ch/de/wohnen/umzug/ab-und-anmelden-bei-der-wohngemeinde/',
  },
  emergencies: { label: 'ch.ch: Notfälle und Gefahren', url: 'https://www.ch.ch/de/sicherheit-und-recht/gefahren-und-notfalle/' },
  rega: { label: 'Rega: Alarmnummern', url: 'https://www.rega.ch/ueber-uns/alarmnummern' },
  poison: { label: 'Tox Info Suisse: Notruf 145', url: 'https://www.toxinfo.ch/notruf-145' },
  // The helpline's German page: the service in German, French and Italian; its English line doesn't concern German speakers.
  helpline: { label: '143.ch: Kontaktmöglichkeiten', url: 'https://www.143.ch/hilfesuchende/hilfesuchende-kontakt/' },
} satisfies Record<string, Source>

export const tasks: Translation['tasks'] = {
  // Before you move.
  'work-permit': {
    title: 'Arbeitsbewilligung beantragen lassen',
    text: 'Ohne EU/EFTA-Staatsangehörigkeit brauchst du auch für eine kurze Anstellung eine Arbeitsbewilligung, und die Zahl der Bewilligungen ist beschränkt. Dein künftiger Arbeitgeber beantragt sie vor deinem Umzug bei den kantonalen Behörden; nach der Ankunft darfst du erst arbeiten, wenn du dich bei deiner Gemeinde angemeldet hast. Wer mit einer Schweizerin, einem Schweizer oder einer Person mit Niederlassungsbewilligung C verheiratet ist, braucht keine Arbeitsbewilligung.',
    source: src.working,
  },
  'self-employed-permit': {
    title: 'Bewilligung für Selbstständige beantragen',
    text: 'Ohne EU/EFTA-Staatsangehörigkeit brauchst du auch für eine selbstständige Erwerbstätigkeit eine Bewilligung, und die Zahl der Bewilligungen ist beschränkt. Anders als Angestellte beantragst du sie selbst, bei der kantonalen Migrations- und Arbeitsmarktbehörde. Nach der Ankunft darfst du erst arbeiten, wenn du dich bei deiner Gemeinde angemeldet hast.',
    source: src.working,
  },
  // The German page also asks for adequate accommodation, and speaks of admission to a school without "recognised".
  'permit-without-work': {
    title: 'Aufenthaltsbewilligung beantragen',
    text: 'Willst du hier leben, ohne zu arbeiten, zum Beispiel für ein Studium oder im Ruhestand, beantrage vor der Einreise beim kantonalen Migrationsamt eine Aufenthaltsbewilligung. Du brauchst genug Geld, um ohne Sozialhilfe zu leben, eine Krankenversicherung, die auch Unfälle deckt, und eine angemessene Unterkunft. Für ein Studium legst du zudem einen Studienplan und eine Bestätigung bei, dass du an einer Schule oder Hochschule zugelassen bist.',
    source: src.withoutWork,
  },
  visa: {
    title: 'Visum beantragen, falls nötig',
    text: 'Je nach Staatsangehörigkeit brauchst du für die Einreise in die Schweiz ein Visum, für einen Aufenthalt von mehr als 90 Tagen ein nationales Visum (Typ D). Reiche den Antrag bei einer Schweizer Botschaft oder einem Schweizer Konsulat ein, am besten mindestens zwei Monate, aber nicht früher als sechs Monate vor der Reise. Das Staatssekretariat für Migration (SEM) zeigt die Vorschriften für jede Staatsangehörigkeit.',
    source: src.visas,
  },
  customs: {
    title: 'Umzugsgut beim Zoll anmelden',
    text: 'Dein Umzugsgut ist zollfrei, wenn du es mindestens sechs Monate benutzt hast und hier weiterbenutzt. Melde es mit dem Zollformular 18.44 an, unterschrieben und im Doppel, zusammen mit einem Verzeichnis deiner Sachen, einem Nachweis deiner neuen Wohnung wie dem Mietvertrag und, ausser du kommst aus der EU oder EFTA, deiner Schweizer Aufenthaltsbewilligung; der Zoll kann weitere Belege verlangen, etwa deinen Arbeitsvertrag. Umzugsgut wird nur an Werktagen während der Öffnungszeiten für Handelswaren abgefertigt; bringt eine Umzugsfirma deine Sachen, gib ihr diese Unterlagen mit. Du hast ab dem Umzug bis zu zwei Jahre Zeit, alles einzuführen, musst Nachsendungen aber schon bei der ersten Einfuhr auf einem separaten Verzeichnis anmelden.',
    source: src.customs,
  },

  // Deadlines after you arrive.
  'dog-registration': {
    title: 'Hund anmelden',
    text: 'Deine Gemeinde verwaltet die Daten der Hundehaltenden: Melde deinen Hund dort an, wenn du dich selbst anmeldest. Lass innert 10 Tagen, nachdem du deinen Hund in die Schweiz gebracht hast, seinen Mikrochip von einer Tierärztin oder einem Tierarzt in der Schweiz überprüfen und der nationalen Hundedatenbank AMICUS melden. Einige Kantone haben spezielle Vorgaben für bestimmte Hundetypen; erkundige dich deshalb vor dem Umzug beim Veterinärdienst deines Kantons.',
    source: src.dogs,
  },
  register: {
    title: 'Bei der Gemeinde anmelden',
    text: 'Melde dich bei der Einwohnerkontrolle deiner Gemeinde an, in der Regel innert 14 Tagen nach der Ankunft und vor deinem ersten Arbeitstag. Bring einen gültigen Pass mit (EU/EFTA-Staatsangehörige können auch die Identitätskarte verwenden) und, wenn du zum Arbeiten gekommen bist, deinen Arbeitsvertrag. Frag deine Gemeinde, was sie sonst noch braucht: Einzelheiten und Gebühren sind je nach Gemeinde verschieden.',
    source: src.working,
  },
  'eu-permit': {
    title: 'EU/EFTA-Bewilligung beantragen',
    text: 'Wenn du dich bei der Gemeinde anmeldest, beantragst du gleichzeitig deine Aufenthaltsbewilligung und zeigst dazu deinen Pass oder deine Identitätskarte. Angestellte bringen ihren Arbeitsvertrag mit: Eine Stelle von mehr als drei Monaten, aber weniger als einem Jahr führt zu einer Kurzaufenthaltsbewilligung L, eine Stelle ab einem Jahr oder eine unbefristete zu einer Aufenthaltsbewilligung B. Selbstständige weisen ihre selbstständige Erwerbstätigkeit nach, Nichterwerbstätige genug Geld sowie eine Kranken- und Unfallversicherung. Für Stellen bis drei Monate braucht es keine Bewilligung, nur eine Online-Meldung durch den Arbeitgeber.',
    source: src.freeMovement,
  },
  'health-insurance': {
    title: 'Krankenversicherung abschliessen',
    text: 'Die Grundversicherung ist obligatorisch, und jedes Familienmitglied braucht eine eigene Versicherung. Schliesse sie innert drei Monaten nach der Ankunft bei einer zugelassenen Krankenkasse deiner Wahl ab: Dann bist du ab dem Tag deines Zuzugs versichert und zahlst ab diesem Tag auch die Prämien. Bist du zu spät, beginnt der Schutz erst mit dem Beitritt, und du zahlst unter Umständen einen Prämienzuschlag; versicherst du dich gar nicht, weist dich der Kanton einer Krankenkasse zu. Für einige Gruppen, etwa Diplomatinnen und Diplomaten, gelten besondere Regeln.',
    source: src.insurance,
  },
  'driving-licence': {
    title: 'Führerausweis umtauschen',
    text: 'Sobald du hier wohnst, darfst du 12 Monate lang mit deinem ausländischen Führerausweis fahren; danach musst du ihn beim Strassenverkehrsamt deines Kantons gegen einen Schweizer Führerausweis umtauschen. In der Regel musst du dafür zuerst eine Kontrollfahrt bestehen, bei der deine Fahrkompetenz geprüft wird. Davon befreit sind Ausweise aus der EU, den EFTA-Staaten und Grossbritannien sowie aus 14 weiteren Ländern, darunter die USA, Kanada, Australien und Japan. Für Berufsfahrerinnen und Berufsfahrer gelten andere Regeln.',
    source: src.licence,
  },
  'car-registration': {
    title: 'Schweizer Kontrollschilder beantragen',
    text: 'Wenn du dein Auto aus dem Ausland mitbringst, lass es beim ersten Grenzübertritt nach dem Umzug an einer besetzten Zollstelle abfertigen, während der Öffnungszeiten für Handelswaren, mit dem Formular 18.44 und den darin verlangten Nachweisen; hast du das verpasst, hol es sofort nach. Der Zoll stellt dir den Prüfungsbericht 13.20 A aus, den du für die Zulassung beim Strassenverkehrsamt deines Kantons brauchst. Beantrage dort spätestens ein Jahr nach dem Umzug Schweizer Kontrollschilder und frag, was das Amt sonst noch braucht.',
    source: src.car,
  },

  // As soon as you can.
  // Accident insurance is voluntary for the self-employed (UVG Art. 4), as the German page says; ch.ch's English page
  // says they must, so the English task follows the law.
  'accident-insurance': {
    title: 'Unfallversicherung prüfen',
    text: 'In der Schweiz müssen alle gegen Unfälle versichert sein. Arbeitest du mindestens acht Stunden pro Woche für einen Arbeitgeber, versichert er dich gegen Berufs- und Freizeitunfälle; unter acht Stunden sind nur Unfälle bei der Arbeit und auf dem Arbeitsweg versichert. Wenn du selbstständig erwerbend bist, kannst du selbst eine Unfallversicherung abschliessen. Sonst deckt deine Krankenversicherung Unfälle: Prüfe, ob deine Police die Unfalldeckung enthält.',
    source: src.accident,
  },
  'premium-reduction': {
    title: 'Prämienverbilligung prüfen',
    text: 'Die Kantone verbilligen die Krankenkassenprämien von Personen in bescheidenen wirtschaftlichen Verhältnissen; für Familien mit unteren und mittleren Einkommen müssen sie die Prämien der Kinder um mindestens 80 % verbilligen. Jeder Kanton regelt, wer Anspruch hat: In einigen gibt es die Verbilligung automatisch, in anderen musst du sie beantragen. Der Kanton zahlt sie direkt deiner Krankenkasse, die deine Prämie entsprechend senkt.',
    source: src.subsidies,
  },
  'ahv-without-work': {
    title: 'AHV-Beiträge auch ohne Arbeit zahlen',
    text: 'Wer in der Schweiz lebt, zahlt ab dem 1. Januar nach dem 20. Geburtstag bis zum Pensionsalter AHV-Beiträge, auch ohne Arbeit. Bist du nicht erwerbstätig, zum Beispiel während des Studiums oder nach einer Frühpensionierung, zahlst du jedes Jahr mindestens den Mindestbeitrag; das entfällt, wenn die Person, mit der du verheiratet bist oder in eingetragener Partnerschaft lebst, erwerbstätig ist und mindestens das Doppelte davon zahlt. Wende dich an die Ausgleichskasse deines Kantons: Jedes fehlende Beitragsjahr verringert später deine Rente.',
    source: src.oasi,
  },
  // The German page sends the self-employed to "eine Ausgleichskasse" (an association's fund is possible); the English
  // one to the local OASI office.
  'ahv-self-employed': {
    title: 'AHV-Beiträge regeln',
    text: 'Wenn du selbstständig erwerbend bist, berechnest und zahlst du deine AHV-Beiträge selbst, ebenso die Beiträge an die Invalidenversicherung (IV) und die Erwerbsersatzordnung (EO). Wende dich dafür an eine Ausgleichskasse, zum Beispiel an die deines Kantons.',
    source: src.oasi,
  },
  'bank-account': {
    title: 'Bankkonto eröffnen',
    text: 'Dein Lohn wird auf ein Bank- oder Postkonto überwiesen, und die meisten Rechnungen bezahlst du von dort. Die Kontoeröffnung ist meist kostenlos, doch Gebühren, Zinsen und Leistungen sind verschieden: Vergleiche die Angebote. Banken verlangen deinen Pass oder einen anderen Ausweis sowie deinen Ausländerausweis.',
    source: src.accounts,
  },
  phone: {
    title: 'Handyabo auswählen',
    text: 'Drei grosse Anbieter betreiben ein eigenes Mobilfunknetz: Salt, Sunrise und Swisscom. Daneben bieten weitere Anbieter Abos an, und die Preise sind sehr unterschiedlich: Vergleiche Leistungen und Kosten, bevor du einen Vertrag abschliesst.',
    source: src.arriving,
  },
  school: {
    title: 'Kinder in der Schule anmelden',
    text: 'Die meisten Kinder kommen mit vier Jahren in den Kindergarten, und die obligatorische Schule dauert meist elf Jahre, Kindergarten inbegriffen. Für die obligatorische Schule sind die Kantone zuständig: Auf den Seiten deines Kantons erfährst du, wie du dein Kind anmeldest; das Schuljahr beginnt im August. Fremdsprachige Kinder können Intensivsprachkurse besuchen.',
    source: src.school,
  },
  // The German page says the employer usually arranges the allowance, and otherwise you apply for it through them.
  'family-allowances': {
    title: 'Familienzulagen beantragen',
    text: 'Wenn du angestellt bist, hast du für jedes Kind Anspruch auf eine monatliche Zulage, meist bis zum 16. Geburtstag und bis 25, solange es in Ausbildung ist. Sie wird nicht automatisch ausbezahlt: Beantrage sie bei deinem Arbeitgeber, falls er sich nicht selbst darum kümmert. Er leitet den Antrag an seine Familienausgleichskasse weiter und zahlt dir die Zulage dann mit dem Lohn aus. Pro Kind erhält nur ein Elternteil die Zulage, und du kannst sie bis zu fünf Jahre rückwirkend beantragen.',
    source: src.allowance,
  },
  'family-allowances-self': {
    title: 'Familienzulagen beantragen',
    text: 'Auch wenn du selbstständig erwerbend bist, hast du für jedes Kind Anspruch auf eine monatliche Zulage, meist bis zum 16. Geburtstag und bis 25, solange es in Ausbildung ist. Sie wird nicht automatisch ausbezahlt: Beantrage sie selbst bei deiner Familienausgleichskasse. Pro Kind erhält nur ein Elternteil die Zulage, und du kannst sie bis zu fünf Jahre rückwirkend beantragen.',
    source: src.allowance,
  },
  'family-allowances-none': {
    title: 'Anspruch auf Familienzulagen prüfen',
    text: 'Wenn du nicht erwerbstätig bist und ein tiefes steuerbares Einkommen hast, kannst du ebenfalls eine monatliche Zulage für jedes Kind erhalten; die Einkommensgrenze kann je nach Kanton verschieden sein. Beantrage sie bei der kantonalen Familienausgleichskasse, die von der AHV-Ausgleichskasse deines Kantons geführt wird. Bist du als arbeitslos gemeldet, erhältst du stattdessen einen Zuschlag zum Arbeitslosentaggeld.',
    source: src.allowance,
  },
  'liability-insurance': {
    title: 'Haftpflicht- und Hausratversicherung abschliessen',
    text: 'Die Privathaftpflichtversicherung bezahlt Schäden, die du anderen zufügst, zum Beispiel wenn du mit dem Velo jemanden anfährst. Sie ist grundsätzlich freiwillig, doch beim Mieten einer Wohnung wird sie oft verlangt, und in den meisten Kantonen ist sie für Hundehalterinnen und Hundehalter obligatorisch. Oft gibt es sie im Paket mit der Hausratversicherung, die deine eigenen Sachen gegen Feuer, Wasserschaden und Einbruchdiebstahl versichert.',
    source: src.liability,
  },
  'family-doctor': {
    title: 'Hausärztin oder Hausarzt suchen',
    text: 'Viele Menschen haben eine Hausärztin oder einen Hausarzt: die erste Anlaufstelle bei gesundheitlichen Problemen, die ihre Krankengeschichte kennt und sie bei Bedarf an eine Fachärztin, einen Facharzt oder ins Spital überweist; Kinder gehen oft zur Kinderärztin oder zum Kinderarzt. Such dir eine Praxis, bevor du eine brauchst. Bei leichten Beschwerden berät dich die Apotheke, und nur bei schweren Notfällen gehst du direkt ins Spital.',
    source: src.medical,
  },
  // The German page names the property management (Liegenschaftsverwaltung) where the English one says landlord.
  'house-rules': {
    title: 'Hausordnung lesen',
    text: 'In den meisten Miethäusern regelt die Hausordnung, wann du Lärm machen darfst, zum Beispiel beim Musizieren. Vielerorts gilt von 22 bis 6 Uhr Nachtruhe, und an den meisten Orten erwartet man auch über Mittag, von 12 bis 13 Uhr, sowie an Sonn- und Feiertagen Ruhe. Sind Nachbarn zu laut, sprich zuerst mit ihnen; nützt das nichts, informiere die Liegenschaftsverwaltung schriftlich.',
    source: src.noise,
  },
  waste: {
    title: 'Abfallregeln der Gemeinde kennenlernen',
    text: 'Deine Gemeinde organisiert die Abfallentsorgung und legt eigene Regeln fest; den Abfallkalender bekommst du meist bei der Anmeldung. In den meisten Gemeinden gehört der Hauskehricht in offizielle Kehrichtsäcke oder in Säcke mit Kehrichtmarke, die du nur am Abfuhrtag bereitstellst. Papier, Glas, Batterien und andere wiederverwertbare Abfälle bringst du zu Sammelstellen, PET-Flaschen in die meisten Läden zurück.',
    source: src.waste,
  },
  'half-fare': {
    title: 'Halbtax-Abo prüfen',
    text: 'Das Halbtax halbiert oder reduziert ein Jahr lang die meisten Billettpreise für Zug, Schiff und Postauto, in der 1. und 2. Klasse, und kann sich schon nach wenigen Fahrten lohnen. Es ist auf deinem SwissPass gespeichert und verlängert sich automatisch; kündige es rechtzeitig, wenn du es nicht mehr brauchst.',
    source: src.halfFare,
  },
  integration: {
    title: 'Unterstützung für Neuzugezogene finden',
    text: 'Mit ihren kantonalen Integrationsprogrammen unterstützen die Kantone Zugewanderte, die die lokale Sprache lernen, Arbeit oder eine Ausbildung finden und am Leben vor Ort teilnehmen möchten. Für Informationen oder eine Beratung wende dich an eine kantonale oder kommunale Ansprechstelle für Integration in deiner Nähe; die Willkommensseiten deines Kantons sind ein guter Anfang.',
    source: src.integration,
  },

  // From now on.
  'radio-tv-fee': {
    title: 'Radio- und Fernsehabgabe bezahlen',
    text: 'Bis auf wenige Ausnahmen zahlt jeder Haushalt eine Radio- und Fernsehabgabe, egal ob er ein Radio oder einen Fernseher hat. Anmelden musst du dich nicht: Serafe erhält deine Adresse aus dem Einwohnerregister und schickt einmal im Jahr eine Rechnung; auf Wunsch kannst du auch alle drei Monate zahlen. Alle volljährigen Personen im Haushalt haften solidarisch für die Abgabe.',
    source: src.fee,
  },
  'income-tax': {
    title: 'Klären, wie du Einkommenssteuer zahlst',
    text: 'Bist du als ausländische Person ohne Niederlassungsbewilligung C angestellt, zieht dein Arbeitgeber die Steuer meist direkt vom Lohn ab (Quellensteuer), zu Tarifen, die je nach Kanton verschieden sind. Ab einem Bruttolohn von CHF 120’000 pro Jahr (2026) musst du zusätzlich eine Steuererklärung einreichen; darunter kannst du bis zum 31. März des Folgejahres eine beantragen, um zusätzliche Abzüge geltend zu machen. Hast du einmal eine eingereicht, musst du das jedes Jahr tun, solange du quellensteuerpflichtig bist. Hast du die Bewilligung C, bist du mit einer Person mit Schweizer Bürgerrecht oder Bewilligung C verheiratet oder bist du selbstständig erwerbend, wirst du ordentlich besteuert und reichst jedes Jahr eine Steuererklärung ein.',
    source: src.atSource,
  },
  // The German page says many cantons (the English one: some); the online service is called eUmzugCH in German.
  moving: {
    title: 'Späteren Umzug melden',
    text: 'Wenn du innerhalb der Schweiz umziehst, meldest du dich bei der alten Gemeinde ab und bei der neuen an, in der Regel innert 14 Tagen; in vielen Kantonen geht beides online mit eUmzugCH. Ziehst du innerhalb derselben Gemeinde um, meldest du einfach deine neue Adresse. Hast du einen Hund, melde auch ihn bei der alten Gemeinde ab und bei der neuen an.',
    source: src.moving,
  },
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
