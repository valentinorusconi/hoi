import { retry, say } from '../author'
import type { Pair, Scenario, Turn } from '../types'

// On the phone with a doctor's practice: book an appointment about a cough, or ask to join as a new patient.

/** Other ways to accept a slot like "Dienstag um 9.30 Uhr": the day alone, the time with or without "Uhr". */
function slotVariants(slot: string) {
  const [day, time] = slot.split(' um ')
  const variants = [slot, `Am ${slot}`, day, `Am ${day}`, `Den ${day}`, `${day} passt`, `${day} passt mir`, `Am ${day} passt es mir`,
    `${day} ist gut`, `Ich nehme ${day}`, `Ich nehme den ${day}`, `Ich nehme den Termin am ${day}`, `Gern am ${day}`, `Gerne am ${day}`,
    `${slot} passt`, `${slot} passt mir`]
  for (const t of new Set([time, time.replace(/ Uhr$/, '')])) variants.push(`${day} um ${t}`, `Am ${day} um ${t}`, `Um ${t}`, t)
  return [...new Set(variants)]
}

function appointment(phrase: string, meaning: string, [first, second]: [string, string]): Turn {
  const booked = (slot: string): Pair => ({
    phrase: `Also am ${slot}. Bitte bringen Sie Ihre Versichertenkarte mit. Auf Wiederhören!`,
    meaning: 'Dein Termin ist gebucht: Nimm die Versichertenkarte deiner Krankenkasse mit.',
  })
  return {
    phrase: `${phrase} Wir hätten am ${first} oder am ${second} etwas frei. Was passt Ihnen?`,
    meaning: `${meaning} Die Praxisassistentin bietet dir zwei Termine an.`,
    task: `Wähl den Termin am ${first} oder am ${second}.`,
    hint: 'Nenn einfach den Tag oder die Uhrzeit, die dir passt.',
    options: [
      say('first', `Am ${first}, bitte.`, `Du nimmst den Termin am ${first}.`, booked(first), ...slotVariants(first)),
      say('second', `Am ${second} passt es mir.`, `Du nimmst den Termin am ${second}.`, booked(second), ...slotVariants(second)),
      retry('Könnte ich stattdessen am Sonntagmorgen kommen?', 'Du fragst nach einem Termin am Sonntag.',
        'Die meisten Praxen sind am Wochenende geschlossen. Brauchst du ausserhalb der Öffnungszeiten dringend ärztliche Hilfe, sind Notfalldienste und kantonale Notfallnummern für dich da.'),
    ],
  }
}

