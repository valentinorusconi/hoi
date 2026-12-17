import { complete, factDe as fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'

const federalism: Source = {
  label: 'ch.ch: Föderalismus',
  url: 'https://www.ch.ch/de/politisches-system/funktionsweise-und-organisation/foderalismus/',
}
const politics: Source = { label: 'EDA: Politisches System', url: 'https://www.aboutswitzerland.eda.admin.ch/de/politisches-system' }
const languages: Source = { label: 'EDA: Sprachen', url: 'https://www.aboutswitzerland.eda.admin.ch/de/sprachen' }
const dialects: Source = {
  label: 'EDA: Sprachen und Dialekte',
  url: 'https://www.aboutswitzerland.eda.admin.ch/de/sprachen-und-dialekte',
}
const romansh: Source = {
  label: 'EDA: Rätoromanisch',
  url: 'https://www.aboutswitzerland.eda.admin.ch/de/allegra-rumantsch-die-vierte-sprache-der-schweiz-im-fokus',
}
const romanshHello: Source = {
  label: 'Engadin Tourismus: Romanische Sprache',
  url: 'https://www.engadin.com/de/unterengadin/kultur/romanische-sprache',
}
const bern: Source = {
  label: 'Kanton Bern: Zusammenleben',
  url: 'https://www.hallo-bern.ch/de/gut-zu-wissen/zusammenleben-in-der-schweiz',
}
const baselland: Source = {
  label: 'Basel-Landschaft: So tickt die Schweiz',
  url: 'https://www.hallo-baselland.ch/de/gut-zu-wissen/so-tickt-die-schweiz',
}
// The study exists only in English.
const greetings: Source = {
  label: 'Linguistik online: Grüsse (auf Englisch)',
  url: 'https://bop.unibe.ch/linguistik-online/article/view/1426/2421',
}
const dialectAtlas: Source = {
  label: 'SRF: Dialektatlas Schweiz',
  url: 'https://www.srf.ch/radio-srf-1/mundart/dialektatlas-schweiz-gruessen-beim-wandern-siezen-im-buero-alt-und-jung-im-vergleich',
}
const gell: Source = { label: 'DWDS-Wörterbuch: gell', url: 'https://www.dwds.de/wb/gell' }
const fanChant: Source = {
  label: 'SRF: Fangesänge im Stadion',
  url: 'https://www.srf.ch/radio-srf-3/musik/fangesaenge-im-stadion-hopp-schwiiz-geht-s-noch-lahmer',
}
const merci: Source = { label: 'Duden: merci', url: 'https://www.duden.de/rechtschreibung/merci' }

/** Shared with other units: a term must mean the same everywhere in the course. */
export const gemeinde = pair('Gemeinde', 'Deine Wohngemeinde: Sie führt das Einwohnerregister, darum meldest du dich bei ihr an (commune auf Französisch, comune auf Italienisch)')
export const kanton = pair('Kanton', 'Einer der 26 Gliedstaaten der Schweiz, ähnlich einem Bundesland, mit eigener Verfassung, eigenen Steuern und vielen eigenen Regeln')

// Murmi’s sayings are Swiss German; all of them are explained here.
const w = {
  hoi: pair('Hoi!', 'Hallo! Lockerer Gruss für Leute, die man gut kennt'),
  gruezi: pair('Grüezi!', 'Guten Tag! Der höfliche Gruss in weiten Teilen der Deutschschweiz, für Leute, die man siezt'),
  gruessech: pair('Grüessech!', 'Guten Tag! Der höfliche Gruss auf Berndeutsch'),
  merci: pair('Merci vilmal!', 'Danke vielmals! Merci ist in der Schweiz das übliche Wort für Danke'),
  guete: pair('En Guete!', 'Guten Appetit! Das wünscht man vor dem Essen und Kolleginnen und Kollegen, die zum Mittagessen gehen'),
  gliichfalls: pair('Merci, gliichfalls!', 'Danke, gleichfalls! Die übliche Antwort auf En Guete und andere gute Wünsche'),
  hopp: pair('Hopp Schwiiz!', 'Los, Schweiz! Der Anfeuerungsruf, wenn Schweizer Teams spielen'),
  widerluege: pair('Uf Widerluege!', 'Auf Wiedersehen! Der höfliche Abschiedsgruss für Leute, die man siezt'),
  gaell: pair('Gäll?', 'Nicht wahr? Wie das umgangssprachliche «gell?»; wer es anhängt, erwartet Zustimmung'),
  tschau: pair('Tschau zäme!', 'Tschüss zusammen! Tschau ist ein lockerer Abschiedsgruss, zäme heisst «zusammen»'),
  mitenand: pair('mitenand', 'miteinander: Mit Grüezi mitenand grüsst du eine ganze Gruppe'),
  salue: pair('Salü', 'Hallo oder tschüss unter guten Bekannten'),
  tschou: pair('Tschou', 'Lockerer Gruss unter Freunden auf Berndeutsch'),
  nati: pair('Nati', 'Die Schweizer Nationalmannschaft, etwa im Fussball'),
  kanton,
  gemeinde,
  bundesstadt: pair('Bundesstadt', 'Offizielle Bezeichnung für Bern als Bundessitz: Eine Hauptstadt im üblichen Sinn hat die Schweiz nicht'),
  romandie: pair('Romandie', 'Die französischsprachige Schweiz, auch Westschweiz genannt'),
  schweizerdeutsch: pair('Schweizerdeutsch', 'Die alemannischen Dialekte der Deutschschweiz: Alltagssprache, aber kaum geschrieben'),
  bonjour: pair('Bonjour', 'Guten Tag auf Französisch, der übliche Gruss in der Romandie'),
  buongiorno: pair('Buongiorno', 'Guten Tag auf Italienisch, im Tessin und in den italienischsprachigen Tälern Graubündens'),
  allegra: pair('Allegra', 'Guten Tag auf Rätoromanisch, in den romanischsprachigen Tälern Graubündens'),
}

export const welcome: Unit = {
  id: 'welcome',
  title: 'Willkommen in der Schweiz',
  tips: [
    {
      title: 'Kantone und Gemeinden',
      text: 'Die Schweiz hat drei politische Ebenen: den Bund, 26 Kantone und rund 2100 Gemeinden. Jeder Kanton hat seine eigene Verfassung und erhebt eigene Steuern, darum unterscheiden sich viele Regeln von Kanton zu Kanton. Deine Gemeinde führt das Einwohnerregister: Dort meldest du dich an, wenn du einziehst.',
      source: federalism,
    },
    {
      title: 'Vier Landessprachen',
      text: 'Deutsch, Französisch, Italienisch und Rätoromanisch sind Landessprachen. Deutsch ist am weitesten verbreitet, Französisch ist die Hauptsprache der Romandie, Italienisch die des Tessins und von Teilen Graubündens; Rätoromanisch spricht man in Teilen Graubündens. Bern, Freiburg, Wallis und Graubünden sind offiziell mehrsprachig.',
      source: languages,
    },
    {
      title: 'Dialekt reden, Hochdeutsch schreiben',
      text: 'In der Deutschschweiz spricht man im Alltag Schweizerdeutsch, und zwar in allen Lebensbereichen; die Dialekte unterscheiden sich von Region zu Region. Geschrieben wird, ausser in persönlichen Nachrichten, Hochdeutsch: Briefe und Formulare kannst du also problemlos lesen. Auch Schweizer Kinder lernen Hochdeutsch erst in der Schule.',
      source: dialects,
    },
    {
      title: 'Händedruck und Pünktlichkeit',
      text: 'Zur Begrüssung gibt man sich in der Schweiz die Hand und schaut sich in die Augen, auch zwischen Männern und Frauen. Sag oft «Danke» und «Bitte»: In Läden ist das fast ein Ritual. Und wenn du mehr als fünf Minuten zu spät kommst, ruf vorher an.',
      source: bern,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('welcome-hello', 'Grüezi sagen', 'star', [
      quiz('Du betrittst in Zürich einen kleinen Laden. Wie grüsst du höflich?', 'Grüezi!', ['Tschau zäme!', 'En Guete!'],
        'Grüezi ist in weiten Teilen der Deutschschweiz der höfliche Gruss für Leute, die du siezt. Unter Freunden sagt man stattdessen Hoi, Salü oder Tschau.',
        greetings),
      terms([
        pair('Grüezi', 'Guten Tag auf Schweizerdeutsch'),
        pair('Bonjour', 'Guten Tag auf Französisch'),
        pair('Buongiorno', 'Guten Tag auf Italienisch'),
        pair('Allegra', 'Guten Tag auf Rätoromanisch'),
      ], 'Jede Landessprache hat ihren eigenen Gruss: In den rätoromanischen Tälern Graubündens, etwa im Unterengadin, sagt man Allegra. Hör hin, wie die Leute um dich herum grüssen, und grüss genauso zurück.', romanshHello),
      fact('Am Schalter der Gemeinde grüsst du die Angestellte am besten mit «Hoi!».', false,
        'Hoi ist locker: So grüssen sich Leute, die sich sehr gut kennen. Auf dem Amt und bei Leuten, die du nicht kennst, passt ein höflicher Gruss wie Grüezi, oder Griezi, wie man in Basel sagt.',
        baselland),
      quiz('Du lernst in Bern eine neue Arbeitskollegin kennen. Was gehört meist zur Begrüssung?', 'Händedruck und Blickkontakt', ['Eine Umarmung', 'Eine Verbeugung, ohne in die Augen zu schauen'],
        'Zur Begrüssung gibt man sich in der Schweiz die Hand und schaut sich in die Augen, auch zwischen Männern und Frauen. Unter Freunden grüsst man oft anders, zum Beispiel mit Hallo oder Tschou.',
        bern),
      complete('Im Kanton Bern ist Grüessech der höfliche Gruss auf Berndeutsch.', 'Grüessech', ['Hoi', 'Tschou'],
        'Im Kanton Bern grüsst man auf Berndeutsch mit Grüessech und auf Französisch mit Bonjour; unter Freunden hört man auch Tschou. Wenn du unsicher bist, sagst du am besten Grüessech oder Bonjour.',
        bern),
      quiz('Du verlässt in Zürich eine Bank. Welcher Abschiedsgruss ist höflich?', 'Uf Widerluege!', ['Hopp Schwiiz!', 'Gäll?'],
        'Uf Widerluege und Ade sagt man zu Leuten, die man siezt. Tschau und Tschüss sind für Freunde und Familie.',
        greetings),
    ]),
    lesson('welcome-country', 'Kantone und Gemeinden', 'star', [
      quiz('Wie viele Kantone hat die Schweiz?', '26', ['16', '20'],
        'Die Schweiz hat drei politische Ebenen: den Bund, 26 Kantone und rund 2100 Gemeinden. Jede Ebene hat ihre eigenen Kompetenzen und Aufgaben.',
        federalism),
      fact('Bern ist die offizielle Hauptstadt der Schweiz.', false,
        'Eine Hauptstadt im üblichen Sinn hat die Schweiz nicht. Bern ist als Bundessitz die Bundesstadt und erfüllt de facto die Rolle einer Hauptstadt.',
        politics),
      quiz('Welche politische Ebene führt das Einwohnerregister?', 'Die Gemeinde', ['Der Bund', 'Das Kantonsparlament'],
        'Die Gemeinden führen im Auftrag von Bund und Kanton die Einwohnerregister. Darum meldest du dich bei deiner Gemeinde an, wenn du einziehst.',
        federalism),
      terms([
        pair('Bund', 'Aussenpolitik, Landesverteidigung, Zoll- und Geldwesen'),
        pair('Kanton', 'Eigene Verfassung, Finanzen und Steuern'),
        pair('Gemeinde', 'Einwohnerregister, Schulen und Raumplanung'),
        pair('Subsidiarität', 'Aufgaben bleiben auf der tiefsten Ebene, die sie lösen kann'),
      ], 'Bund, Kantone und Gemeinden teilen sich die Macht. Nach dem Subsidiaritätsprinzip übernimmt eine höhere Ebene nur, was die tiefere nicht selbst erfüllen kann.', federalism),
      fact('Jeder Kanton hat eine eigene Verfassung.', true,
        'Die Kantone sind sehr eigenständig: Jeder gibt sich eine eigene Verfassung und bestimmt über seine Finanzen und Steuern. Darum unterscheiden sich viele Regeln von Kanton zu Kanton.',
        federalism),
      quiz('Wer regiert die Schweiz auf Bundesebene?', 'Der Bundesrat: sieben Mitglieder, die gemeinsam entscheiden', ['Ein vom Volk gewählter Präsident', 'Ein Bundeskanzler mit seinem Kabinett'],
        'Regiert wird die Schweiz vom Bundesrat, einem Kollegium von sieben Mitgliedern, die vom Parlament gewählt werden und ihre Entscheide im Konsens fällen. Nicht verwechseln: Anders als in Deutschland und Österreich ist der Bundesrat hier keine Länderkammer, sondern die Regierung; das Parlament besteht aus Nationalrat und Ständerat.',
        politics),
    ]),
    lesson('welcome-languages', 'Vier Sprachen', 'star', [
      quiz('Wie viele Landessprachen hat die Schweiz?', 'Vier', ['Zwei', 'Drei'],
        'Deutsch, Französisch, Italienisch und Rätoromanisch sind Landessprachen. Die Mehrsprachigkeit gehört zur Identität der Schweiz und ist gesetzlich verankert.',
        languages),
      terms([
        pair('Deutsch', 'Am weitesten verbreitet'),
        pair('Französisch', 'Hauptsprache der Romandie'),
        pair('Italienisch', 'Hauptsprache des Tessins'),
        pair('Rätoromanisch', 'In Teilen Graubündens gesprochen'),
      ], 'Für über 60 Prozent der Bevölkerung ist Deutsch die Hauptsprache, gesprochen meist als schweizerdeutscher Dialekt. Italienisch ist auch in Teilen Graubündens die Hauptsprache.', languages),
      quiz('Wie heisst der französischsprachige Teil der Schweiz?', 'Romandie', ['Tessin', 'Graubünden'],
        'In der Westschweiz, der Romandie, ist Französisch die offizielle Landessprache. Das Schweizer Französisch weicht nur geringfügig vom Standardfranzösischen ab: Mit deinem Schulfranzösisch kommst du dort gut zurecht.',
        dialects),
      fact('Das Tessin ist der einzige Ort in der Schweiz, wo Italienisch Hauptsprache ist.', false,
        'Italienisch ist auch in den südlichen Tälern Graubündens offizielle Sprache, etwa im Puschlav und im Bergell. Das Schweizer Italienisch ist von lombardischen Dialekten und von den anderen Landessprachen geprägt.',
        dialects),
      quiz('Welcher Kanton ist offiziell mehrsprachig?', 'Freiburg (Fribourg)', ['Zürich', 'Tessin'],
        'Vier Kantone sind offiziell mehrsprachig: Bern, Freiburg, Wallis und Graubünden, dazu die Stadt Biel/Bienne. Gemeint ist der Kanton Freiburg, französisch Fribourg, nicht Freiburg im Breisgau.',
        languages),
      quiz('Graubünden ist der einzige Kanton mit drei Amtssprachen. Welche sind es?', 'Deutsch, Rätoromanisch und Italienisch', ['Deutsch, Französisch und Italienisch', 'Französisch, Italienisch und Rätoromanisch'],
        'Graubünden ist der einzige dreisprachige Kanton der Schweiz. Wer Rätoromanisch spricht, ist zweisprachig: Alle beherrschen auch eine zweite Landessprache.',
        romansh),
      complete('In der Deutschschweiz spricht man Dialekt, schreibt aber meist Hochdeutsch.', 'Hochdeutsch', ['Schweizerdeutsch', 'Englisch'],
        'Ausser in informellen Nachrichten wird Schweizerdeutsch nicht geschrieben. Schweizer Kinder lernen Hochdeutsch erst, wenn sie in die Schule kommen.',
        dialects),
    ]),
    lesson('welcome-dialect', 'Murmis Schweizerdeutsch', 'book', [
      situation('story', [
        'Es ist deine erste Woche an einer neuen Stelle in Zürich.',
        'Am Mittag holt deine Kollegin Anna ihr Essen aus dem Kühlschrank.',
        'Anna: Ich gehe jetzt essen. En Guete mitenand!',
        'Alle antworten: Merci, gliichfalls!',
      ], 'Was wünscht Anna ihren Kolleginnen und Kollegen?', 'Guten Appetit', ['Ein schönes Wochenende', 'Gute Besserung'],
      'En Guete heisst «Guten Appetit», und mitenand («miteinander») spricht alle an. Es ist höflich, das den Kolleginnen und Kollegen vor dem Mittagessen zu wünschen; die Antwort lautet Merci, gliichfalls: «Danke, gleichfalls».',
      greetings),
      quiz('Deine Nachbarin sagt: «Schönes Wetter heute, gäll?» Was meint sie mit «gäll»?', 'Nicht wahr?', ['Auf Wiedersehen!', 'Entschuldigung!'],
        'Gäll entspricht dem umgangssprachlichen «gell», das man auch in Teilen Deutschlands kennt, und heisst «nicht wahr?». So wird aus einer Bemerkung eine freundliche Frage, auf die man Zustimmung erwartet.',
        gell),
      quiz('Die Schweizer Fussball-Nati spielt. Was rufen die Fans?', 'Hopp Schwiiz!', ['Uf Widerluege!', 'En Guete!'],
        'Hopp Schwiiz! heisst «Los, Schweiz!». Du hörst es bei Sportanlässen, sobald ein Schweizer Team spielt; die Nati ist die Nationalmannschaft.',
        fanChant),
      terms([
        pair('Hoi!', 'Hallo! (zu Leuten, die du gut kennst)'),
        pair('Grüezi!', 'Guten Tag! (zu Leuten, die du siezt)'),
        pair('Tschau zäme!', 'Tschüss zusammen! (locker)'),
        pair('Uf Widerluege!', 'Auf Wiedersehen! (höflich)'),
      ], 'Hoi und Tschau passen zu Vornamen und zum Du, Grüezi und Uf Widerluege zum Sie. Mit zäme («zusammen») grüsst du eine ganze Gruppe.', greetings),
      quiz('Ein Nachbar hilft dir, Kisten die Treppe hochzutragen. Was sagst du?', 'Merci vilmal!', ['En Guete!', 'Hopp Schwiiz!'],
        'Merci ist in der Schweiz das alltägliche Wort für Danke, und vilmal heisst «vielmals». Merci vilmal! ist ein herzliches «Danke vielmals».',
        merci),
      fact('Wer Baseldeutsch, Zürichdeutsch oder Berndeutsch spricht, versteht sich gegenseitig.', true,
        'Die Dialekte von Basel, Zürich und Bern unterscheiden sich deutlich, aber alle, die Schweizerdeutsch sprechen, verstehen einander. Manche Dialekte, etwa das Oberwalliserdeutsch, haben besonders starke regionale Eigenheiten.',
        dialects),
    ]),
    lesson('welcome-manners', 'Erste Umgangsformen', 'talk', [
      situation('dialogue', [
        'Du triffst deinen neuen Vermieter zum ersten Mal.',
        'Vermieter: Grüezi! Ich bin Peter Keller.',
      ], 'Was antwortest du am besten?', 'Grüezi, Herr Keller. Freut mich.', ['Hoi Peter, wie geht’s?', 'Tschau zäme!'],
      'Bei neuen Bekanntschaften bleibst du höflich: Grüezi mit Herr oder Frau und dem Nachnamen. Vornamen, Hoi und das Du kommen später, wenn ihr euch duzt.',
      greetings),
      fact('In vielen Deutschschweizer Firmen duzen sich alle, sogar mit dem Chef.', true,
        'Viele Unternehmen haben das generelle Duzen eingeführt, und Jüngere duzen ihre Vorgesetzten viel häufiger als Ältere. Anderswo beginnst du besser mit dem Sie.',
        dialectAtlas),
      quiz('Du kommst zehn Minuten zu spät zu einem Termin. Was wird erwartet?', 'Vorher anrufen und Bescheid geben', ['Dich nur entschuldigen, wenn jemand fragt', 'Nichts: Zehn Minuten sind nicht zu spät'],
        'Die Schweizer Pünktlichkeit ist kein Klischee: Wenn du mehr als fünf Minuten zu spät kommst, ruf vorher an. Bei der Arbeit gelten schon fünf Minuten als Verspätung.',
        bern),
      fact('Bei Schweizer Freunden unangemeldet vorbeizuschauen, ist üblich und willkommen.', false,
        'Private Treffen vereinbart man normalerweise im Voraus; unangemeldete Besuche sind nicht die Regel. Mach also zuerst einen Termin ab.',
        bern),
      quiz('Deine Musik stört den Nachbarn. Wie sagt er es dir vielleicht?', 'Mit einem Brief', ['Er ruft es vom Balkon herunter', 'Er erzählt es zuerst dem ganzen Haus'],
        'Manche Leute vermeiden direkte Konflikte: Wer sich gestört fühlt, schreibt dir vielleicht einen Brief, statt zu klingeln. Wenn du nicht sicher bist, was gemeint ist, frag nach.',
        baselland),
      quiz('Wie oft sagst du in einem Schweizer Laden «Bitte» und «Danke»?', 'Mehrmals: Das ist fast ein Ritual', ['Einmal, ganz am Schluss', 'Selten: Das klingt zu förmlich'],
        'In Läden oder Restaurants mehrmals «Danke» und «Bitte» zu sagen, ist fast ein Ritual. Höflichkeit ist in der Schweiz wichtig.',
        bern),
    ]),
    lesson('welcome-review', 'Grüezi, Schweiz!', 'trophy', [
      terms([
        pair('En Guete!', 'Guten Appetit!'),
        pair('Merci, gliichfalls!', 'Danke, gleichfalls!'),
        pair('Grüezi mitenand!', 'Guten Tag, alle zusammen!'),
        pair('Tschau zäme!', 'Tschüss, alle zusammen!'),
      ], 'Mitenand und zäme heissen beide «zusammen»: Damit grüsst du eine Gruppe oder verabschiedest dich von ihr. Merci, gliichfalls ist die höfliche Antwort auf gute Wünsche.', greetings),
      complete('Bern heisst offiziell Bundesstadt, weil dort die Schweizer Regierung ihren Sitz hat.', 'Bundesstadt', ['Hauptstadt', 'Residenzstadt'],
        'Bern erfüllt de facto die Rolle einer Hauptstadt, ist aber offiziell nur Bundesstadt. Eine Hauptstadt im üblichen Sinn hat die Schweiz nicht.',
        politics),
      quiz('Wo ist Italienisch die Hauptsprache?', 'Im Tessin und in einigen Tälern Graubündens', ['In Genf und in der Waadt', 'In Basel und Zürich'],
        'Italienisch ist die offizielle Sprache im Tessin und in den südlichen Tälern Graubündens. Wie Schweizerdeutsch werden die dortigen Dialekte meist nur gesprochen, nicht geschrieben.',
        dialects),
      complete('Wenn du mehr als fünf Minuten zu spät kommst, ruf vorher an.', 'fünf Minuten', ['dreissig Minuten', 'zwei Stunden'],
        'Pünktlichkeit ist wichtig, vor allem bei der Arbeit. Private Treffen macht man im Voraus ab, darum schätzt man einen kurzen Anruf, bevor man zu spät kommt.',
        bern),
      fact('Rätoromanisch ist eine der vier Landessprachen der Schweiz.', true,
        'Rätoromanisch wurde 1938 zur vierten Landessprache. Rund 60’000 Menschen sprechen es, die meisten im Kanton Graubünden.',
        romansh),
      quiz('Du grüsst eine Gruppe Nachbarn, die du noch nicht kennst. Was sagst du?', 'Grüezi mitenand!', ['Hoi zäme, wie geht’s?', 'En Guete!'],
        'Grüezi ist der höfliche Gruss, und mitenand («miteinander») spricht die ganze Gruppe an. Hoi zäme wäre die lockere Version unter Freunden.',
        greetings),
    ]),
  ],
}
