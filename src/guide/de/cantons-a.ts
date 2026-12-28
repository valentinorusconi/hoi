import type { Translation } from '../types'

// German texts for ZH to BL, keyed like the English data in ../cantons-a.ts. Pages checked on 17 December 2026, Zurich city on 28 December.
// Where the English data links an English or French page, the German version of the same page is linked instead;
// the other pages are the same as in English.
export const cantons: Translation['cantons'] = {
  ZH: {
    name: 'Zürich',
    capital: 'Zürich',
    offices: {
      portal: { label: 'Kanton Zürich', url: 'https://www.zh.ch/de.html' },
      welcome: { label: 'Willkommen im Kanton Zürich', url: 'https://www.zh.ch/de/migration-integration/willkommen/deutsch.html' },
      migration: { label: 'Migrationsamt', url: 'https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis.html',
      },
      tax: { label: 'Kantonales Steueramt', url: 'https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer.html' },
      premiums: { label: 'SVA Zürich', url: 'https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung.html' },
      schools: {
        label: 'Volksschulamt: Elterninformation',
        url: 'https://www.zh.ch/de/bildung/schulen/volksschule/informationen-fuer-eltern-in-vielen-sprachen/sprachversionen/deutsch.html',
      },
    },
    residents: {
      text: 'Ziehst du aus dem Ausland in die Stadt Zürich? Buche einen Termin beim Personenmeldeamt Zürich Süd. Melde dich nach dem Einzug persönlich an und bring einen Wohnnachweis mit, etwa deinen Mietvertrag. Im übrigen Kanton wendest du dich an deine Gemeinde.',
      source: {
        label: 'Stadt Zürich: Termin und Unterlagen',
        url: 'https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/zuzug.html',
      },
    },
    notes: [
      {
        text: 'Im Kanton Zürich gibt es Prämienverbilligung nur auf Antrag bei der SVA Zürich, für ein Jahr bis 31. März des Folgejahres. Wer laut den letzten definitiven Steuerfaktoren voraussichtlich Anspruch hat, erhält bis Ende Juli ein Formular für das nächste Jahr; alle anderen beantragen sie online.',
        source: {
          label: 'SVA Zürich',
          url: 'https://svazurich.ch/unsere-produkte/weitere-produkte/krankenversicherung--kvg-/praemienverbilligung/anmeldung.html',
        },
      },
      {
        text: 'Zürich verbietet einige Hunderassen. Seit Juni 2025 müssen neue und zuziehende Hundehaltende in der Regel innert 12 Monaten einen Praxiskurs bei bewilligten Ausbildenden abschliessen; wer in den zehn Jahren davor nie sechs Monate einen Hund hielt, besucht zudem innert zwei Monaten einen Theoriekurs.',
        source: { label: 'Kanton Zürich: Hunde', url: 'https://www.zh.ch/de/umwelt-tiere/tiere/haustiere-heimtiere/hunde.html' },
      },
    ],
  },
  BE: {
    name: 'Bern',
    capital: 'Bern',
    offices: {
      portal: { label: 'Kanton Bern', url: 'https://www.be.ch/de/start.html' },
      welcome: { label: 'Hallo Bern', url: 'https://www.hallo-bern.ch/de' },
      migration: { label: 'Migrationsdienst', url: 'https://www.migration.sid.be.ch/de/start.html' },
      roads: {
        label: 'Strassenverkehrs- und Schifffahrtsamt',
        url: 'https://www.svsa.sid.be.ch/de/start/fuehrerausweise/rund-um-fuehrerausweis/umtausch-fuehrerausweis-ausland.html',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://www.sv.fin.be.ch/de/start/themen/quellensteuer.html' },
      premiums: { label: 'Amt für Sozialversicherungen', url: 'https://www.asv.dij.be.ch/de/start/themen/pv.html' },
      schools: { label: 'Hallo Bern: Obligatorische Schule', url: 'https://www.hallo-bern.ch/de/schule-und-bildung/obligatorische-schule' },
    },
    notes: [
      // The German text of the constitution calls Evilard by its German name, Leubringen.
      {
        text: 'Die Amtssprachen des Kantons Bern sind Deutsch und Französisch: Französisch im Berner Jura, beide in Biel/Bienne und Leubringen (Evilard), Deutsch in den übrigen Gemeinden. An Behörden, die für den ganzen Kanton zuständig sind, kannst du dich in beiden Sprachen wenden.',
        source: { label: 'Verfassung des Kantons Bern', url: 'https://www.belex.sites.be.ch/app/de/texts_of_law/101.1' },
      },
      {
        text: 'Im Kanton Bern wird der Anspruch auf Prämienverbilligung normalerweise automatisch anhand deiner definitiven Steuerdaten geprüft. Selbst beantragen musst du sie zum Beispiel, wenn du an der Quelle besteuert wirst oder im Lauf des Jahres aus dem Ausland in den Kanton gezogen bist.',
        source: {
          label: 'Amt für Sozialversicherungen',
          url: 'https://www.asv.dij.be.ch/de/start/themen/pv/pv_besondere-personengruppen.html',
        },
      },
    ],
  },
  LU: {
    name: 'Luzern',
    capital: 'Luzern',
    offices: {
      portal: { label: 'Kanton Luzern', url: 'https://www.lu.ch/' },
      // The German version is the site's start page; `?sc_lang=de` returns an error.
      welcome: { label: 'Grüezi: Kanton Luzern', url: 'https://gruezi.lu.ch/' },
      migration: { label: 'Amt für Migration', url: 'https://migration.lu.ch/' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://strassenverkehrsamt.lu.ch/Strassenverkehr/fuehrer_und_lerner/spezielle_fuehrerausweise/auslaendischer_fuehrerausweis',
      },
      tax: { label: 'Dienststelle Steuern', url: 'https://steuern.lu.ch/natuerlichepersonen/Steuerarten/quellensteuer' },
      premiums: { label: 'WAS Ausgleichskasse Luzern', url: 'https://www.was-luzern.ch/praemienverbilligung' },
      schools: { label: 'Dienststelle Volksschulbildung', url: 'https://volksschulbildung.lu.ch/syst_schulen/ss_schulsystem' },
    },
    notes: [
      {
        text: 'Für die Prämienverbilligung meldest du dich jedes Jahr neu bei der WAS Ausgleichskasse Luzern an, bis 31. Oktober des Vorjahres (für 2027: 31. Oktober 2026). Bei späterer Anmeldung gibt es sie nur für die folgenden Monate; wer aus dem Ausland zuzieht, kann für einen Teil des Jahres Anspruch haben.',
        source: { label: 'WAS Ausgleichskasse Luzern', url: 'https://www.was-luzern.ch/praemienverbilligung' },
      },
      {
        text: 'Im Kanton Luzern ist nur ein Jahr Kindergarten obligatorisch, ab dem August nach dem fünften Geburtstag. Davor können Kinder ein freiwilliges Jahr besuchen, wenn sie die Anforderungen erfüllen, etwa den Schulweg bewältigen und Alltagshandlungen ausführen können.',
        source: {
          label: 'Volksschulbildung: Kindergarten',
          url: 'https://volksschulbildung.lu.ch/syst_schulen/ss_schulsystem/ss_syst_stufen_ilink/ss_syst_stu_kg_bs',
        },
      },
    ],
  },
  UR: {
    name: 'Uri',
    capital: 'Altdorf',
    offices: {
      portal: { label: 'Kanton Uri', url: 'https://www.ur.ch/' },
      welcome: { label: 'Abteilung Integration', url: 'https://www.ur.ch/familiesoziales/2083' },
      migration: { label: 'Abteilung Migration', url: 'https://www.ur.ch/arbeit/6424' },
      roads: { label: 'Amt für Strassen- und Schiffsverkehr', url: 'https://www.ur.ch/dienstleistungen/3229' },
      tax: { label: 'Amt für Steuern', url: 'https://www.ur.ch/finanzen/1576' },
      premiums: { label: 'Sozialversicherungsstelle Uri', url: 'https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: { label: 'Amt für Volksschulen', url: 'https://www.ur.ch/bildung/1298' },
    },
    notes: [
      {
        text: 'Im Kanton Uri erhält, wer am 1. Januar im Kanton wohnt und ordentlich besteuert wird, ohne Anmeldung einen Entscheid über die Prämienverbilligung. Quellenbesteuerte müssen sich bis 30. April anmelden, Personen, die im Lauf des Jahres aus dem Ausland zuziehen, bis 30. Juni.',
        source: { label: 'Sozialversicherungsstelle Uri', url: 'https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      },
      {
        text: 'Im Kanton Uri ist nur ein Jahr Kindergarten obligatorisch; die Gemeinden müssen zusätzlich ein zweites Jahr anbieten.',
        source: { label: 'Kanton Uri: Kindergarten', url: 'https://www.ur.ch/dienstleistungen/4224' },
      },
    ],
  },
  SZ: {
    name: 'Schwyz',
    capital: 'Schwyz',
    offices: {
      portal: { label: 'Kanton Schwyz', url: 'https://www.sz.ch/' },
      welcome: {
        label: 'Amt für Migration: Beratung',
        url: 'https://www.sz.ch/verwaltung/volkswirtschaftsdepartement/amt-fuer-migration/auslaenderwesen/information-und-beratung.html/8756-8758-8802-10373-10961-10965-12497',
      },
      migration: {
        label: 'Amt für Migration',
        url: 'https://www.sz.ch/behoerden/verwaltung/volkswirtschaftsdepartement/amt-fuer-migration.html/8756-8758-8802-10373-10961',
      },
      roads: {
        label: 'Verkehrsamt',
        url: 'https://www.sz.ch/verkehrsamt/strassenverkehr/fahrzeuglenker/fuehrerausweis/auslaendischer-fuehrerausweis.html/8756-8758-8802-9276-9293-12520-12381-12527-12539',
      },
      tax: {
        label: 'Steuerverwaltung',
        url: 'https://www.sz.ch/verwaltung/finanzdepartement/steuerverwaltung/privatpersonen/quellensteuer.html/8756-8758-8802-10332-10354-13197-13432',
      },
      premiums: { label: 'SVA Schwyz', url: 'https://www.sva-sz.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: {
        label: 'Amt für Volksschulen und Sport',
        url: 'https://www.sz.ch/behoerden/verwaltung/bildungsdepartement/amt-fuer-volksschulen-und-sport.html/8756-8758-8802-9466-9467',
      },
    },
    notes: [
      {
        text: 'Im Kanton Schwyz gibt es Prämienverbilligung auf Anmeldung bei der SVA Schwyz, bis 31. Dezember des betreffenden Jahres (31. Dezember 2027 für 2027). Wer sie im Vorjahr erhalten hat, gilt automatisch als angemeldet.',
        source: {
          label: 'SVA Schwyz: Merkblatt IPV 2027',
          url: 'https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Merkblatt-IPV-2027.pdf',
        },
      },
      {
        text: 'Im Kanton Schwyz ist das erste Kindergartenjahr freiwillig, nur das zweite ist obligatorisch: Kinder, die bis 31. Mai fünf werden, beginnen es im folgenden August.',
        source: {
          label: 'Kanton Schwyz: Kindergarten',
          url: 'https://www.sz.ch/behoerden/verwaltung/bildungsdepartement/amt-fuer-volksschulen-und-sport/kindergarten.html/8756-8758-8802-9466-9467-12827',
        },
      },
    ],
  },
  OW: {
    name: 'Obwalden',
    capital: 'Sarnen',
    offices: {
      portal: { label: 'Kanton Obwalden', url: 'https://www.ow.ch/' },
      welcome: { label: 'Integration Obwalden', url: 'https://integration.ow.ch/' },
      migration: { label: 'Abteilung Migration', url: 'https://www.ow.ch/fachbereiche/1822' },
      roads: {
        label: 'Verkehrssicherheitszentrum OW/NW',
        url: 'https://www.vsz.ch/strassenverkehr/fuehrerausweis/privatpersonen/auslaendische-fuehrerausweise',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://www.ow.ch/steuern/3517' },
      premiums: { label: 'Ausgleichskasse Obwalden', url: 'https://www.akow.ch/dienstleistungen/praemienverbilligung' },
      schools: { label: 'Amt für Volks- und Mittelschulen', url: 'https://www.ow.ch/bildung/3467' },
    },
    notes: [
      {
        text: 'Im Kanton Obwalden gibt es Prämienverbilligung nur auf Antrag bei der Ausgleichskasse Obwalden. Wer Anspruch haben könnte, erhält im November eine Einladung mit Login-Daten; für 2027 läuft die Antragsfrist bis 30. April 2027.',
        source: { label: 'Ausgleichskasse Obwalden', url: 'https://www.akow.ch/dienstleistungen/praemienverbilligung' },
      },
      {
        text: 'Im Kanton Obwalden ist nur ein Jahr Kindergarten obligatorisch, und die Gemeinden bieten davor ein freiwilliges Jahr an. Die Schulpflicht dauert zehn Jahre.',
        source: { label: 'Bildungsgesetz Obwalden', url: 'https://gdb.ow.ch/app/de/texts_of_law/410.1' },
      },
    ],
  },
  NW: {
    name: 'Nidwalden',
    capital: 'Stans',
    offices: {
      portal: { label: 'Kanton Nidwalden', url: 'https://www.nw.ch/' },
      welcome: { label: 'Integration Nidwalden', url: 'https://integration.nw.ch/' },
      migration: { label: 'Amt für Justiz, Abteilung Migration', url: 'https://www.nw.ch/amtjustizdienste/1766' },
      roads: {
        label: 'Verkehrssicherheitszentrum OW/NW',
        url: 'https://www.vsz.ch/strassenverkehr/fuehrerausweis/privatpersonen/auslaendische-fuehrerausweise',
      },
      tax: { label: 'Kantonales Steueramt', url: 'https://www.steuern-nw.ch/privatpersonen/quellensteuer/' },
      premiums: { label: 'Ausgleichskasse Nidwalden', url: 'https://www.aknw.ch/dienstleistungen/praemienverbilligung-ipv' },
      schools: { label: 'Amt für Volksschulen und Sport', url: 'https://www.nw.ch/amtschulesportdienste/2339' },
    },
    notes: [
      {
        text: 'Im Kanton Nidwalden gibt es Prämienverbilligung nur auf Gesuch bei der Ausgleichskasse Nidwalden, bis 30. April des betreffenden Jahres. Wer aus dem Ausland zuzieht, muss das Gesuch innert drei Monaten nach der Einreise stellen.',
        source: { label: 'kKVG Nidwalden, Art. 22', url: 'https://gesetze.nw.ch/app/de/texts_of_law/742.1' },
      },
      {
        text: 'Im Kanton Nidwalden dauert die Schulpflicht zehn Jahre und umfasst vom Kindergarten nur das zweite Jahr.',
        source: { label: 'Schulsystem Nidwalden', url: 'https://www.nw.ch/amtschulesportdienste/2339' },
      },
    ],
  },
  GL: {
    name: 'Glarus',
    capital: 'Glarus',
    offices: {
      portal: { label: 'Kanton Glarus', url: 'https://www.gl.ch/' },
      welcome: { label: 'Hallo Glarus', url: 'https://www.hallo-glarus.ch/de' },
      migration: {
        label: 'Abteilung Migration',
        url: 'https://www.gl.ch/verwaltung/sicherheit-und-justiz/justiz/migration.html/1215',
      },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://www.gl.ch/verwaltung/sicherheit-und-justiz/justiz/strassenverkehrsamt/strassenverkehr/fuehrerzulassung/auslaendischer-ausweis/umtausch.html/401',
      },
      tax: {
        label: 'Steuerverwaltung',
        url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/organisation/quellensteuer.html/497',
      },
      premiums: {
        label: 'Steuerverwaltung: Prämienverbilligung',
        url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/individuelle-praemienverbilligung-ipv.html/502',
      },
      schools: {
        label: 'Hallo Glarus: Obligatorische Schule',
        url: 'https://www.hallo-glarus.ch/de/schule-und-bildung/obligatorische-schule',
      },
    },
    notes: [
      {
        text: 'Im Kanton Glarus ist die kantonale Steuerverwaltung für die Prämienverbilligung zuständig. Die meisten müssen sie bis 31. Januar des betreffenden Jahres beantragen; wer Ergänzungsleistungen oder Sozialhilfe bezieht, erhält sie automatisch.',
        source: {
          label: 'Steuerverwaltung: Prämienverbilligung',
          url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/individuelle-praemienverbilligung-ipv.html/502',
        },
      },
    ],
  },
  ZG: {
    name: 'Zug',
    capital: 'Zug',
    offices: {
      portal: { label: 'Kanton Zug', url: 'https://zg.ch/de' },
      welcome: { label: 'Kanton Zug: Neu in Zug', url: 'https://zg.ch/de/migration-integration/neu-in-zug' },
      migration: { label: 'Amt für Migration', url: 'https://zg.ch/de/sicherheitsdirektion/amt-fuer-migration' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://zg.ch/de/mobilitaet-reisen/strassenverkehr/fuehrerausweise#AuslaendischerFuehrerausweis',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://zg.ch/de/steuern-finanzen/steuern/quellensteuer' },
      premiums: { label: 'Ausgleichskasse Zug', url: 'https://www.akzug.ch/dienstleistungen/praemienverbilligung' },
      schools: { label: 'Amt für gemeindliche Schulen', url: 'https://zg.ch/de/bildung/schulen/gemeindliche-schulen' },
    },
    residents: {
      text: 'Im Kanton Zug melden sich ausländische Staatsangehörige, die aus dem Ausland oder einem anderen Kanton zuziehen, nicht bei der Gemeinde an: Unabhängig von ihrer Bewilligung melden sie sich beim kantonalen Amt für Migration, das ihre Unterlagen prüft und die Anmeldung an die Gemeinde weitergibt.',
      source: { label: 'Einwohnerkontrolle Stadt Zug', url: 'https://stadtzug.ch/de/leben/wohnen-umziehen/umziehen/zuzug' },
    },
    notes: [
      {
        text: 'Im Kanton Zug braucht es für die Prämienverbilligung jedes Jahr eine neue Anmeldung, zwischen 1. Februar und 30. April, und Anspruch hat nur, wer am 1. Januar den steuerrechtlichen Wohnsitz im Kanton hatte. Spätere Anmeldungen sind nicht möglich.',
        source: { label: 'Ausgleichskasse Zug', url: 'https://www.akzug.ch/dienstleistungen/praemienverbilligung' },
      },
      {
        text: 'Im Kanton Zug beginnt die Schulpflicht mit einem Jahr Kindergarten: Kinder, die bis Ende Februar fünf werden, müssen ihn ab August besuchen, Kinder, die bis 31. Mai fünf werden, dürfen. Alle Gemeinden bieten davor zusätzlich ein freiwilliges Jahr an.',
        source: {
          label: 'Kanton Zug: Kindergarten',
          url: 'https://zg.ch/de/bildung/schulen/gemeindliche-schulen/eintritt-kindergarten',
        },
      },
    ],
  },
  // Every page in English is French; all have a German version on the same sites.
  FR: {
    name: 'Freiburg',
    capital: 'Freiburg',
    offices: {
      portal: { label: 'Staat Freiburg', url: 'https://www.fr.ch/de' },
      welcome: { label: 'Hello Freiburg', url: 'https://www.fr.ch/de/hello-freiburg' },
      migration: { label: 'Amt für Bevölkerung und Migration', url: 'https://www.fr.ch/de/sjsd/bma' },
      roads: { label: 'Amt für Strassenverkehr und Schifffahrt', url: 'https://www.ocn.ch/de/wechsel-von/land-ankunft-der-schweiz' },
      tax: { label: 'Kantonale Steuerverwaltung', url: 'https://www.fr.ch/de/steuern/quellensteuer' },
      premiums: {
        label: 'Kantonale Ausgleichskasse Freiburg',
        url: 'https://www.ecasfr.ch/de/Versicherungen/Pramienverbilligungen-in-der-Krankenversicherung/Praemienverbilligungen-in-der-Krankenversicherung.html',
      },
      schools: { label: 'Staat Freiburg: Obligatorische Schule', url: 'https://www.fr.ch/de/bildung-und-schulen/obligatorische-schule' },
    },
    residents: {
      text: 'Im Kanton Freiburg melden sich ausländische Staatsangehörige, die aus dem Ausland oder einem anderen Kanton zuziehen, zuerst beim kantonalen Amt für Bevölkerung und Migration (BMA) und dann bei ihrer Gemeinde an, alles innert zwei Wochen.',
      source: {
        label: 'Hello Freiburg: Anmeldung',
        url: 'https://www.fr.ch/de/hello-freiburg/neu-im-kanton-freiburg/melden-sie-sich-an',
      },
    },
    notes: [
      {
        text: 'Im Kanton Freiburg braucht es für die Prämienverbilligung einen Antrag an die kantonale Ausgleichskasse, der bis 31. August des laufenden Jahres eintreffen muss. Bei Personen, die bereits eine erhalten, wird das nächste Jahr automatisch geprüft.',
        source: {
          label: 'Kantonale Ausgleichskasse Freiburg',
          url: 'https://www.ecasfr.ch/de/Versicherungen/Pramienverbilligungen-in-der-Krankenversicherung/Praemienverbilligungen-in-der-Krankenversicherung.html',
        },
      },
      {
        text: 'Die Amtssprachen des Kantons Freiburg sind Französisch und Deutsch. Amtssprache jeder Gemeinde ist Französisch oder Deutsch, in Gemeinden mit einer bedeutenden angestammten Minderheit können es beide sein; an kantonsweit zuständige Behörden kannst du dich in beiden Sprachen wenden.',
        source: { label: 'Verfassung des Kantons Freiburg', url: 'https://bdlf.fr.ch/app/de/texts_of_law/10.1' },
      },
    ],
  },
  SO: {
    name: 'Solothurn',
    capital: 'Solothurn',
    offices: {
      portal: { label: 'Kanton Solothurn', url: 'https://so.ch/' },
      welcome: {
        label: 'Anlaufstellen für Integration',
        url: 'https://so.ch/verwaltung/departement-des-innern/amt-fuer-gesellschaft-und-soziales/integration-und-gleichstellung/integrationsfoerderung/anlaufstellen/',
      },
      migration: { label: 'Migrationsamt', url: 'https://so.ch/verwaltung/departement-des-innern/migrationsamt/' },
      roads: {
        label: 'Motorfahrzeugkontrolle',
        url: 'https://so.ch/verwaltung/bau-und-justizdepartement/motorfahrzeugkontrolle/fuehrerinnen-und-fuehrer/fahrzeugfuehrerinnen-und-fahrzeugfuehrer/umtausch-des-auslaendischen-fuehrerausweises/',
      },
      tax: {
        label: 'Steueramt',
        url: 'https://so.ch/verwaltung/finanzdepartement/steueramt/quellensteuer/formulare-arbeitnehmende/',
      },
      premiums: { label: 'Ausgleichskasse des Kantons Solothurn', url: 'https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv' },
      schools: {
        label: 'Volksschulamt',
        url: 'https://so.ch/verwaltung/departement-fuer-bildung-kultur-und-sport/volksschulamt/',
      },
    },
    notes: [
      {
        text: 'Im Kanton Solothurn schickt die Ausgleichskasse AKSO allen, die laut rechtskräftigen Steuerdaten voraussichtlich Anspruch auf Prämienverbilligung haben, ein Antragsformular; es muss innert 30 Tagen zurück. Quellenbesteuerte beantragen sie selbst, von Mai bis 31. Dezember des Anspruchsjahres.',
        source: { label: 'Ausgleichskasse des Kantons Solothurn', url: 'https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv' },
      },
    ],
  },
  BS: {
    name: 'Basel-Stadt',
    capital: 'Basel',
    offices: {
      portal: { label: 'Kanton Basel-Stadt', url: 'https://www.bs.ch/' },
      welcome: {
        label: 'Neu im Kanton Basel-Stadt',
        url: 'https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/neuinbasel',
      },
      migration: { label: 'Migrationsamt', url: 'https://www.bs.ch/jsd/bdm/migrationsamt' },
      roads: {
        label: 'Motorfahrzeugkontrolle',
        url: 'https://www.bs.ch/themen/mobilitaet/fuehrerausweise/umtausch-schweizer-fuehrerausweis',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://www.bs.ch/themen/arbeit-und-steuern/quellensteuer' },
      premiums: { label: 'Amt für Sozialbeiträge', url: 'https://www.bs.ch/themen/finanzielle-hilfe/leistungen/praemienverbilligung' },
      schools: {
        label: 'Erziehungsdepartement: Schulsystem',
        url: 'https://www.bs.ch/themen/bildung-und-kinderbetreuung/schule/das-schulsystem',
      },
    },
    residents: {
      text: 'In der Stadt Basel ist das kantonale Einwohneramt die Einwohnerkontrolle. Wer nach Riehen oder Bettingen zieht, kann sich dort oder bei der Gemeinde anmelden, doch ausländische Staatsangehörige aus dem Ausland müssen persönlich zum Einwohneramt, damit es ihre biometrischen Daten erfasst.',
      source: {
        label: 'Einwohneramt Basel-Stadt',
        url: 'https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt/anmeldeformular-pdf-fuer-nicht-digitale-anmeldung-im-kanton-basel-stadt',
      },
    },
    notes: [
      {
        text: 'Basel-Stadt hat einen Mindestlohn für Arbeit im Kanton: brutto CHF 22.50 pro Stunde ab 1. Januar 2027 (2026: CHF 22.20), bei Stundenlohn plus Ferienzuschlag. Er gilt nicht in Branchen mit einem allgemeinverbindlichen Gesamtarbeitsvertrag.',
        source: { label: 'Mindestlohn Basel-Stadt', url: 'https://www.bs.ch/wsu/awa/arbeitsbeziehungen/loehne/mindestlohn' },
      },
      {
        text: 'Im Kanton Basel-Stadt gibt es Prämienverbilligung nur auf Antrag beim Amt für Sozialbeiträge, ab dem Monat nach dem Antrag. Ziehst du aus dem Ausland zu und stellst den Antrag innert drei Monaten, gilt sie ab Versicherungsbeginn; aus einem anderen Kanton erst ab dem nächsten 1. Januar.',
        source: { label: 'Amt für Sozialbeiträge', url: 'https://www.bs.ch/themen/finanzielle-hilfe/leistungen/praemienverbilligung' },
      },
    ],
  },
  BL: {
    name: 'Basel-Landschaft',
    capital: 'Liestal',
    offices: {
      portal: { label: 'Kanton Basel-Landschaft', url: 'https://www.baselland.ch/' },
      welcome: { label: 'Hallo Baselland', url: 'https://www.hallo-baselland.ch/de' },
      // The office is now called Amt für Migration, Integration und Bürgerrecht (AMIB), too long for a label.
      migration: {
        label: 'Amt für Migration (AMIB)',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/amt_fuer_migration',
      },
      roads: {
        label: 'Motorfahrzeugkontrolle',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/motorfahrzeugkontrolle/fuehrer-und-lernfahrausweise/motorfahrzeugfuehrer-aus-dem-ausland',
      },
      tax: {
        label: 'Steuerverwaltung',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/finanz-und-kirchendirektion/steuerverwaltung/quellensteuer',
      },
      premiums: {
        label: 'SVA Basel-Landschaft',
        url: 'https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv',
      },
      schools: {
        label: 'Hallo Baselland: Obligatorische Schule',
        url: 'https://www.hallo-baselland.ch/de/schule-und-bildung/obligatorische-schule',
      },
    },
    notes: [
      {
        text: 'Im Kanton Basel-Landschaft stellt, wer aus einem anderen Kanton zuzieht oder aus dem Ausland und nicht quellenbesteuert ist, bei der SVA Basel-Landschaft ein schriftliches Gesuch um Prämienverbilligung für das Jahr nach dem Zuzug, bis 31. Dezember jenes Jahres.',
        source: {
          label: 'SVA Basel-Landschaft',
          url: 'https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv/zuziehende-personen',
        },
      },
    ],
  },
}