function today(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Können Sie heute um 11.30 Uhr oder um 16 Uhr kommen?`,
    meaning: `${meaning} Wegen des Fiebers bietet dir die Praxis noch heute einen Termin an.`,
    task: 'Wähl den späten Vormittag oder den Nachmittag.',
    hint: 'Sag die Uhrzeit, die dir passt: 11.30 Uhr oder 16 Uhr.',
    options: [
      say('morning', 'Um 11.30 Uhr, bitte.', 'Du nimmst den Termin um 11.30 Uhr.',
        {
          phrase: 'Dann bis um 11.30 Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. Gute Besserung!',
          meaning: 'Dein Termin ist heute um 11.30 Uhr.',
        },
        '11.30 Uhr', '11.30', 'Um 11.30', 'Um halb zwölf', 'Halb zwölf', '11.30 Uhr passt', '11.30 Uhr passt mir', 'Ich komme um 11.30 Uhr',
        'Am Vormittag', 'Heute Vormittag', 'Vormittags', 'Der Vormittag', 'Den Termin am Vormittag'),
      retry('Vielleicht komme ich zehn Minuten zu spät, das ist doch okay?', 'Du planst, etwas zu spät zu kommen.',
        'Pünktlichkeit ist hier wichtig: Sei pünktlich, und ruf vorher an, wenn du mehr als fünf Minuten zu spät kommst.'),
      say('afternoon', 'Um 16 Uhr, bitte.', 'Du nimmst den Termin um 16 Uhr.',
        {
          phrase: 'Dann bis um 16 Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. Gute Besserung!',
          meaning: 'Dein Termin ist heute um 16 Uhr.',
        },
        '16 Uhr', '16', 'Um 16', '16.00 Uhr', 'Um 16.00 Uhr', 'Um vier', 'Um vier Uhr', '16 Uhr passt', '16 Uhr passt mir', 'Ich komme um 16 Uhr',
        'Am Nachmittag', 'Heute Nachmittag', 'Nachmittags', 'Der Nachmittag', 'Den Termin am Nachmittag'),
    ],
  }
}

export const doctor: Scenario = {
  id: 'doctor', icon: 'doctor', title: 'Anruf in der Arztpraxis', goal: 'Einen Termin in einer Praxis vereinbaren', length: 3,
  turns: {
    start: {
      phrase: 'Praxis Dr. Keller, Grüezi. Was kann ich für Sie tun?',
      meaning: 'Die medizinische Praxisassistentin nimmt ab, grüsst mit «Grüezi», dem höflichen Gruss in der Deutschschweiz, und fragt, was du brauchst.',
      task: 'Bitte um einen Termin wegen deines Hustens, oder frag, ob die Praxis neue Patientinnen und Patienten aufnimmt.',
      hint: 'Sag, dass du einen Termin möchtest und warum – oder dass du neu hier bist und eine Hausarztpraxis suchst.',
      options: [
        say('cough', 'Ich hätte gern einen Termin. Ich habe seit einer Woche starken Husten.', 'Du bittest wegen deines Hustens um einen Termin.', 'symptoms',
          'Ich hätte gern einen Termin', 'Ich hätte gerne einen Termin', 'Ich möchte einen Termin', 'Ich möchte einen Termin vereinbaren',
          'Ich möchte einen Termin abmachen', 'Ich brauche einen Termin', 'Kann ich einen Termin haben', 'Könnte ich einen Termin bekommen',
          'Ich habe starken Husten', 'Ich habe seit einer Woche starken Husten', 'Ich habe Husten', 'Ich hätte gern einen Termin wegen meines Hustens',
          'Einen Termin', 'Einen Termin wegen Husten'),
        say('newPatient', 'Ich bin neu hier. Nimmt Dr. Keller noch neue Patienten auf?', 'Du fragst, ob die Praxis neue Patientinnen und Patienten aufnimmt.',
          'newPatient',
          'Nehmen Sie neue Patienten auf', 'Nehmen Sie noch neue Patienten auf', 'Nehmen Sie neue Patientinnen und Patienten auf',
          'Nimmt Dr. Keller neue Patienten auf', 'Nimmt Dr. Keller noch neue Patienten auf', 'Ich suche eine Hausärztin', 'Ich suche einen Hausarzt',
          'Ich brauche eine Hausärztin', 'Ich brauche einen Hausarzt', 'Ich suche eine Hausarztpraxis', 'Ich bin neu hier und suche eine Hausarztpraxis',
          'Kann ich bei Ihnen Patientin werden', 'Kann ich bei Ihnen Patient werden', 'Ich bin neu hier'),
        retry('Mein Nachbar ist zusammengebrochen und atmet nicht mehr!', 'Du meldest einen lebensbedrohlichen Notfall.',
          'Das ist ein lebensbedrohlicher Notfall: Leg auf und ruf sofort die 144 an. Eine Arztpraxis ist für Probleme da, die bis zu einem Termin warten können.'),
      ],
    },
    symptoms: {
      phrase: 'Das tut mir leid. Haben Sie auch Fieber oder Atemnot?',
      meaning: 'Die Praxisassistentin klärt ab, wie dringend es ist.',
      task: 'Sag, ob du Fieber hast oder ob es nur der Husten ist.',
      hint: 'Mit Fieber ist es dringender. Ist es nur der Husten, sag, dass es ein paar Tage warten kann.',
      options: [
        say('fever', 'Ja, ich habe seit gestern Fieber.', 'Du sagst, dass du auch Fieber hast.', 'today',
          'Ja ich habe Fieber', 'Ich habe Fieber', 'Ich habe seit gestern Fieber', 'Ja ich habe auch Fieber', 'Ich habe auch Fieber', 'Ja Fieber',
          'Fieber', 'Ja seit gestern', 'Ja seit gestern Fieber', 'Ja leider Fieber'),
        retry('Dann gehe ich lieber auf die Notfallstation im Spital.', 'Du überlegst, ins Spital zu gehen.',
          'Die Notfallstation im Spital ist für schwere Notfälle da. Bei Husten ist die Arztpraxis die richtige erste Anlaufstelle.'),
        say('noFever', 'Nein, nur der Husten. Es kann ein paar Tage warten.', 'Du sagst, dass es nicht dringend ist.', 'laterCough',
          'Nein nur der Husten', 'Nur der Husten', 'Nur Husten', 'Nein nur Husten', 'Nein', 'Kein Fieber', 'Nein kein Fieber', 'Es kann warten',
          'Es kann ein paar Tage warten', 'Es ist nicht dringend', 'Nein es ist nicht dringend'),
      ],
    },
    newPatient: {
      phrase: 'Ja, wir nehmen Sie gern auf. Sind Sie im Standardmodell oder in einem Hausarztmodell versichert?',
      meaning: 'Die Praxis nimmt dich auf und fragt nach dem Versicherungsmodell deiner Krankenkasse.',
      task: 'Sag, welches Versicherungsmodell du hast.',
      hint: 'Im Standardmodell wählst du deine Ärztin oder deinen Arzt frei. Im Hausarztmodell ist deine gewählte Praxis immer die erste Anlaufstelle.',
      options: [
        say('standard', 'Im Standardmodell, mit freier Arztwahl.', 'Du hast das Standardmodell.', 'laterStandard',
          'Im Standardmodell', 'Standardmodell', 'Standard', 'Das Standardmodell', 'Ich habe das Standardmodell', 'Ich bin im Standardmodell',
          'Freie Arztwahl', 'Mit freier Arztwahl', 'Ich habe freie Arztwahl'),
        say('gp', 'In einem Hausarztmodell – und ich möchte Sie als meine Hausarztpraxis wählen.', 'Du bist im Hausarztmodell und wählst diese Praxis.',
          'laterGp',
          'In einem Hausarztmodell', 'Im Hausarztmodell', 'Hausarztmodell', 'Das Hausarztmodell', 'Ein Hausarztmodell', 'Ich habe ein Hausarztmodell',
          'Ich bin im Hausarztmodell', 'Hausarzt', 'Ich möchte Sie als meine Hausarztpraxis wählen', 'Sie sollen meine Hausarztpraxis sein'),
        retry('Kann ich bei Ihnen auch die Zähne kontrollieren lassen?', 'Du fragst nach einer Zahnkontrolle.',
          'Für die Zähne ist eine Zahnarztpraxis zuständig, nicht die Arztpraxis. Und denk daran: Die Grundversicherung zahlt Zahnbehandlungen in der Regel nicht.'),
      ],
    },
    today: today('Dann sollte Dr. Keller Sie heute noch sehen.', 'Die Praxisassistentin möchte, dass Dr. Keller dich bald untersucht.'),
    laterCough: appointment('Dann suchen wir einen Termin in den nächsten Tagen.', 'Es ist nicht dringend.', ['Dienstag um 9.30 Uhr', 'Donnerstag um 14 Uhr']),
    laterStandard: appointment('Willkommen in unserer Praxis!', 'Die Praxis heisst dich willkommen.', ['Montag um 10 Uhr', 'Mittwoch um 15 Uhr']),
    laterGp: appointment('Willkommen! Dann sind wir ab jetzt Ihre erste Anlaufstelle.', 'Im Hausarztmodell ist diese Praxis jetzt deine erste Anlaufstelle.',
      ['Montag um 10 Uhr', 'Mittwoch um 15 Uhr']),
  },
}

// At the SBB counter: buy a half-fare travelcard (Halbtax) or a ticket (Billett) to Bern.

function anythingElse(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Darf es sonst noch etwas sein?`, meaning,
    task: 'Sag, dass das alles ist, oder frag, ob du Billette auch in der App kaufen kannst.',
    hint: 'Billette kannst du auch in der App SBB Mobile kaufen – immer vor der Abfahrt.',
    options: [
      say('done', 'Nein, das ist alles, danke.', 'Du bist am Schalter fertig.',
        { phrase: 'Gern geschehen. Gute Reise!', meaning: 'Die Mitarbeiterin wünscht dir eine gute Reise.' },
        'Das ist alles', 'Nein', 'Nein das ist alles', 'Nichts mehr', 'Nein nichts mehr', 'Sonst nichts', 'Nein sonst nichts', 'Das wärs',
        'Nein das wärs', 'Alles gut', 'Merci das ist alles', 'Danke das ist alles'),
      say('app', 'Kann ich das nächste Billett in der App kaufen?', 'Du fragst nach der App SBB Mobile.',
        {
          phrase: 'Ja, in SBB Mobile geht das mit wenigen Klicks. Kaufen Sie es einfach vor der Abfahrt. Gute Reise!',
          meaning: 'Ein Billett aus der App gilt nur, wenn du es vor der Abfahrt kaufst.',
        },
        'Kann ich Billette in der App kaufen', 'Kann ich ein Billett in der App kaufen', 'Kann ich das Billett in der App kaufen',
        'Kann ich Billette auf dem Handy kaufen', 'Kann ich Billette in SBB Mobile kaufen', 'Kann ich nächstes Mal die App nehmen',
        'Kann ich die App benutzen', 'Kann ich die App SBB Mobile nutzen', 'Verkauft die App auch Billette', 'Gibt es Billette auch in der App',
        'Kann ich Tickets in der App kaufen', 'Kann ich das nächste Ticket in der App kaufen'),
      retry('Nächstes Mal nehme ich mein Velo mit – Velos fahren gratis, oder?', 'Du denkst, Velos fahren gratis mit.',
        'Ein Velo braucht ein eigenes Billett, zum Beispiel eine Velo-Tageskarte, und du lädst es selbst ein und aus. Vom 21. März bis 31. Oktober brauchst du in InterCity-Zügen zusätzlich eine Veloplatzreservierung.'),
    ],
  }
}

