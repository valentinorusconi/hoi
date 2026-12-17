import { complete, factDe as fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'

const foh: Source = {
  label: 'BWO: Wohnen in der Schweiz (PDF)',
  url: 'https://www.bwo.admin.ch/dam/de/sd-web/gDp2o24J3ojd/A5_wohnen_d_220825_web_DE.pdf',
}
const noise: Source = { label: 'ch.ch: Ruhezeiten, Mietzins und Mängel', url: 'https://www.ch.ch/de/wohnen/miete/larm--mangel--mietzins/' }
const liability: Source = {
  label: 'ch.ch: Privathaftpflichtversicherung',
  url: 'https://www.ch.ch/de/versicherungen/privathaftpflichtversicherung/',
}
// Geneva’s page exists only in French.
const geneva: Source = { label: 'Kanton Genf: Abfall (auf Französisch)', url: 'https://www.ge.ch/dossier/reduisons-nos-dechets' }
const renting: Source = { label: 'Kanton Bern: Wohnung mieten', url: 'https://www.hallo-bern.ch/de/wohnen/wohnung-mieten' }
const neighbourhood: Source = { label: 'Kanton Bern: Nachbarschaft', url: 'https://www.hallo-bern.ch/de/wohnen/nachbarschaft' }
const waste: Source = { label: 'Kanton Bern: Abfallentsorgung', url: 'https://www.hallo-bern.ch/de/wohnen/abfallentsorgung' }
const batteries: Source = { label: 'BAFU: Batterien', url: 'https://www.bafu.admin.ch/de/batterien' }
const packaging: Source = { label: 'BAFU: Verpackungen', url: 'https://www.bafu.admin.ch/de/verpackungen-schwerpunkte' }
const zurichWelcome: Source = {
  label: 'Kanton Zürich: Willkommen (PDF)',
  url: 'https://www.zh.ch/content/dam/zhweb/bilder-dokumente/organisation/direktion-der-justiz-und-des-innern/fachstelle-integration/publikationen/20241101_willkommen_im_kanton_zuerich_bf.pdf',
}

/** Shared with the shopping unit: a term must mean the same everywhere in the course. */
export const betreibungsregisterauszug = pair('Betreibungsregisterauszug', 'Auszug aus dem Betreibungsregister: Damit zeigst du der Vermieterschaft, dass du keine unbezahlten Schulden hast')

const w = {
  mietzins: pair('Mietzins', 'Die Miete; der Nettomietzins ist die Miete ohne Nebenkosten'),
  depot: pair('Depot', 'In manchen Regionen das Wort für die Mietkaution: höchstens drei Monatsmieten'),
  akonto: pair('akonto', 'als Anzahlung: Akonto bezahlte Nebenkosten werden mindestens einmal im Jahr abgerechnet'),
  betreibungsregisterauszug,
  protokoll: pair('Wohnungsabnahmeprotokoll', 'Protokoll der Wohnungsübergabe, das beim Ein- oder Auszug alle Mängel festhält'),
  allfaellig: pair('allfällig', 'etwaig, möglicherweise vorhanden: allfällige Mängel'),
  schlichtung: pair('Schlichtungsbehörde', 'Behörde, die bei Streit zwischen Mieter- und Vermieterschaft kostenlos vermittelt'),
  verwaltung: pair('Liegenschaftsverwaltung', 'Hausverwaltung, die im Auftrag der Vermieterschaft alles mit den Mieterinnen und Mietern regelt'),
  hauswart: pair('Hauswart', 'Hausmeister: zuständig für kleinere Reparaturen, Sicherheit und Unterhalt des Hauses'),
  tumbler: pair('Tumbler', 'Wäschetrockner'),
  waschkueche: pair('Waschküche', 'Gemeinsamer Waschraum im Mehrfamilienhaus'),
  waschplan: pair('Waschplan', 'Plan, der festlegt, welche Wohnung wann die Waschküche benutzen darf'),
  quartier: pair('Quartier', 'Wohnviertel'),
  kehricht: pair('Kehricht', 'Hausmüll: Abfall, der nicht wiederverwertet wird'),
  kehrichtsack: pair('Kehrichtsack', 'Offizieller Abfallsack der Gemeinde; im Preis ist die Entsorgungsgebühr enthalten'),
  kehrichtmarke: pair('Kehrichtmarke', 'Gebührenmarke zum Aufkleben auf den Abfallsack, in Gemeinden, die Marken statt offizieller Säcke verwenden'),
  pet: pair('PET', 'Getränkeflaschen aus PET; du bringst sie gratis in fast jeden Laden zurück'),
}

export const home: Unit = {
  id: 'home',
  title: 'Wohnen und Nachbarschaft',
  tips: [
    {
      title: 'Kaution und Übergabe',
      text: 'Die Kaution, in manchen Regionen Depot genannt, beträgt höchstens drei Monatsmieten und kommt auf ein Mietkautionskonto auf deinen Namen; beim Auszug erhältst du sie samt Zinsen zurück. Vor dem Einzug prüft ihr, du und die Vermieterschaft, die Wohnung gemeinsam und haltet jeden Mangel schriftlich fest, auch eine defekte Steckdose.',
      source: foh,
    },
    {
      title: 'Bitte Ruhe',
      text: 'Vielerorts gilt von 22 bis 6 Uhr Nachtruhe; laute Tätigkeiten wie Schlagzeugspielen oder Bohren sind dann verboten. An den meisten Orten gilt das auch während der Mittagsruhe von 12 bis 13 Uhr sowie an Sonn- und Feiertagen. Die Details regelt meist die Hausordnung: Lies sie.',
      source: noise,
    },
    {
      title: 'Säcke, Marken und Recycling',
      text: 'In den meisten Gemeinden gehört der Kehricht in offizielle Kehrichtsäcke oder in Säcke mit Kehrichtmarke, und zwar nur an den Abfuhrtagen an die Strasse. Papier, Glas, Batterien und andere Wertstoffe bringst du an Sammelstellen, PET-Flaschen in fast jeden Laden. Der Abfallkalender deiner Gemeinde zeigt, was wann und wo entsorgt wird.',
      source: waste,
    },
    {
      title: 'Dein Hauswart',
      text: 'In grösseren Häusern ist der Hauswart für kleinere Reparaturen, die Sicherheit und den Unterhalt zuständig und beantwortet Fragen der Mieterinnen und Mieter. Frag ihn zur Waschmaschine, zum Tumbler oder zur Heizung, und melde grössere Schäden sofort.',
      source: foh,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('home-renting', 'Eine Wohnung mieten', 'star', [
      quiz('Wie hoch darf die Kaution für eine Wohnung höchstens sein?', 'Drei Monatsmieten', ['Sechs Monatsmieten', 'Eine Jahresmiete'],
        'Die Kaution beträgt höchstens drei Monatsmieten. Sie kommt auf ein Mietkautionskonto auf deinen Namen, und beim Auszug erhältst du sie samt Zinsen zurück.',
        foh),
      fact('Die Vermieterin darf deine Kaution auf ihr eigenes Bankkonto einzahlen.', false,
        'Die Kaution kommt auf ein spezielles Mietkautionskonto, das auf den Namen der Mieterschaft lautet. Bei Wohnbaugenossenschaften bezahlt man meist keine Kaution, sondern kauft Anteilsscheine.',
        foh),
      quiz('Vermieter verlangen oft einen Beleg, dass du keine unbezahlten Schulden hast. Welchen?', 'Einen Betreibungsregisterauszug', ['Eine Schufa-Auskunft', 'Ein Schreiben deiner Botschaft'],
        'Der Betreibungsregisterauszug listet allfällige Betreibungen gegen dich in einem Betreibungskreis auf; Vermieter prüfen damit, ob du deine Rechnungen bezahlst. Du bestellst ihn online, zum Beispiel bei der Post, oder am Schalter des Betreibungsamts.',
        foh),
      fact('Die Vermieterschaft darf dir für die Reservation einer Wohnung oder den Rückzug deiner Bewerbung eine Gebühr verrechnen.', false,
        'Bei der Wohnungssuche dürfen keine Gebühren verlangt werden, etwa für die Reservation einer Wohnung oder den Rückzug der Bewerbung. Das gilt auch, wenn das Anmeldeformular eine solche Gebühr vorsieht.',
        foh),
      complete('Der Mietzins wird meist monatlich im Voraus bezahlt, zusammen mit Nebenkosten wie Heizung und Warmwasser.', 'im Voraus', ['im Nachhinein', 'erst beim Auszug'],
        'Werden die Nebenkosten akonto, also als Anzahlung, in Rechnung gestellt, muss die Vermieterschaft mindestens einmal im Jahr eine detaillierte Abrechnung machen. Prüf sie genau.',
        foh),
      quiz('Was gehört meist zum Mietvertrag?', 'Die Hausordnung', ['Deine Steuererklärung', 'Eine Liste der Nachbarn'],
        'Zum Mietvertrag gehören meist auch die Allgemeinen Bedingungen und die Hausordnung. Lies alles und frag nach, wenn etwas unklar ist, bevor du unterschreibst.',
        foh),
    ]),
    lesson('home-moving-in', 'Einziehen', 'star', [
      quiz('Was machen du und die Vermieterschaft beim Einzug?', 'Die Wohnung gemeinsam prüfen und Mängel schriftlich festhalten', ['Nur die Schlüssel übergeben', 'Zuerst die Wände streichen, dann prüfen'],
        'Vor dem Einzug prüft ihr gemeinsam den Zustand der Wohnung und haltet allfällige Mängel in einem Protokoll fest, auch eine defekte Steckdose oder einen beschädigten Badezimmerspiegel; «allfällig» heisst «etwaig». Bewahr das Protokoll gut auf.',
        foh),
      fact('Eine Mängelliste beim Einzug schützt dich davor, für Schäden früherer Mieter zu bezahlen.', true,
        'Die Mängelliste, das Wohnungsabnahmeprotokoll, wird zusammen mit dem Mietvertrag erstellt. Darin halten Vermieter und Mieter die bestehenden Schäden fest, damit du nicht für Schäden deiner Vormieter zahlen musst.',
        renting),
      quiz('Wer bezahlt einen neuen Duschschlauch?', 'Du als Mieterin oder Mieter: Das ist eine kleine Reparatur', ['Immer die Vermieterschaft', 'Die Gemeinde'],
        'Einfache Reparaturen und Reinigungen übernimmt die Mieterschaft, etwa einen neuen Duschschlauch, ein Backblech oder den Filter im Dampfabzug, also in der Dunstabzugshaube. Grössere Schäden bezahlt die Vermieterschaft; hast du sie selbst verursacht, zahlst du zumindest einen Teil.',
        foh),
      quiz('Im Winter fällt die Heizung aus. Was tust du zuerst?', 'Sofort den Hauswart oder die Vermieterschaft informieren', ['Einen Handwerker rufen und die Kosten vom Mietzins abziehen', 'Bis zur nächsten Mietzahlung warten'],
        'Grössere Schäden meldest du umgehend dem Hauswart oder der Vermieterschaft. Passiert nichts, meldest du den Schaden schriftlich, am besten per Einschreiben.',
        foh),
      complete('Bevor du die Wände streichst, brauchst du die schriftliche Einwilligung der Vermieterschaft.', 'Einwilligung', ['Quittung', 'Rechnung'],
        'Veränderungen wie Wände streichen, einen Teppich ersetzen oder eine Waschmaschine einbauen brauchen die schriftliche Einwilligung der Vermieterschaft. Frag vorher und bewahr die Antwort auf.',
        foh),
      quiz('Deine Vermieterin erhöht den Mietzins, und du hältst das für ungerechtfertigt. Wie lange hast du Zeit, dich zu wehren?', '30 Tage', ['7 Tage', '6 Monate'],
        'Eine Mietzinserhöhung muss mit einem offiziellen Formular erfolgen. Du hast 30 Tage Zeit, dich schriftlich bei der Schlichtungsbehörde zu wehren; ihre Beratung ist kostenlos.',
        foh),
    ]),
    lesson('home-rules', 'Ruhezeiten und Waschküche', 'star', [
      complete('Vielerorts beginnt die Nachtruhe um 22 Uhr.', '22 Uhr', ['Mitternacht', '1 Uhr'],
        'Vielerorts dauert sie bis 6 Uhr, aber die Zeiten unterscheiden sich, also schau in deine Hausordnung. Während der Nachtruhe sind laute Tätigkeiten wie Schlagzeugspielen oder Bohren verboten.',
        noise),
      fact('An Sonn- und Feiertagen sollte man Lärm vermeiden.', true,
        'Sonn- und Feiertage sind Ruhetage. Laute Arbeiten erledigst du besser an einem anderen Tag.',
        foh),
      quiz('Du planst am Samstagabend eine Geburtstagsparty. Wie macht man das in der Schweiz?', 'Die Nachbarn vorher informieren', ['Gar nicht: Am Samstagabend gelten keine Regeln', 'Bei der Gemeinde eine Bewilligung einholen'],
        'Feste kündigt man den Nachbarn vorher an. Die Ruhezeiten gelten trotzdem, also dreh die Musik in der Nacht leiser.',
        foh),
      quiz('Wo erfährst du, wann du die gemeinsame Waschküche benutzen darfst?', 'Im Mietvertrag oder auf einem Plan in der Waschküche', ['Auf der Website der Gemeinde', 'Bei der Post'],
        'In vielen Häusern ist geregelt, wer wann die Waschküche benutzen darf: Das steht im Mietvertrag oder hängt in der Waschküche selbst, oft als Waschplan.',
        foh),
      fact('Die Ruhezeiten sind überall in der Schweiz genau gleich.', false,
        'Sie unterscheiden sich von Ort zu Ort, und meist regelt die Hausordnung die Details. An den meisten Orten gelten zusätzlich eine Mittagsruhe und Ruhe an Sonn- und Feiertagen.',
        noise),
      complete('Treppenhaus und Waschküche nutzen alle Mietparteien, also halte sie sauber und frei von eigenen Sachen.', 'frei von eigenen Sachen', ['nachts abgeschlossen', 'geheizt'],
        'Eingang, Treppenhaus, Waschküche und Abstellplätze stehen allen zur Verfügung: Verstell sie nicht mit deinen Sachen. Oft ist dort auch das Rauchen verboten.',
        foh),
    ]),
    lesson('home-waste', 'Säcke, Marken und Recycling', 'book', [
      situation('story', [
        'Lena zieht in eine Wohnung in einer kleinen Gemeinde im Kanton Bern.',
        'Sie packt ihren Kehricht in einen gewöhnlichen Sack aus dem Supermarkt.',
        'Am Sonntagabend stellt sie ihn an die Strasse, zwei Tage vor dem Abfuhrtag.',
      ], 'Was hat Lena falsch gemacht?', 'Sie hat einen gewöhnlichen Sack benutzt und ihn am falschen Tag hinausgestellt', ['Nichts: Jeder Sack geht an jedem Tag', 'Sie hätte den Abfall im Garten verbrennen sollen'],
      'In Lenas Gemeinde gehört der Kehricht, wie in den meisten Gemeinden der Schweiz, in einen offiziellen Kehrichtsack oder in einen Sack mit Kehrichtmarke, und zwar nur an bestimmten Wochentagen an die Strasse. Abfall zu verbrennen oder anderswo abzuladen, ist verboten.',
      waste),
      quiz('Warum kosten offizielle Kehrichtsäcke mehr als gewöhnliche Säcke?', 'Im Preis ist die Entsorgungsgebühr enthalten', ['Sie bestehen aus rezykliertem PET', 'Die Läden schlagen einen Luxuszuschlag drauf'],
        'Im Preis der offiziellen Säcke oder Marken steckt eine Entsorgungsgebühr. Jede Gemeinde hat eigene Säcke oder Marken; du kaufst sie in Läden in der Gemeinde oder bei der Gemeinde selbst.',
        waste),
      terms([
        pair('PET-Flaschen', 'Zurück in fast jeden Laden'),
        pair('Batterien', 'Zurück an eine Verkaufsstelle'),
        pair('Glas', 'An eine Glassammelstelle'),
        pair('Kehricht', 'Im Kehrichtsack, am Abfuhrtag'),
      ], 'Wertstoffe gehören nicht in den Kehrichtsack. Sammelstellen nehmen auch Papier, Karton, Grünabfälle, Aluminium, Textilien und vieles mehr an.', waste),
      fact('Läden, die Batterien verkaufen, müssen gebrauchte gratis zurücknehmen, auch wenn du nichts kaufst.', true,
        'Gebrauchte Batterien musst du zurückbringen, und jede Verkaufsstelle muss sie kostenlos zurücknehmen, unabhängig von einem Kauf. In den Kehricht gehören Batterien nie.',
        batteries),
      quiz('Wie erfährst du, wann Papier oder Grünabfälle abgeholt werden?', 'Im Abfallkalender deiner Gemeinde', ['Beim Bund nachfragen', 'Auf der Mietzinsrechnung nachschauen'],
        'Jede Gemeinde hat einen eigenen Entsorgungsplan oder Abfallkalender, den du bei der Anmeldung erhältst. Dort steht, welche Abfälle wann und wo entsorgt werden.',
        zurichWelcome),
      complete('Das Recycling von PET-Getränkeflaschen bezahlst du schon beim Kauf: mit dem vorgezogenen Recyclingbeitrag.', 'dem vorgezogenen Recyclingbeitrag', ['dem Flaschenpfand', 'der Kehrichtgebühr'],
        'Nach dem Verursacherprinzip bezahlt, wer Abfall verursacht: Das Recycling von PET- und Metall-Getränkeverpackungen finanziert ein vorgezogener Recyclingbeitrag im Kaufpreis, die Entsorgung des Kehrichts meist eine Gebühr, etwa über den kostenpflichtigen Kehrichtsack. Darum kannst du PET-Flaschen gratis in den Laden zurückbringen.',
        packaging),
      fact('Im Kanton Genf musst du für den Kehricht offizielle Gebührensäcke kaufen.', false,
        'Genf will seine Abfälle verringern, ohne eine Sackgebühr einzuführen: Offizielle Gebührensäcke gibt es dort nicht. Wertstoffe trennst du trotzdem, und überall gilt: Die Regeln deiner Gemeinde sagen dir, welche Säcke du brauchst.',
        geneva),
    ]),
    lesson('home-neighbours', 'Nachbarn und Hauswart', 'talk', [
      situation('dialogue', [
        'Samstag, 23.30 Uhr. Jemand klopft an deine Tür.',
        'Nachbar: Entschuldigung, dass ich störe, aber die Musik ist ziemlich laut, und es ist bald Mitternacht.',
      ], 'Was antwortest du am besten?', 'Oh, Entschuldigung! Ich stelle sie sofort leiser.', ['Es ist Samstag, da gilt keine Nachtruhe.', 'Wenn Sie ein Problem haben, wenden Sie sich an den Hauswart.'],
      'Die Nachtruhe gilt auch am Wochenende. Eine kurze Entschuldigung und leisere Musik halten die Stimmung freundlich.',
      foh),
      quiz('Was machen neue Mieterinnen und Mieter im Kanton Bern häufig?', 'Sie stellen sich den Nachbarn vor', ['Sie warten, bis die Nachbarn ein Geschenk bringen', 'Sie hängen einen Zettel mit ihrem Arbeitsplan auf'],
        'Nicht in jedem Haus oder Quartier ist der Kontakt unter Nachbarn gleich eng. Wer neu einzieht, stellt sich oft persönlich vor; wünschen die Nachbarn wenig Kontakt, genügt ein freundliches Nebeneinander.',
        neighbourhood),
      quiz('Ein Nachbar hält sich immer wieder nicht an die Hausordnung. Was ist der erste Schritt?', 'Mit ihm reden', ['Sofort die Polizei rufen', 'Den Mietzins nicht mehr bezahlen'],
        'Such zuerst das Gespräch mit der betreffenden Person. Hilft das nicht, wende dich an die Vermieterschaft oder die Hausverwaltung; nur in schweren Fällen rufst du die Polizei unter 117.',
        neighbourhood),
      situation('dialogue', [
        'Du trägst an einem Dienstag einen vollen Wäschekorb in die Waschküche.',
        'Hauswart: Grüezi! Heute ist die Wohnung 3 an der Reihe, so steht es auf dem Waschplan.',
        'Du wohnst in Wohnung 5.',
      ], 'Was sagst du?', 'Oh, Entschuldigung! Wann bin ich an der Reihe?', ['Ich mache schnell, das merkt niemand.', 'Waschpläne gelten nur für Familien.'],
      'In vielen Häusern ist im Mietvertrag oder auf einem Plan in der Waschküche geregelt, wer wann waschen darf. Halte dich an deine Zeit oder frag eine Nachbarin, ob sie tauscht.',
      foh),
      quiz('Wer kümmert sich in einem grösseren Mehrfamilienhaus um kleinere Reparaturen und den Unterhalt?', 'Der Hauswart', ['Die Einwohnerkontrolle', 'Die Feuerwehr'],
        'In grösseren Häusern ist der Hauswart für kleinere Reparaturen, Sicherheit und Unterhalt zuständig und beantwortet Fragen der Mieterschaft. Manche Vermieter beauftragen zudem eine Liegenschaftsverwaltung, die alles mit den Mieterinnen und Mietern regelt.',
        foh),
      fact('Das Schweizer Recht verlangt von allen eine Privathaftpflichtversicherung.', false,
        'Die Privathaftpflichtversicherung ist grundsätzlich freiwillig, aber für Hundehalterinnen und Hundehalter in den meisten Kantonen obligatorisch und beim Mieten einer Wohnung oft Pflicht. Sie deckt Schäden, die du anderen zufügst.',
        liability),
    ]),
    lesson('home-review', 'Zu Hause in der Schweiz', 'trophy', [
      terms([
        pair('Mietzins', 'Die Miete'),
        pair('Depot', 'Die Kaution'),
        pair('akonto', 'Als Anzahlung'),
        pair('Hauswart', 'Kleine Reparaturen und Unterhalt'),
      ], 'Diese Schweizer Wörter begegnen dir im Mietvertrag und auf Abrechnungen. Ist etwas unklar, frag die Vermieterschaft oder den Hauswart, bevor du unterschreibst.', foh),
      complete('An den meisten Orten gilt auch eine Mittagsruhe von 12 bis 13 Uhr.', '12 bis 13 Uhr', ['14 bis 16 Uhr', '18 bis 20 Uhr'],
        'Die Mittagsruhe kommt zur Nachtruhe und zur Ruhe an Sonn- und Feiertagen dazu. Die genauen Zeiten stehen meist in der Hausordnung.',
        noise),
      quiz('Wohin gehören gebrauchte Batterien?', 'Zurück in einen Laden, der Batterien verkauft', ['In den Kehricht', 'In den Glascontainer'],
        'Alle Verkaufsstellen, vom Grossverteiler bis zum Kiosk, müssen gebrauchte Batterien gratis zurücknehmen. Auch viele Gemeindesammelstellen und Entsorgungshöfe haben Behälter dafür.',
        batteries),
      fact('PET-Flaschen kannst du in fast jeden Laden zurückbringen.', true,
        'PET-Flaschen und andere Verpackungen kannst du bei fast allen Verkaufsstellen gratis entsorgen. So landen sie gar nicht erst im Kehrichtsack.',
        waste),
      quiz('Eine Wohnung kostet CHF 2000 im Monat. Die Vermieterin verlangt eine Kaution von CHF 9000. Ist das erlaubt?', 'Nein: Höchstens drei Monatsmieten, also CHF 6000', ['Ja: Die Höhe ist frei wählbar', 'Ja, wenn du bar bezahlst'],
        'Die Kaution beträgt höchstens drei Monatsmieten. Sie kommt auf ein Mietkautionskonto auf deinen Namen, nicht auf das Konto der Vermieterin.',
        foh),
      fact('Wer beim Auszug das Übergabeprotokoll unterschreibt, ist mit den aufgeführten Mängeln einverstanden.', true,
        'Lies das Protokoll genau, bevor du unterschreibst: Mit deiner Unterschrift bestätigst du, dass du einverstanden bist und allenfalls Kosten übernimmst. Mieterinnen- und Mieterverbände sagen dir, welche Schäden die Mieterschaft bezahlen muss.',
        foh),
    ]),
  ],
}
