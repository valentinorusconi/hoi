import { complete, factDe as fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'
import { gemeinde } from './welcome'

const moving: Source = {
  label: 'ch.ch: Ab- und Anmelden bei der Gemeinde',
  url: 'https://www.ch.ch/de/wohnen/umzug/ab-und-anmelden-bei-der-wohngemeinde/',
}
const checklist: Source = { label: 'ch.ch: Checkliste für den Umzug', url: 'https://www.ch.ch/de/wohnen/umzug/checkliste-fur-den-umzug/' }
const working: Source = {
  label: 'ch.ch: Als Ausländer/in arbeiten',
  url: 'https://www.ch.ch/de/arbeit/als-auslander-in-der-schweiz-arbeiten/',
}
const permits: Source = {
  label: 'ch.ch: Aufenthaltsbewilligungen',
  url: 'https://www.ch.ch/de/ausweise-und-dokumente/aufenthaltsbewilligungen/',
}
const sem: Source = { label: 'SEM: FAQ Personenfreizügigkeit', url: 'https://www.sem.admin.ch/de/faq-personenfreizuegigkeit' }
const zurichCanton: Source = {
  label: 'Kanton Zürich: Ankommen',
  url: 'https://www.zh.ch/de/migration-integration/willkommen/deutsch/ankommen.html',
}
const zurichCity: Source = {
  label: 'Stadt Zürich: Zuzug aus dem Ausland',
  url: 'https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/zuzug.html',
}
const zurichWelcome: Source = {
  label: 'Kanton Zürich: Willkommen (PDF)',
  url: 'https://www.zh.ch/content/dam/zhweb/bilder-dokumente/organisation/direktion-der-justiz-und-des-innern/fachstelle-integration/publikationen/20241101_willkommen_im_kanton_zuerich_bf.pdf',
}
const oasi: Source = { label: 'ch.ch: AHV-Nummer', url: 'https://www.ch.ch/de/arbeit/altersvorsorge/1-saule--ahv-/ahv-nummer/' }
// The German ch.ch page doesn’t mention the 756 prefix; the Federal Social Insurance Office does.
const ahvNumber: Source = { label: 'BSV: AHV-Nummer', url: 'https://www.bsv.admin.ch/de/ahv-nummer' }
const fee: Source = { label: 'BAKOM: FAQ Radio- und Fernsehabgabe', url: 'https://www.bakom.admin.ch/de/fragen-und-antworten-faqs' }
const serafe: Source = { label: 'Serafe', url: 'https://www.serafe.ch/de' }
const payments: Source = {
  label: 'BAKOM: Grundversorgung Zahlungsverkehr',
  url: 'https://www.bakom.admin.ch/de/erfuellung-des-grundversorgungsauftrags',
}
const ombudsman: Source = {
  label: 'Schweizerischer Bankenombudsman',
  url: 'https://bankingombudsman.ch/eroeffnung-eines-kontos-fuer-das-einzelunternehmen-einer-person-mit-status-s/',
}
const prepaid: Source = { label: 'Swisscom: Prepaid', url: 'https://www.swisscom.ch/de/privatkunden/mobile-handy-abo/prepaid.html' }

/** Shared with other units: a term must mean the same everywhere in the course. */
export const einwohnerkontrolle = pair('Einwohnerkontrolle', 'Das Einwohnermeldeamt der Gemeinde, je nach Ort auch Einwohnerdienste oder Personenmeldeamt genannt')
export const identitaetskarte = pair('Identitätskarte', 'Personalausweis, oft kurz ID genannt')
export const innert = pair('innert', 'innerhalb von, binnen: zum Beispiel innert 14 Tagen')
export const ausweisL = pair('Ausweis L', 'Kurzaufenthaltsbewilligung, etwa für eine Stelle unter einem Jahr')
export const ausweisB = pair('Ausweis B', 'Aufenthaltsbewilligung, etwa für eine Stelle ab einem Jahr oder unbefristet; für EU/EFTA-Staatsangehörige fünf Jahre gültig')
export const ausweisC = pair('Ausweis C', 'Niederlassungsbewilligung, für Staatsangehörige der EU-15/EFTA meist nach fünf Jahren, sonst oft nach zehn')
export const ausweisG = pair('Ausweis G', 'Grenzgängerbewilligung für Leute, die im Ausland wohnen und in der Schweiz arbeiten')
export const migrationsamt = pair('Migrationsamt', 'Das kantonale Amt, das über Aufenthaltsbewilligungen entscheidet')
export const ahv = pair('AHV-Nummer', 'Deine Sozialversicherungsnummer (AVS auf Französisch und Italienisch): 13 Ziffern, beginnt mit 756 und gilt ein Leben lang')

const w = {
  gemeinde,
  einwohnerkontrolle,
  eumzug: pair('eUmzugCH', 'Online-Dienst, mit dem du in vielen Kantonen einen Umzug meldest'),
  zuegeln: pair('zügeln', 'umziehen; der Zügeltag ist der Umzugstag'),
  wochenaufenthalt: pair('Wochenaufenthalt', 'Unter der Woche am Arbeitsort wohnen und den Hauptwohnsitz anderswo behalten'),
  identitaetskarte,
  innert,
  vorgaengig: pair('vorgängig', 'vorher, im Voraus'),
  ausweisL,
  ausweisB,
  ausweisC,
  ausweisG,
  migrationsamt,
  meldeverfahren: pair('Meldeverfahren', 'Online-Meldung des Arbeitgebers für Einsätze von höchstens drei Monaten pro Kalenderjahr, ohne Bewilligung'),
  ahv,
  serafe: pair('Serafe', 'Die Erhebungsstelle, die jedem Haushalt die Radio- und Fernsehabgabe in Rechnung stellt'),
  haushaltabgabe: pair('Haushaltabgabe', 'Die Radio- und Fernsehabgabe: eine pro Haushalt, ob mit oder ohne Gerät'),
  postfinance: pair('PostFinance', 'Das Finanzinstitut der Post; es muss Menschen mit Wohnsitz in der Schweiz ein Zahlungskonto anbieten'),
}

export const arrival: Unit = {
  id: 'arrival',
  title: 'Ankommen und sich einrichten',
  tips: [
    {
      title: 'Anmeldefrist prüfen',
      text: 'Melde dich vor Arbeitsbeginn und in der Regel innert 14 Tagen nach der Ankunft an. In einigen Kantonen ist die Frist kürzer. Im Ratgeber unter «Mein Kanton» findest du die örtlichen Regeln. Meist ist die Gemeinde zuständig. Nimm einen gültigen Pass mit (aus der EU/EFTA genügt die Identitätskarte) und, wenn du zum Arbeiten kommst, deinen Arbeitsvertrag. Frag die zuständige Stelle, was sie sonst noch braucht.',
      source: working,
    },
    {
      title: 'Welcher Ausweis?',
      text: 'EU/EFTA-Staatsangehörige mit einer Stelle von mehr als drei Monaten, aber unter einem Jahr erhalten den Ausweis L, mit einem Vertrag ab einem Jahr oder unbefristet den Ausweis B, der fünf Jahre gilt. Kürzere Einsätze brauchen keine Bewilligung, nur eine Online-Meldung des Arbeitgebers im Meldeverfahren. Grenzgängerinnen und Grenzgänger, die mindestens einmal pro Woche nach Hause zurückkehren, erhalten den Ausweis G. Den Ausweis C (Niederlassung) gibt es für Staatsangehörige der EU-15/EFTA, etwa aus Deutschland oder Österreich, meist nach fünf Jahren, für die anderen EU-Staaten nach zehn.',
      source: sem,
    },
    {
      title: 'Deine AHV-Nummer',
      text: 'Sobald du eine Aufenthaltsbewilligung hast, bekommst du automatisch eine AHV-Nummer. Sie hat 13 Ziffern, beginnt mit 756, dem Ländercode der Schweiz, und bleibt ein Leben lang gleich. Du findest sie auf deiner Krankenversicherungskarte.',
      source: ahvNumber,
    },
    {
      title: 'Ein Haushalt, eine Abgabe',
      text: 'Bis auf wenige Ausnahmen bezahlt jeder Haushalt die Radio- und Fernsehabgabe, die Haushaltabgabe, ob mit oder ohne Gerät. Anmelden musst du dich nicht: Serafe erhält deine Daten aus dem Einwohnerregister und schickt die Rechnung. Alle volljährigen Personen im Haushalt haften solidarisch dafür.',
      source: fee,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('arrival-register', 'Bei der Gemeinde anmelden', 'star', [
      quiz('Du bist in eine neue Gemeinde gezogen. Wie lange hast du in der Regel Zeit, dich dort anzumelden?', '14 Tage', ['3 Monate', '1 Jahr'],
        'In der Regel meldest du dich innert 14 Tagen nach dem Umzug bei der neuen Wohngemeinde an. Die genauen Regeln findest du auf der Website deiner Gemeinde.',
        moving),
      fact('Wer für eine längere Stelle in die Schweiz zieht, darf zuerst arbeiten und sich später bei der Gemeinde anmelden.', false,
        'Melde dich vor dem ersten Arbeitstag an: Bevor du dich angemeldet und die Bewilligung beantragt hast, darfst du nicht arbeiten. Plan den Termin für deine ersten Tage ein.',
        working),
      quiz('Eine EU-Bürgerin meldet sich für eine neue Stelle an. Was muss sie vorweisen?', 'Eine gültige Identitätskarte oder einen Pass und eine schriftliche Bestätigung des Arbeitgebers', ['Einen Schweizer Kontoauszug und ein Empfehlungsschreiben', 'Einen Führerausweis und eine Stromrechnung'],
        'Bürgerinnen und Bürger der EU/EFTA zeigen eine gültige Identitätskarte oder einen Pass und eine schriftliche Einstellungserklärung des Arbeitgebers, etwa den Arbeitsvertrag mit Dauer der Anstellung und Arbeitspensum. Danach richtet sich, welche Bewilligung sie erhalten.',
        sem),
      quiz('Im Kanton Zürich: Was gilt, wenn du bei der Anmeldung noch keine Krankenversicherung hast?', 'Du reichst den Versicherungsnachweis innert drei Monaten nach', ['Du kannst dich erst anmelden, wenn du versichert bist', 'Das Amt meldet dich gleich bei einer Krankenkasse an'],
        'Im Kanton Zürich brauchst du für die Anmeldung einen Nachweis, dass du bei einer Krankenkasse versichert bist. Hast du noch keine, kannst du den Nachweis innerhalb von drei Monaten nachreichen. Andere Kantone regeln das teils anders.',
        zurichCanton),
      complete('In der Stadt Zürich melden sich Zugezogene aus dem Ausland persönlich an und vereinbaren vorgängig einen Termin.', 'Termin', ['Vorstellungsgespräch', 'Prüfung'],
        'Buch früh: Ist innert der 14 Tage kein Termin frei, nimm den nächstmöglichen und beantrage zusätzlich eine Fristverlängerung. Bei Familienanmeldungen kommen alle Familienmitglieder persönlich zum Termin.',
        zurichCity),
      terms([
        pair('Einwohnerkontrolle', 'Das Einwohnermeldeamt der Gemeinde'),
        pair('eUmzugCH', 'Den Umzug online melden'),
        pair('Wochenaufenthalt', 'Unter der Woche am Arbeitsort wohnen'),
        pair('Hund', 'Muss ebenfalls ab- und angemeldet werden'),
      ], 'Bei jedem Umzug meldest du dich bei der alten Gemeinde ab und bei der neuen an. In vielen Kantonen geht das online mit eUmzugCH, aber nicht für Personen mit Wochenaufenthalt. Und wer einen Hund hat, meldet auch ihn ab und an.', moving),
    ]),
    lesson('arrival-permits', 'Dein Ausweis', 'star', [
      quiz('Ein EU-Bürger beginnt hier eine unbefristete Stelle. Welchen Ausweis erhält er?', 'Ausweis B', ['Ausweis L', 'Ausweis G'],
        'Bei einer Anstellung ab einem Jahr oder unbefristet erhalten EU/EFTA-Staatsangehörige den Ausweis B, der fünf Jahre gilt. Bei kürzeren Verträgen gibt es den Ausweis L.',
        sem),
      terms([
        pair('Ausweis L', 'Kurzaufenthalt, für Stellen unter einem Jahr'),
        pair('Ausweis B', 'Aufenthalt, für Stellen ab einem Jahr'),
        pair('Ausweis C', 'Niederlassung, nach fünf oder zehn Jahren'),
        pair('Ausweis G', 'Grenzgängerinnen und Grenzgänger'),
      ], 'Für EU/EFTA-Staatsangehörige gelten diese Bewilligungen zugleich als Arbeitsbewilligung. Wer aus einem EU-15/EFTA-Staat kommt, etwa aus Deutschland oder Österreich, erhält den Ausweis C meist nach fünf Jahren; er gilt unbefristet, wird aber alle fünf Jahre kontrolliert.', sem),
      fact('Den Ausweis G erhält, wer im Ausland wohnt, in der Schweiz arbeitet und mindestens einmal pro Woche nach Hause zurückkehrt.', true,
        'Grenzgängerinnen und Grenzgänger wohnen in einem EU/EFTA-Staat und arbeiten in der Schweiz. Sie müssen mindestens einmal pro Woche an ihren Hauptwohnsitz im Ausland zurückkehren.',
        sem),
      quiz('Eine Schweizer Firma stellt eine Fachkraft von ausserhalb der EU/EFTA an. Wer beantragt die Arbeitsbewilligung?', 'Der künftige Arbeitgeber', ['Die Botschaft der Fachkraft', 'Die Fachkraft selbst, nach der Ankunft'],
        'Bei Staatsangehörigen von ausserhalb der EU/EFTA kümmert sich der künftige Arbeitgeber bei der kantonalen Migrations- und Arbeitsmarktbehörde um die Bewilligung, und die Zahl der Bewilligungen ist beschränkt. Je nach Staatsangehörigkeit braucht es zusätzlich ein Visum.',
        working),
      fact('Seit 2021 gelten für Britinnen und Briten, die in die Schweiz ziehen, die Regeln für Personen von ausserhalb der EU/EFTA.', true,
        'Seit dem 1. Januar 2021 sind Staatsangehörige des Vereinigten Königreichs keine EU-Bürger mehr; für sie gelten die Kontingente und Regeln für Drittstaaten. Wer schon vor 2021 ein Aufenthaltsrecht in der Schweiz hatte, behält seine erworbenen Rechte.',
        working),
      complete('Alle ausländischen Staatsangehörigen, die länger als drei Monate in der Schweiz bleiben, brauchen eine Bewilligung.', 'drei Monate', ['zwei Wochen', 'ein Jahr'],
        'Welche Bewilligung du brauchst, hängt von deiner Staatsangehörigkeit sowie vom Grund und von der Dauer deines Aufenthalts ab. Auskunft gibt die kantonale Migrationsbehörde, das Migrationsamt.',
        permits),
    ]),
    lesson('arrival-numbers', 'AHV-Nummer und Haushaltabgabe', 'star', [
      quiz('Wo findest du deine AHV-Nummer?', 'Auf deiner Schweizer Krankenversicherungskarte', ['In deinem Pass', 'In deinem Mietvertrag'],
        'Deine AHV-Nummer steht auf deiner Krankenversicherungskarte. Wer angestellt ist, kann sie auch beim Arbeitgeber erfragen.',
        oasi),
      complete('Jede AHV-Nummer beginnt mit 756.', '756', ['041', '100'],
        '756 ist der Ländercode der Schweiz. Danach folgen zufällig erzeugte Ziffern: Die Nummer ist anonym und verrät nichts über dich.',
        ahvNumber),
      fact('Deine AHV-Nummer ändert sich, wenn du heiratest.', false,
        'Die AHV-Nummer gilt ein Leben lang und ändert sich auch bei Heirat oder Scheidung nicht. Selbst wenn du die Schweiz verlässt, bleibt sie gültig.',
        oasi),
      quiz('Du bist in deine erste Wohnung gezogen. Wie meldest du dich für die Radio- und Fernsehabgabe an?', 'Gar nicht: Serafe schickt die Rechnung automatisch', ['Du meldest dich innert 14 Tagen bei Serafe', 'Nur wenn du einen Fernseher hast'],
        'Jeder Haushalt erhält automatisch eine Rechnung von Serafe, gestützt auf die Einwohnerregister. Achte nur darauf, dass deine Gemeinde deine richtige Adresse hat.',
        fee),
      fact('Ein Haushalt ohne Fernseher und Radio muss keine Haushaltabgabe bezahlen.', false,
        'Die Abgabe gilt pro Haushalt, unabhängig von den Geräten. Die Möglichkeit, sich ohne Empfangsgerät befreien zu lassen, endete am 31. Dezember 2023.',
        fee),
      quiz('Wer bezahlt in einer WG die Radio- und Fernsehabgabe?', 'Alle Erwachsenen im Haushalt gemeinsam', ['Jede erwachsene Person eine volle Abgabe', 'Nur wer den Mietvertrag unterschrieben hat'],
        'Pro Haushalt gibt es eine Abgabe, und alle volljährigen Personen haften solidarisch dafür. Auf der Rechnung stehen sie alle.',
        fee),
    ]),
    lesson('arrival-moving', 'Zügeln', 'book', [
      situation('story', [
        'Priya wohnt in Winterthur und findet eine neue Wohnung in Uster, im selben Kanton.',
        'Eine Woche vor dem Zügeltag meldet sie sich in Winterthur ab.',
        'Sie zieht am 1. Juni um und meldet sich am 10. Juni in Uster an.',
      ], 'Hat Priya alles richtig gemacht?', 'Ja: Sie hat sich abgemeldet und innert 14 Tagen angemeldet', ['Nein: Sie hätte ihre Adresse in Winterthur ein Jahr behalten müssen', 'Nein: Innerhalb eines Kantons braucht es keine Formalitäten'],
      'Zügeln heisst umziehen. Wer zügelt, meldet sich bei der alten Gemeinde ab und bei der neuen an, in der Regel innert 14 Tagen; in vielen Kantonen geht beides online mit eUmzugCH.',
      moving),
      quiz('Eine EU-Bürgerin mit Ausweis B zieht in einen anderen Kanton. Was passiert mit ihrem Ausweis?', 'Er bleibt gültig; nach der Anmeldung wird die neue Adresse eingetragen', ['Er verfällt, und sie muss ein neues Gesuch stellen', 'Sie muss ausreisen und neu einreisen'],
        'EU/EFTA-Bewilligungen gelten in der ganzen Schweiz. Melde dich bei der neuen Gemeinde an und zeig deinen Ausweis, damit die neue Adresse eingetragen wird.',
        sem),
      quiz('Du ziehst innerhalb derselben Gemeinde in eine neue Wohnung. Was tust du?', 'Der Einwohnerkontrolle die neue Adresse melden', ['Nichts: Die Post informiert die Gemeinde', 'Ausreisen und dich neu anmelden'],
        'Ziehst du innerhalb derselben Gemeinde um, teilst du der Einwohnerkontrolle einfach deine neue Adresse mit. Ziehst du in eine andere Gemeinde, meldest du dich bei der alten ab und bei der neuen an.',
        moving),
      fact('Wer mit dem eigenen Auto in einen anderen Kanton zieht, muss das Strassenverkehrsamt des neuen Kantons informieren.', true,
        'Wer ein Fahrzeug besitzt, informiert das Strassenverkehrsamt des neuen Wohnkantons. Und wer einen Hund hat, meldet ihn bei der alten Gemeinde ab.',
        checklist),
      quiz('Wem solltest du deine neue Adresse sonst noch mitteilen?', 'Bank, Arbeitgeber, Versicherungen und Arztpraxis', ['Niemandem: Die Gemeinde informiert alle', 'Nur Serafe'],
        'Bank, Arbeitgeber, Krankenkasse, Versicherungen, Ärztin oder Arzt und weitere informierst du selbst. Bei der Post kannst du deine Briefe eine Zeit lang nachsenden lassen.',
        checklist),
      fact('Für einen Umzug hast du in der Regel Anrecht auf einen freien Tag.', true,
        'Für den Zügeltag steht dir in der Regel ein freier Tag zu; wenn du weit weg zügelst, bekommst du unter Umständen länger frei. Sprich das früh mit deinem Arbeitgeber ab.',
        checklist),
    ]),
    lesson('arrival-phone', 'Handy, Bank und Öffnungszeiten', 'talk', [
      situation('dialogue', [
        'Du kaufst in einem Handygeschäft eine Prepaid-SIM-Karte.',
        'Verkäuferin: Gern! Für die gesetzlich vorgeschriebene Registrierung brauche ich einen amtlichen Ausweis.',
      ], 'Was antwortest du am besten?', 'Hier ist mein Pass.', ['Hier ist mein Führerausweis.', 'Geht es nicht auch bar und ohne Ausweis?'],
      'Prepaid-SIM-Karten müssen mit einem amtlichen Ausweis registriert werden: Pass, Identitätskarte oder ein Schweizer Ausweis L, B, C oder G. Den Führerausweis, also den Führerschein, akzeptiert man dafür nicht.',
      prepaid),
      quiz('Wie viele grosse Mobilfunkanbieter haben in der Schweiz ein eigenes Netz?', 'Drei: Salt, Sunrise und Swisscom', ['Einer, vom Staat betrieben', 'Mehr als zwanzig'],
        'Es gibt drei grosse Anbieter mit eigenem Netz und dazu weitere Tarifanbieter; die Preise sind sehr unterschiedlich. Vergleiche die Angebote, bevor du einen Vertrag abschliesst.',
        zurichCanton),
      quiz('Welches Institut muss Menschen mit Wohnsitz in der Schweiz von Gesetzes wegen ein Zahlungskonto anbieten?', 'PostFinance', ['Jede Schweizer Bank', 'Die Schweizerische Nationalbank'],
        'PostFinance muss Personen mit Wohnsitz in der Schweiz ein Zahlungsverkehrskonto anbieten und darf sie nur unter bestimmten Bedingungen ausschliessen. Das Mindestangebot umfasst Überweisungen, Bareinzahlungen und Bargeldbezüge.',
        payments),
      fact('Jede Schweizer Bank muss für alle, die in der Schweiz wohnen, ein Konto eröffnen.', false,
        'Es gilt die Vertragsfreiheit: Jede Bank entscheidet selbst, ob sie dich als Kundin oder Kunden aufnimmt. Sagen mehrere Banken Nein, versuch es bei PostFinance, die einen Grundversorgungsauftrag hat.',
        ombudsman),
      quiz('Es ist Dienstag, 12.15 Uhr. Hat ein öffentliches Amt im Kanton Zürich offen?', 'Wahrscheinlich nicht: Ämter schliessen meist von 12 bis 13.30 Uhr', ['Ja: Ämter schliessen über Mittag nie', 'Nur wenn du am Vortag anrufst'],
        'Öffentliche Ämter sind in der Regel Montag bis Freitag von 8 bis 12 Uhr und von 13.30 bis 17 Uhr offen. Prüf die genauen Öffnungszeiten und ob es eine Voranmeldung braucht, und rechne mit Wartezeiten.',
        zurichCanton),
      fact('Im Kanton Zürich sind die meisten Läden am Sonntag geschlossen.', true,
        'Fast alle Läden sind Montag bis Samstag tagsüber offen, am Sonntag und an den meisten Feiertagen aber geschlossen. Plan deinen Grosseinkauf also für den Samstag.',
        zurichCanton),
    ]),
    lesson('arrival-review', 'Alles eingerichtet', 'trophy', [
      complete('In der Regel musst du dich innert 14 Tagen nach dem Umzug bei der neuen Gemeinde anmelden.', '14 Tagen', ['3 Monaten', '48 Stunden'],
        'Das geht am Schalter oder in vielen Kantonen online mit eUmzugCH. Wenn du eine Gemeinde verlässt, meldest du dich dort ab.',
        moving),
      quiz('Dein Arbeitsvertrag läuft acht Monate. Welchen Ausweis erhältst du als EU-Bürgerin oder EU-Bürger?', 'Ausweis L', ['Ausweis B', 'Ausweis C'],
        'Verträge unter einem Jahr führen zum Ausweis L, der Kurzaufenthaltsbewilligung. Er gilt so lange wie der Arbeitsvertrag.',
        sem),
      situation('story', [
        'Tom, ein amerikanischer Ingenieur, hat eine Stelle bei einer Firma in Basel.',
        'Sein Arbeitgeber hat die Arbeitsbewilligung beantragt, und sie wurde erteilt.',
        'Tom reist am 1. März ein und soll am 10. März anfangen.',
      ], 'Was muss Tom vor dem 10. März tun?', 'Sich bei seiner Gemeinde anmelden', ['Nichts: Sein Arbeitgeber hat alles erledigt', 'Am Flughafen einen EU/EFTA-Ausweis beantragen'],
      'Wer nicht aus der EU/EFTA kommt, meldet sich innert 14 Tagen nach der Ankunft bei der Einwohnerkontrolle an und darf vorher nicht arbeiten. Die erteilte Arbeitsbewilligung ersetzt die Anmeldung nicht.',
      working),
      fact('Deine AHV-Nummer steht auf deiner Krankenversicherungskarte.', true,
        'Schau auf deine Krankenversicherungskarte oder frag deinen Arbeitgeber. Die Nummer bleibt ein Leben lang gleich.',
        oasi),
      terms([
        pair('Kurzaufenthaltsbewilligung', 'Bis ein Jahr'),
        pair('Aufenthaltsbewilligung', 'Befristet'),
        pair('Niederlassungsbewilligung', 'Unbefristet'),
        pair('Migrationsamt', 'Erteilt die Bewilligungen'),
      ], 'So unterscheidet der Kanton Zürich die Bewilligungen: kurz, befristet oder unbefristet. Erteilt werden sie vom kantonalen Migrationsamt; welche Unterlagen und Gebühren für dich gelten, sagt dir das Einwohnermeldeamt.', zurichWelcome),
      quiz('Wer schickt die Rechnung für die Radio- und Fernsehabgabe?', 'Serafe', ['Deine Gemeinde', 'Die Post'],
        'Serafe erhebt die Haushaltabgabe und erhält deine Daten von den Einwohnerdiensten der Gemeinden. Sind auf der Rechnung deine Personendaten, die Adresse oder die Zusammensetzung des Haushalts falsch, meldest du dich darum bei der Einwohnerkontrolle deiner Gemeinde, nicht bei Serafe.',
        serafe),
    ]),
  ],
}