export const ticket: Scenario = {
  id: 'ticket', icon: 'station', title: 'Am SBB-Schalter', goal: 'Ein Halbtax oder ein Billett kaufen', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Was kann ich für Sie tun?', meaning: 'Die Mitarbeiterin am SBB-Schalter grüsst dich mit «Grüezi».',
      task: 'Verlang ein Halbtax oder ein Billett nach Bern.',
      hint: 'Das Halbtax halbiert ein Jahr lang die meisten Fahrpreise; nimm einen amtlichen Ausweis mit, denn beim Kauf wird deine Identität geprüft. Für eine einzelne Fahrt verlangst du ein Billett.',
      options: [
        say('halfFare', 'Ich hätte gern ein Halbtax, bitte.', 'Du verlangst ein Halbtax.', 'halfFare',
          'Ein Halbtax', 'Halbtax', 'Das Halbtax', 'Ein Halbtax-Abo', 'Halbtax-Abo', 'Ein Halbtaxabo', 'Halbtaxabo', 'Ich hätte gerne ein Halbtax',
          'Ich hätte gern ein Halbtax-Abo', 'Ich möchte ein Halbtax', 'Ich möchte ein Halbtax kaufen', 'Ich möchte gern ein Halbtax',
          'Ich brauche ein Halbtax', 'Ich will ein Halbtax', 'Kann ich ein Halbtax kaufen', 'Ich möchte ein Halbtax-Abo'),
        retry('Ich kaufe das Billett dann im Zug beim Schaffner.', 'Du willst im Zug bezahlen.',
          'In Schweizer Zügen werden keine Billette verkauft: Du brauchst vor der Abfahrt ein gültiges Billett, sonst zahlst du zusätzlich zum Fahrpreis einen Zuschlag.'),
        say('bern', 'Ein Billett nach Bern, bitte.', 'Du verlangst ein Billett nach Bern.', 'bern',
          'Ein Billett nach Bern', 'Billett nach Bern', 'Nach Bern', 'Bern', 'Einmal Bern', 'Einmal nach Bern', 'Ich hätte gern ein Billett nach Bern',
          'Ich möchte ein Billett nach Bern', 'Ich brauche ein Billett nach Bern', 'Ich möchte nach Bern', 'Eine Fahrkarte nach Bern',
          'Fahrkarte nach Bern', 'Ich hätte gern eine Fahrkarte nach Bern', 'Ein Ticket nach Bern', 'Ticket nach Bern'),
      ],
    },
    halfFare: {
      phrase: 'Gern. Es halbiert ein Jahr lang die meisten Fahrpreise und verlängert sich automatisch, wenn Sie nicht kündigen. Möchten Sie es auf der SwissPass-Karte oder in der App?',
      meaning: 'Dein Abo wird auf dem SwissPass gespeichert: auf einer Karte oder in SwissPass Mobile in der App.',
      task: 'Wähl die Karte oder die App.',
      hint: '«Auf der Karte» heisst, du bekommst eine SwissPass-Karte; «in der App» zeigt das Abo in SBB Mobile an.',
      options: [
        say('card', 'Auf der Karte, bitte.', 'Du möchtest eine SwissPass-Karte.', 'card',
          'Auf der Karte', 'Auf einer Karte', 'Karte', 'Die Karte', 'Eine Karte', 'Als Karte', 'Mit Karte', 'Lieber auf der Karte', 'Auf der SwissPass-Karte',
          'SwissPass-Karte', 'Die SwissPass-Karte', 'Eine SwissPass-Karte'),
        retry('Super, dann brauche ich gar keine Billette mehr.', 'Du denkst, das Abo deckt jede Fahrt.',
          'Das wäre das GA. Mit dem Halbtax kaufst du weiterhin für jede Fahrt ein Billett – nur günstiger.'),
        say('app', 'In der App, bitte.', 'Du möchtest es auf dem Handy.', 'app',
          'In der App', 'App', 'Die App', 'Auf der App', 'Lieber in der App', 'Auf dem Handy', 'Aufs Handy', 'Im Handy', 'Auf dem Smartphone',
          'In SBB Mobile', 'In der SBB Mobile App', 'SwissPass Mobile', 'Digital'),
      ],
    },
    bern: {
      phrase: 'Gern. Einfach oder retour?', meaning: '«Einfach» ist nur die Hinfahrt, «retour» heisst hin und zurück am selben Tag.',
      task: 'Sag, ob du heute zurückfährst.',
      hint: 'Ein Billett gilt am gewählten Tag bis 5 Uhr am nächsten Morgen.',
      options: [
        say('single', 'Einfach, bitte.', 'Du fährst nur hin.', 'single',
          'Einfach', 'Einmal einfach', 'Nur einfach', 'Einfach nach Bern', 'Einfache Fahrt', 'Eine einfache Fahrt', 'Ein einfaches Billett', 'Nur hin',
          'Nur die Hinfahrt', 'Hinfahrt'),
        retry('Retour, bitte. Ich komme nächste Woche zurück.', 'Du willst eine Woche später zurückfahren.',
          'Ein Retourbillett gilt nur an einem Tag, bis 5 Uhr am nächsten Morgen. Fährst du erst nächste Woche zurück, kaufst du zwei einfache Billette.'),
        say('return', 'Retour, bitte. Ich fahre heute Abend zurück.', 'Du fährst heute hin und zurück.', 'return',
          'Retour', 'Ein Retour', 'Retourbillett', 'Ein Retourbillett', 'Hin und zurück', 'Einmal hin und zurück', 'Hin und retour',
          'Ich fahre heute Abend zurück', 'Ich fahre heute zurück', 'Ich komme heute zurück', 'Retour ich fahre heute zurück',
          'Hin und zurück ich fahre heute Abend zurück'),
      ],
    },
    card: anythingElse('Erledigt! Die SwissPass-Karte schicken wir Ihnen per Post.', 'Dein Halbtax ist auf dem SwissPass, und die Karte kommt per Post.'),
    app: anythingElse('Erledigt! Melden Sie sich in SBB Mobile mit Ihrem SwissPass-Login an, dann können Sie das Halbtax bei der Kontrolle vorweisen.',
      'Dein Abo ist auf deinem Handy, in SwissPass Mobile.'),
    single: anythingElse('Hier ist Ihr einfaches Billett nach Bern.', 'Dein Billett gilt am gewählten Tag.'),
    return: anythingElse('Hier ist Ihr Retourbillett nach Bern, gültig für heute.', 'Fahr vor 5 Uhr morgen früh zurück.'),
  },
}

// At the post office: pay a paper QR-bill, or collect a parcel with the collection slip (Abholungseinladung).

const paid = (phrase: string, meaning: string): Pair => ({ phrase, meaning })

function payment(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Das macht CHF 84.50. Bar oder mit Karte?`, meaning,
    task: 'Wähl, wie du bezahlst.',
    hint: 'Viele Filialen nehmen Bargeld und Debitkarten; unter «Standorte» auf post.ch siehst du, was deine Filiale akzeptiert.',
    options: [
      say('cash', 'Bar, bitte.', 'Du zahlst mit Bargeld.',
        paid('Hier sind Ihr Rückgeld und Ihre Quittung. Einen schönen Tag!', 'Bewahr die Quittung als Beleg auf, dass du bezahlt hast.'),
        'Bar', 'In bar', 'Mit Bargeld', 'Bargeld', 'Ich zahle bar', 'Ich bezahle bar', 'Ich zahle in bar', 'Barzahlung'),
      retry('Die Quittung können Sie behalten, die brauche ich nicht.', 'Du willst die Quittung nicht.',
        'Behalte die Quittung: Sie bestätigt, dass du die Rechnung bezahlt hast, falls der Absender nachfragt.'),
      say('card', 'Mit Karte, bitte.', 'Du zahlst mit deiner Debitkarte.',
        paid('Erledigt! Hier ist Ihre Quittung. Einen schönen Tag!', 'Bewahr die Quittung als Beleg auf, dass du bezahlt hast.'),
        'Mit Karte', 'Karte', 'Mit der Karte', 'Mit meiner Karte', 'Debitkarte', 'Mit Debitkarte', 'Mit der Debitkarte', 'Ich zahle mit Karte',
        'Ich bezahle mit Karte', 'Mit der Bankkarte', 'Mit EC-Karte', 'PostFinance Card', 'Mit der PostFinance Card'),
    ],
  }
}

function identity(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Es ist ein Signature-Paket, darum brauche ich einen Ausweis.`, meaning,
    task: 'Zeig einen amtlichen Ausweis mit Foto.',
    hint: 'Gültig sind zum Beispiel Reisepass, Identitätskarte, Schweizer Führerausweis oder Ausländerausweis.',
    options: [
      say('permit', 'Hier ist mein Ausländerausweis.', 'Du zeigst deinen Ausländerausweis.',
        paid('Danke. Hier ist Ihr Paket – einen schönen Tag!', 'Ausländerausweis und Identitätskarte gelten als amtliche Ausweise mit Foto.'),
        'Mein Ausländerausweis', 'Ausländerausweis', 'Hier ist mein Ausweis', 'Mein Ausweis', 'Hier ist meine Aufenthaltsbewilligung',
        'Meine Aufenthaltsbewilligung', 'Hier ist mein Ausweis B', 'Mein Ausweis B', 'Hier ist meine Identitätskarte', 'Meine Identitätskarte',
        'Hier ist meine ID', 'Meine ID', 'Hier ist mein Personalausweis', 'Mein Personalausweis'),
      say('passport', 'Hier ist mein Pass.', 'Du zeigst deinen Pass.',
        paid('Danke, das passt. Hier ist Ihr Paket!', 'Ein Pass ist ein gültiger amtlicher Ausweis mit Foto.'),
        'Mein Pass', 'Pass', 'Hier ist mein Reisepass', 'Mein Reisepass', 'Reisepass', 'Klar hier ist mein Pass', 'Natürlich hier ist mein Pass',
        'Gern hier ist mein Pass'),
      retry('Hier ist meine Krankenversicherungskarte.', 'Du zeigst die Karte deiner Krankenkasse.',
        'Das ist kein amtlicher Ausweis. Zeig einen Ausweis mit Foto: Reisepass, Identitätskarte, Schweizer Führerausweis oder Ausländerausweis.'),
    ],
  }
}

export const post: Scenario = {
  id: 'post', icon: 'shop', title: 'Auf der Post', goal: 'Eine Rechnung bezahlen oder ein Paket abholen', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Was kann ich für Sie tun?', meaning: 'Die Mitarbeiterin am Postschalter grüsst dich mit «Grüezi».',
      task: 'Bezahl deine Rechnung oder hol dein Paket ab.',
      hint: 'Am Schalter bezahlst du QR-Rechnungen auf Papier. Für ein Paket bringst du die Abholungseinladung oder den QR-Code in der Post-App mit.',
      options: [
        say('bill', 'Ich möchte diese Rechnung bezahlen, bitte.', 'Du gibst eine QR-Rechnung auf Papier ab.', 'bill',
          'Ich möchte diese Rechnung bezahlen', 'Ich möchte eine Rechnung bezahlen', 'Ich will diese Rechnung bezahlen', 'Ich muss diese Rechnung bezahlen',
          'Ich muss eine Rechnung bezahlen', 'Diese Rechnung bezahlen', 'Eine Rechnung bezahlen', 'Kann ich diese Rechnung bezahlen',
          'Kann ich hier eine Rechnung bezahlen', 'Ich möchte diese QR-Rechnung bezahlen', 'Ich möchte etwas einzahlen', 'Ich möchte eine Einzahlung machen',
          'Eine Einzahlung'),
        retry('Kann ich diese Rechnung bezahlen? Sie ist auf meinem Handy.', 'Du zeigst eine PDF-Rechnung auf dem Handy.',
          'Am Schalter brauchst du die Rechnung auf Papier, mit Zahlteil und Empfangsschein. Eine Rechnung auf dem Handy bezahlst du am einfachsten in deiner Banking-App: einfach den QR-Code scannen.'),
        say('parcel', 'Ich möchte ein Paket abholen.', 'Du willst ein Paket abholen, das du verpasst hast.', 'parcel',
          'Ein Paket abholen', 'Paket abholen', 'Ich will ein Paket abholen', 'Ich muss ein Paket abholen', 'Ich hole ein Paket ab',
          'Ich komme ein Paket abholen', 'Ich möchte mein Paket abholen', 'Ich bin wegen eines Pakets hier', 'Ein Paket', 'Ich möchte ein Päckli abholen',
          'Ein Päckli abholen'),
      ],
    },
    bill: {
      phrase: 'Gern. Bitte trennen Sie den Zahlteil und den Empfangsschein entlang der Perforation ab.',
      meaning: 'Am Schalter braucht es nur den Zahlteil mit dem QR-Code und den Empfangsschein.',
      task: 'Gib die richtigen Teile ab oder frag, wo du abtrennen musst.',
      hint: 'Zahlteil und Empfangsschein sind unten auf der QR-Rechnung. Ohne Perforation schneidest du sie entlang der Trennlinien ab.',
      options: [
        say('here', 'Hier sind der Zahlteil und der Empfangsschein.', 'Du gibst die beiden Teile ab.', 'payHere',
          'Bitte schön', 'Bitte sehr', 'Hier', 'Hier sind sie', 'Hier sind beide Teile', 'Hier ist der Zahlteil', 'Zahlteil und Empfangsschein',
          'Hier sind Zahlteil und Empfangsschein', 'Hier ist der Zahlteil mit dem Empfangsschein'),
        say('where', 'Entschuldigung, wo genau muss ich abtrennen?', 'Du bittest um Hilfe.', 'payHelp',
          'Wo muss ich abtrennen', 'Wo genau muss ich abtrennen', 'Wo muss ich das abtrennen', 'Wo trenne ich ab', 'Wo genau', 'Entschuldigung wo genau',
          'Welcher Teil', 'Welchen Teil brauchen Sie', 'Können Sie es mir zeigen', 'Können Sie mir zeigen wo', 'Wo ist die Perforation',
          'Können Sie mir helfen'),
        retry('Hier ist der ganze Brief, mit allen Seiten.', 'Du gibst die ganze Rechnung ab.',
          'Es braucht nur den Zahlteil mit dem QR-Code und den Empfangsschein: Trenn sie entlang der Perforation ab oder schneide sie entlang der Trennlinien ab.'),
      ],
    },
    payHere: payment('Danke.', 'Die Mitarbeiterin scannt den QR-Code und fragt, wie du bezahlen möchtest.'),
    payHelp: payment('Genau hier, entlang der perforierten Linie unten. Danke!',
      'Die Mitarbeiterin zeigt dir, wo du abtrennst, und fragt dann, wie du bezahlen möchtest.'),
    parcel: {
      phrase: 'Gern. Haben Sie die Abholungseinladung?', meaning: 'Die Mitarbeiterin fragt nach dem Zettel, den die Post in deinen Briefkasten gelegt hat.',
      task: 'Zeig die Abholungseinladung oder den QR-Code in der Post-App.',
      hint: 'Ein Paket holst du mit der Abholungseinladung auf Papier oder mit dem QR-Code in der Post-App ab.',
      options: [
        say('note', 'Ja, hier ist sie.', 'Du gibst die Abholungseinladung ab.', 'noteId',
          'Hier ist sie', 'Ja', 'Ja hier', 'Hier', 'Bitte schön', 'Ja bitte schön', 'Hier ist die Abholungseinladung', 'Ja hier ist die Abholungseinladung',
          'Hier ist der Zettel', 'Ja hier ist der Zettel', 'Ja ich habe sie'),
        say('qr', 'Ich habe den QR-Code in der Post-App.', 'Du zeigst den Code auf dem Handy.', 'appId',
          'In der App', 'In der Post-App', 'Ich habe ihn in der App', 'Er ist in der Post-App', 'Der QR-Code', 'QR-Code', 'Ich habe den QR-Code',
          'Hier ist der QR-Code', 'Hier ist der Code', 'Auf dem Handy', 'Ich habe ihn auf dem Handy', 'Ich habe es auf dem Handy'),
        retry('Nein – es ist das Paket meiner Nachbarin, sie hat mich gebeten, es abzuholen.', 'Du willst das Paket einer anderen Person abholen.',
          'Für das Paket einer anderen Person brauchst du ihre Vollmacht und deinen eigenen Ausweis mit Foto – ausser ihr lebt im selben Haushalt.'),
      ],
    },
    noteId: identity('Danke, ich hole es.', 'Die Mitarbeiterin holt dein Paket und fragt nach einem Ausweis.'),
    appId: identity('Danke, ich habe ihn gescannt.', 'Die Mitarbeiterin scannt den Code und fragt nach einem Ausweis.'),
  },
}
