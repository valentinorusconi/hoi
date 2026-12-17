import type { Translation } from '../types'

// German texts for SH to JU, keyed like the English data in ../cantons-b.ts. Every page was opened on 17 December 2026.
// Where the English data links an English or French page with a German version (welcome guides, Graubünden's portal,
// Valais, the Valais law and Bonjour Jura), the German version is linked; the other pages are the same as in English.
// Office names of French- and Italian-only pages are given in German, because the original names don't fit in a label
// together with the language. Pages that exist in English and French but not in German are marked "(auf Englisch)".
export const cantons: Translation['cantons'] = {
  SH: {
    name: 'Schaffhausen',
    capital: 'Schaffhausen',
    offices: {
      portal: { label: 'Kanton Schaffhausen', url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen-1756-DE.html' },
      // The German version of the guide is the site's root; /de returns 404.
      welcome: { label: 'Willkommen in Schaffhausen', url: 'https://willkommen-sh.ch/' },
      migration: {
        label: 'Migrationsamt und Passbüro',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Departement-des-Innern/Migrationsamt-und-Passb-ro-3454-DE.html',
      },
      roads: {
        label: 'Strassenverkehrs- und Schifffahrtsamt',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Baudepartement/Strassenverkehrs--und-Schifffahrtsamt-19523377-DE.html',
      },
      tax: {
        label: 'Steuerverwaltung',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Finanzdepartement/Steuerverwaltung/Quellensteuer-21813710-DE.html',
      },
      premiums: { label: 'SVA Schaffhausen', url: 'https://www.svash.ch/ipv/' },
      schools: { label: 'Willkommen in Schaffhausen: Schule', url: 'https://willkommen-sh.ch/schule' },
    },
    notes: [
      {
        text: 'Im Kanton Schaffhausen gibt es Prämienverbilligung auf Antrag. Die SVA Schaffhausen schickt Ende Januar allen, die voraussichtlich Anspruch haben, ein Antragsformular und schaltet es für alle anderen etwa Mitte Februar online auf; die Frist endet am 30. April.',
        source: { label: 'SVA Schaffhausen', url: 'https://www.svash.ch/ipv/anmeldung/' },
      },
    ],
  },
  AR: {
    name: 'Appenzell Ausserrhoden',
    capital: 'Herisau',
    offices: {
      portal: { label: 'Kanton Appenzell Ausserrhoden', url: 'https://ar.ch/' },
      // Not hallo-ar.ch: it calls the first kindergarten year voluntary, but the school act in force since 2023 makes both compulsory.
      welcome: {
        label: 'Informationsstelle Integration INFI',
        url: 'https://ar.ch/verwaltung/departement-gesundheit-und-soziales/amt-fuer-soziales/abteilung-chancengleichheit/integration-migrationsbevoelkerung/kantonales-integrationsprogramm-kip/informationsstelle-integration-infi/',
      },
      migration: {
        label: 'Abteilung Migration',
        url: 'https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/',
      },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://ar.ch/verwaltung/departement-inneres-und-sicherheit/strassenverkehrsamt/fuehrerausweis/auslaendischer-fuehrerausweis/',
      },
      tax: {
        label: 'Steuerverwaltung',
        url: 'https://ar.ch/verwaltung/departement-finanzen/steuerverwaltung/formulare-und-wegleitungen/quellensteuer/',
      },
      premiums: { label: 'Sozialversicherungen AR', url: 'https://www.sovar.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: {
        label: 'Amt für Volksschule und Sport',
        url: 'https://ar.ch/verwaltung/departement-bildung-und-kultur/amt-fuer-volksschule-und-sport/',
      },
    },
    notes: [
      {
        text: 'Im Kanton Appenzell Ausserrhoden werden Kinder, die bis 30. April vier Jahre alt werden, auf Beginn des nächsten Schuljahres schulpflichtig; die zwei Jahre Kindergarten sind obligatorisch.',
        source: { label: 'Volksschulgesetz', url: 'https://ar.clex.ch/app/de/texts_of_law/412.00' },
      },
      {
        text: 'Im Kanton Appenzell Ausserrhoden muss die Prämienverbilligung jedes Jahr neu bei der SOVAR beantragt werden, bis 31. März. Wer aus dem Ausland zuzieht, kann ab dem Monat der Antragstellung Anspruch geltend machen.',
        source: { label: 'Sozialversicherungen AR', url: 'https://www.sovar.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      },
    ],
  },
  AI: {
    name: 'Appenzell Innerrhoden',
    capital: 'Appenzell',
    offices: {
      portal: { label: 'Kanton Appenzell Innerrhoden', url: 'https://www.ai.ch/' },
      welcome: { label: 'Fachstelle Integration', url: 'https://www.ai.ch/themen/auslaender/integration' },
      migration: { label: 'Fachbereich Bevölkerungsdienste', url: 'https://www.ai.ch/themen/auslaender/einreise-und-aufenthalt' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://www.ai.ch/themen/mobilitaet-und-verkehr/strassenverkehr/fuehrerausweise/umschrieb-auslaendischer-fuehrerausweise',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://www.ai.ch/themen/steuern/steuerarten/quellensteuer' },
      premiums: {
        label: 'Gesundheitsamt',
        url: 'https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung',
      },
      schools: { label: 'Volksschulamt', url: 'https://www.ai.ch/themen/bildung/eltern-und-schule' },
    },
    // The decree is the Standeskommissionsbeschluss über Niederlassung und Aufenthalt der Schweizerbürger; its art. 1
    // covers everyone who must register.
    residents: {
      text: 'Im Kanton Appenzell Innerrhoden führt eine einzige Stelle, die Einwohnerkontrolle Appenzell, das Register für den ganzen inneren Landesteil; wer dorthin zieht, meldet sich also bei ihr an. Nur die Bezirksverwaltung Oberegg führt ein eigenes Register.',
      source: { label: 'Beschluss über Niederlassung, Art. 1–2', url: 'https://ai.clex.ch/app/de/texts_of_law/142.001' },
    },
    notes: [
      {
        text: 'Der Kanton Appenzell Innerrhoden gewährt die Prämienverbilligung automatisch: Das Gesundheitsamt ermittelt, wer Anspruch hat, und informiert die Berechtigten; du musst keinen Antrag stellen.',
        source: {
          label: 'Gesundheitsamt',
          url: 'https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung',
        },
      },
      {
        text: 'Im Kanton Appenzell Innerrhoden ist nur ein Jahr Kindergarten obligatorisch: Kinder, die vor dem 1. April fünf werden, besuchen ihn ab Beginn des nächsten Schuljahres. Die Schulgemeinden bieten zudem ein freiwilliges erstes Jahr an, das fast alle Kinder besuchen.',
        source: { label: 'Volksschulamt: Kindergarten', url: 'https://www.ai.ch/themen/bildung/schulwesen/kindergarten' },
      },
    ],
  },
  SG: {
    name: 'St. Gallen',
    capital: 'St. Gallen',
    offices: {
      portal: { label: 'Kanton St. Gallen', url: 'https://www.sg.ch/' },
      welcome: { label: 'hallo.sg.ch: Leben im Kanton St. Gallen', url: 'https://www.hallo.sg.ch/de.html' },
      migration: { label: 'Migrationsamt', url: 'https://www.sg.ch/sicherheit/einreise-aufenthalt-ausreise.html' },
      roads: {
        label: 'Strassenverkehrs- und Schifffahrtsamt',
        url: 'https://www.sg.ch/verkehr/strassenverkehr/fuehrerausweise/umschreibung_vom_ausland.html',
      },
      tax: { label: 'Kantonales Steueramt', url: 'https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html' },
      premiums: { label: 'SVA St. Gallen', url: 'https://www.svasg.ch/produkte/ipv/' },
      schools: {
        label: 'hallo.sg.ch: Obligatorische Schule',
        url: 'https://www.hallo.sg.ch/de/schule-bildung/obligatorische-schule.html',
      },
    },
    notes: [
      {
        text: 'Im Kanton St. Gallen gibt es Prämienverbilligung auf Antrag bei der SVA St. Gallen, die Personen mit voraussichtlichem Anspruch anschreibt. Anträge bis 31. März gelten für das ganze Jahr; wer im Lauf des Jahres aus dem Ausland zuzieht, hat ab dem Monat des Antrags Anspruch.',
        source: { label: 'SVA St. Gallen', url: 'https://www.svasg.ch/produkte/ipv/' },
      },
    ],
  },
  GR: {
    name: 'Graubünden',
    capital: 'Chur',
    offices: {
      portal: { label: 'Kanton Graubünden', url: 'https://www.gr.ch/DE/Seiten/welcome.aspx' },
      // Not hallo.gr.ch: it still says school is compulsory from 7 to 16, without kindergarten (compulsory since August 2025).
      welcome: {
        label: 'Fachstelle Integration Graubünden',
        url: 'https://www.gr.ch/DE/themen/Integration/dienstleistungen/infoint/Seiten/default.aspx',
      },
      migration: {
        label: 'Amt für Migration und Zivilrecht',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/djsg/afm/dienstleistungen/Einreise_Aufenthalt/Seiten/default.aspx',
      },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/djsg/stva/fuehrerausweis/fuehrerausweis/Seiten/ausland.aspx',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://www.gr.ch/DE/institutionen/verwaltung/dfg/stv/Seiten/startseite.aspx' },
      premiums: { label: 'SVA Graubünden', url: 'https://www.sva.gr.ch/praemienverbilligung.html' },
      schools: {
        label: 'Amt für Volksschule und Sport',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/ekud/avs/Seiten/startseite.aspx',
      },
    },
    notes: [
      {
        text: 'Graubünden hat drei Amtssprachen: Deutsch, Rätoromanisch und Italienisch. Jede Gemeinde legt ihre Amts- und Schulsprache fest; je nach Wohnort unterrichten die öffentlichen Schulen deshalb auf Deutsch, Rätoromanisch oder Italienisch.',
        source: {
          label: 'Amt für Volksschule und Sport',
          url: 'https://www.gr.ch/DE/institutionen/verwaltung/ekud/avs/Schulbetrieb/sprachen/Seiten/default.aspx',
        },
      },
      {
        text: 'Seit August 2025 ist der Kindergarten im Kanton Graubünden obligatorisch: zwei Jahre, ab August des Jahres, in dem ein Kind fünf wird.',
        source: { label: 'Volksschulgesetz', url: 'https://www.gr-lex.gr.ch/app/de/texts_of_law/421.000' },
      },
      {
        text: 'Im Kanton Graubünden gibt es Prämienverbilligung auf Antrag bei der SVA Graubünden. Der Antrag für ein Jahr muss bis 31. Dezember desselben Jahres bei der SVA Graubünden eintreffen.',
        source: {
          label: 'SVA Graubünden: Wegleitung (PDF)',
          url: 'https://www.sva.gr.ch/files/sva/dienstleistungen/07_ipv/ipv_wegleitung_d.pdf',
        },
      },
    ],
  },
  AG: {
    name: 'Aargau',
    capital: 'Aarau',
    offices: {
      portal: { label: 'Kanton Aargau', url: 'https://www.ag.ch/' },
      welcome: { label: 'Hallo Aargau', url: 'https://www.hallo-aargau.ch/de' },
      migration: { label: 'Amt für Migration und Integration', url: 'https://www.ag.ch/de/themen/migration-integration/aufenthalt' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://www.ag.ch/de/themen/mobilitaet-verkehr/strassenverkehr/fuehrerausweise?dl=umtausch-eines-auslaendischen-fuehrerausweises-4b37e8a6-61a8-426b-8296-1dcc152c13d3_de',
      },
      tax: {
        label: 'Kantonales Steueramt',
        url: 'https://www.ag.ch/de/themen/steuern-finanzen/steuern/qellensteuern-abwickeln/quellensteuerpflichtige-personen',
      },
      premiums: { label: 'SVA Aargau', url: 'https://www.sva-aargau.ch/pv' },
      schools: {
        label: 'Hallo Aargau: Obligatorische Schule',
        url: 'https://www.hallo-aargau.ch/de/schule-und-bildung/obligatorische-schule',
      },
    },
    notes: [
      {
        text: 'Im Kanton Aargau meldest du dich jedes Jahr für die Prämienverbilligung an, online mit einem Code, den die SVA Aargau voraussichtlich Berechtigten schickt oder auf Bestellung zustellt; für 2027 bis 31. Dezember 2026. Wer neu im Kanton ist, braucht keinen Code und nutzt den Änderungsantrag der SVA.',
        source: { label: 'SVA Aargau', url: 'https://www.sva-aargau.ch/informationsblattpv' },
      },
    ],
  },
  TG: {
    name: 'Thurgau',
    capital: 'Frauenfeld',
    offices: {
      portal: { label: 'Kanton Thurgau', url: 'https://www.tg.ch/' },
      // The page links the welcome guide in 13 languages, German included; the guide itself is a 32 MB PDF.
      welcome: {
        label: 'Grüezi im Kanton Thurgau',
        url: 'https://migrationsamt.tg.ch/integration/migrationsbevoelkerung.html/9971/l/de',
      },
      migration: { label: 'Migrationsamt', url: 'https://migrationsamt.tg.ch/einreise-und-aufenthalt.html/11463' },
      roads: {
        label: 'Strassenverkehrsamt',
        url: 'https://strassenverkehrsamt.tg.ch/fuehrerzulassung/fuehrerausweis/umtausch-auslaendischer-fuehrerausweis.html/13128',
      },
      tax: { label: 'Steuerverwaltung', url: 'https://steuerverwaltung.tg.ch/hauptrubrik-1/quellensteuern.html/2876' },
      premiums: {
        label: 'Amt für Gesundheit',
        url: 'https://gesundheit.tg.ch/bevoelkerung/krankenversicherung/praemienverbilligung.html/5578',
      },
      schools: { label: 'Amt für Volksschule', url: 'https://av.tg.ch/themen/informationen-fuer-eltern.html/17599' },
    },
    notes: [
      {
        text: 'Im Kanton Thurgau gibt es Prämienverbilligung nur auf Antrag, jedes Jahr neu: Im Frühjahr schicken die Gemeinden voraussichtlich Berechtigten ein Formular, das bis 31. Dezember zurück muss. Ausser bei einer Bewilligung L hat für ein Jahr nur Anspruch, wer am 1. Januar im Kanton Thurgau wohnte.',
        source: {
          label: 'Amt für Gesundheit',
          url: 'https://gesundheit.tg.ch/bevoelkerung/krankenversicherung/praemienverbilligung.html/5578',
        },
      },
      {
        text: 'Im Kanton Thurgau beginnen Kinder, die bis 31. Juli vier werden, im August zwei obligatorische Jahre Kindergarten. Die Eltern können den Eintritt ohne Begründung um ein Jahr verschieben, wenn sie das der Schulbehörde bis 1. März mitteilen.',
        source: { label: 'Amt für Volksschule: Schuleintritt', url: 'https://av.tg.ch/themen/schuleintritt.html/13462' },
      },
    ],
  },
  // Every page is Italian only; the /dfe/de/ paths belong to the economics division, not to a German version.
  TI: {
    name: 'Tessin',
    capital: 'Bellinzona',
    offices: {
      portal: { label: 'Kanton Tessin (auf Italienisch)', url: 'https://www.ti.ch/' },
      welcome: {
        label: 'Integrationsdienst (auf Italienisch)',
        url: 'https://www4.ti.ch/di/integrazione-degli-stranieri/prima-informazione',
      },
      migration: { label: 'Migrationsamt (auf Italienisch)', url: 'https://www4.ti.ch/di/spop/chi-siamo/ufficio-della-migrazione' },
      roads: { label: 'Strassenverkehrsamt (auf Italienisch)', url: 'https://www4.ti.ch/di/sc/conducenti/licenza-di-condurre-estera' },
      tax: {
        label: 'Amt für Quellensteuer (auf Italienisch)',
        url: 'https://www4.ti.ch/dfe/dc/dichiarazione/imposte-alla-fonte-1/informazioni-sullimposte-alla-fonte/',
      },
      premiums: {
        label: 'Sozialversicherung IAS (auf Italienisch)',
        url: 'https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/riduzione-dei-premi-dellassicurazione-malattia-ripam/',
      },
      schools: { label: 'Schulabteilung (auf Italienisch)', url: 'https://www4.ti.ch/decs/ds/divisione' },
    },
    register: {
      label: 'Einwohnerreglement (auf Italienisch)',
      url: 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/18',
    },
    notes: [
      {
        text: 'Das Tessin hat einen Mindestlohn, der vom Wirtschaftszweig abhängt: Ab 1. Januar 2027 beträgt er zwischen CHF 20.50 und 21.00 brutto pro Stunde.',
        source: {
          label: 'USML: Mindestlohn (auf Italienisch)',
          url: 'https://www4.ti.ch/dfe/de/usml/salariominimo/salario-minimo-cantonale/',
        },
      },
      {
        text: 'Im Tessin beantragst du die Prämienverbilligung (RIPAM) bis 31. Dezember des Vorjahres beim IAS. Bei einem späteren Antrag beginnt sie erst im Monat nach dem Antrag.',
        source: {
          label: 'Sozialversicherung IAS (auf Italienisch)',
          url: 'https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/riduzione-dei-premi-dellassicurazione-malattia-ripam/',
        },
      },
      {
        text: 'Im Tessin beginnt die Schulpflicht mit vier Jahren: Kinder, die bis 31. Juli vier werden, besuchen zwei obligatorische Jahre Scuola dell’infanzia (Kindergarten); ein freiwilliges erstes Jahr steht schon Dreijährigen offen.',
        source: {
          label: 'Schulabteilung (auf Italienisch)',
          url: 'https://www4.ti.ch/decs/ds/harmos/harmos/armonizzazione-delle-strutture',
        },
      },
    ],
  },
  // vd.ch has no German pages; the welcome portal exists only in English and French (vaud-bienvenue.ch).
  VD: {
    name: 'Waadt',
    capital: 'Lausanne',
    offices: {
      portal: { label: 'Kanton Waadt (auf Französisch)', url: 'https://www.vd.ch/' },
      welcome: { label: 'BCI: Willkommensportal (auf Englisch)', url: 'https://www.vaud-welcome.ch/' },
      migration: { label: 'Bevölkerungsamt (auf Französisch)', url: 'https://www.vd.ch/population/population-etrangere/entree-et-sejour' },
      roads: {
        label: 'Strassenverkehrsamt (auf Französisch)',
        url: 'https://www.vd.ch/mobilite/automobile-et-navigation/permis/echanger-un-permis-etranger',
      },
      tax: {
        label: 'Steuerverwaltung (auf Französisch)',
        url: 'https://www.vd.ch/etat-droit-finances/impots/impots-pour-les-individus/les-impots-les-differents-types-dimpots/imposition-pour-les-travailleurs-etrangers',
      },
      premiums: {
        label: 'OVAM (auf Französisch)',
        url: 'https://www.vd.ch/sante-soins-et-handicap/assurance-maladie/subside-a-lassurance-maladie',
      },
      schools: {
        label: 'Obligatorische Schule (auf Französisch)',
        url: 'https://www.vd.ch/formation/enseignement-obligatoire-et-pedagogie-specialisee/rejoindre-lecole-obligatoire',
      },
    },
    // The cantonal welcome portal states the 8 days for newcomers from abroad (ID "with entry visa, if applicable").
    register: { label: 'BCI: Willkommensportal (auf Englisch)', url: 'https://www.vaud-welcome.ch/' },
    notes: [
      {
        text: 'Im Kanton Waadt gibt es Prämienverbilligung auf Antrag, online oder bei der Sozialversicherungsagentur deiner Region (agence d’assurances sociales). Sie beginnt am ersten Tag des zweiten Monats nach dem Antragsmonat.',
        source: {
          label: 'OVAM (auf Französisch)',
          url: 'https://www.vd.ch/sante-soins-et-handicap/assurance-maladie/subside-a-lassurance-maladie',
        },
      },
    ],
  },
  // vs.ch and lex.vs.ch have German versions of every page; the Caisse de compensation's premium page has a German
  // switch that only leads back to the French page, so it stays French.
  VS: {
    name: 'Wallis',
    capital: 'Sitten',
    offices: {
      portal: { label: 'Kanton Wallis', url: 'https://www.vs.ch/de/' },
      welcome: { label: 'Bevölkerung und Migration: Integration', url: 'https://www.vs.ch/de/web/spm/integration' },
      migration: { label: 'Dienststelle Bevölkerung und Migration', url: 'https://www.vs.ch/de/web/spm/entree-et-sejour' },
      roads: { label: 'Dienststelle für Strassenverkehr', url: 'https://www.vs.ch/de/web/scn/permis-de-conduire-etranger' },
      tax: { label: 'Kantonale Steuerverwaltung', url: 'https://www.vs.ch/de/web/scc/quelle' },
      premiums: {
        label: 'Ausgleichskasse (auf Französisch)',
        url: 'https://www.avsvalais.ch/fr/Assurances/RIP-Reduction-individuelle-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-caisse-maladie.html',
      },
      schools: { label: 'Dienststelle für Unterrichtswesen', url: 'https://www.vs.ch/de/web/se' },
    },
    notes: [
      {
        text: 'Das Wallis ist zweisprachig: Die öffentlichen Schulen unterrichten im französischsprachigen Teil des Kantons auf Französisch und im deutschsprachigen Teil, dem Oberwallis, auf Deutsch.',
        source: { label: 'Gesetz über die Primarschule, Art. 29', url: 'https://lex.vs.ch/app/de/texts_of_law/411.0' },
      },
      {
        text: 'Das Wallis verbietet die Haltung von 12 Hunderassen, die es als potenziell gefährlich einstuft, etwa Rottweiler, Dobermann und Pit Bull Terrier, sowie von Kreuzungen dieser Rassen, einschliesslich des American Bully. Einzige Ausnahme sind Ferienaufenthalte von bis zu 30 Tagen pro Jahr.',
        source: { label: 'DVSV: Veterinärwesen', url: 'https://www.vs.ch/de/web/scav/veterinaerwesen/oeffentliche-sicherheit' },
      },
      {
        text: 'Im Wallis wird die Prämienverbilligung meist automatisch anhand der Steuerdaten gewährt. Quellenbesteuerte (Bewilligungen B, L, F und N) müssen sie bis 31. Dezember des betreffenden Jahres bei der Ausgleichskasse beantragen.',
        source: {
          label: 'Ausgleichskasse (auf Französisch)',
          url: 'https://www.avsvalais.ch/fr/Assurances/RIP-Reduction-individuelle-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-caisse-maladie.html',
        },
      },
    ],
  },
  // ne.ch and scan-ne.ch are French only.
  NE: {
    name: 'Neuenburg',
    capital: 'Neuenburg',
    offices: {
      portal: { label: 'Kanton Neuenburg (auf Französisch)', url: 'https://www.ne.ch/' },
      welcome: {
        label: 'Integrationsdienst (auf Französisch)',
        url: 'https://www.ne.ch/themes/migration-et-integration/integration-dans-le-canton-de-neuchatel/arrivee-dans-le-canton-de-neuchatel',
      },
      migration: { label: 'Migrationsamt (auf Französisch)', url: 'https://www.ne.ch/autorites/decs/smig/ocse' },
      roads: {
        label: 'Strassenverkehrsamt (auf Französisch)',
        url: 'https://www.scan-ne.ch/conducteur/permis/obtenir-un-permis/permis-etrangers/echange-du-permis-etranger-contre-permis-suisse-voiture-ou-moto/',
      },
      tax: {
        label: 'Steuerverwaltung (auf Französisch)',
        url: 'https://www.ne.ch/themes/impots/impot-la-source-et-frontaliers/impot-la-source',
      },
      premiums: {
        label: 'OCAB (auf Französisch)',
        url: 'https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal',
      },
      schools: {
        label: 'Obligatorische Schule (auf Französisch)',
        url: 'https://www.ne.ch/themes/scolarite-et-formation/scolarite-obligatoire-et-pedagogie-specialisee/frequenter-lecole-obligatoire/commencer-lecole',
      },
    },
    notes: [
      {
        text: 'Neuenburg hat einen kantonalen Mindestlohn, der jedes Jahr der Teuerung angepasst wird: brutto CHF 21.35 pro Stunde im Jahr 2026 und CHF 21.52 im Jahr 2027. In Landwirtschaft, Weinbau und Gartenbau gelten tiefere Mindestlöhne.',
        source: {
          label: 'Mindestlohn 2027 (PDF, auf Französisch)',
          url: 'https://www.ne.ch/sites/default/files/2026-11/M%C3%A9mento%20sur%20le%20salaire%20minimum%20cantonal%202027.pdf',
        },
      },
      {
        text: 'Neuenburg berechnet die Prämienverbilligung anhand der Steuerveranlagung und schreibt die Berechtigten an; sie müssen den Antworttalon innert 30 Tagen zurückschicken. Wer neu im Kanton ist oder an der Quelle besteuert wird, erhält keinen Brief und stellt den Antrag beim regionalen Sozialschalter.',
        source: {
          label: 'OCAB (auf Französisch)',
          url: 'https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal',
        },
      },
      {
        text: 'Im Kanton Neuenburg kommen Kinder im August in die Schule, wenn sie bis 31. Juli vier werden. Ein früherer Eintritt ist nicht möglich; für einen Aufschub um ein Jahr braucht es bis 30. April ein schriftliches Gesuch mit Arztzeugnis.',
        source: {
          label: 'Obligatorische Schule (auf Französisch)',
          url: 'https://www.ne.ch/themes/scolarite-et-formation/scolarite-obligatoire-et-pedagogie-specialisee/frequenter-lecole-obligatoire/commencer-lecole',
        },
      },
    ],
  },
  // ge.ch has no German pages; the welcome page also exists in French, Italian, Portuguese and Spanish, the OCPM page in
  // French.
  GE: {
    name: 'Genf',
    capital: 'Genf',
    offices: {
      portal: { label: 'Kanton Genf (auf Französisch)', url: 'https://www.ge.ch/' },
      welcome: { label: 'Willkommen in Genf (auf Englisch)', url: 'https://www.ge.ch/en/welcome-geneva' },
      migration: { label: 'OCPM: Ankunft melden (auf Englisch)', url: 'https://www.ge.ch/en/announcing-my-arrival-ocpm' },
      roads: { label: 'Strassenverkehrsamt (auf Französisch)', url: 'https://www.ge.ch/echanger-son-permis-conduire-etranger' },
      tax: { label: 'Steuerverwaltung (auf Französisch)', url: 'https://www.ge.ch/impot-source' },
      premiums: {
        label: 'Krankenversicherung (auf Französisch)',
        url: 'https://www.ge.ch/informations-generales-subside-assurance-maladie',
      },
      schools: { label: 'Bildungsdepartement (auf Französisch)', url: 'https://www.ge.ch/inscrire-mon-enfant-ecole-primaire' },
    },
    residents: {
      text: 'Im Kanton Genf melden alle, die sich im Kanton niederlassen, ihre Ankunft innert 14 Tagen dem kantonalen Amt für Bevölkerung und Migration (OCPM), nicht der Gemeinde. Ausländische Staatsangehörige tun das, indem sie dort eine Aufenthaltsbewilligung beantragen.',
      source: { label: 'OCPM: Ankunft melden (auf Englisch)', url: 'https://www.ge.ch/en/announcing-my-arrival-ocpm' },
    },
    notes: [
      {
        text: 'Genf hat einen Mindestlohn, der jedes Jahr den Lebenshaltungskosten angepasst wird: brutto CHF 24.59 pro Stunde im Jahr 2026 und CHF 24.73 im Jahr 2027. In Landwirtschaft und Blumenbau gelten tiefere Mindestlöhne.',
        source: { label: 'OCIRT: Mindestlohn (auf Französisch)', url: 'https://www.ge.ch/appliquer-salaire-minimum-genevois' },
      },
      {
        text: 'Im Kanton Genf gilt eine Ausbildungspflicht bis 18: Nach der obligatorischen Schule, die meist mit 15 endet, müssen Jugendliche mit Wohnsitz im Kanton weiter eine Ausbildung machen, etwa eine Lehre oder eine Schule der Sekundarstufe II.',
        source: { label: 'Ausbildung bis 18 (auf Französisch)', url: 'https://www.ge.ch/prevenir-surmonter-decrochage-scolaire' },
      },
      {
        text: 'Genf gewährt die Prämienverbilligung normalerweise automatisch, anhand des Einkommens von vor zwei Jahren. Wer gerade nach Genf gezogen ist oder an der Quelle besteuert wird, muss sie beim Service de l’assurance-maladie beantragen.',
        source: { label: 'Krankenversicherung (auf Französisch)', url: 'https://www.ge.ch/demander-subside-assurance-maladie-2027' },
      },
    ],
  },
  // jura.ch is French only; Bonjour Jura has a German version. The compensation office's site has a German start page
  // but no German version of its 2027 premium page.
  JU: {
    name: 'Jura',
    capital: 'Delsberg',
    offices: {
      portal: { label: 'Kanton Jura (auf Französisch)', url: 'https://www.jura.ch/' },
      welcome: { label: 'Bonjour Jura', url: 'https://www.bonjour-jura.ch/de' },
      migration: {
        label: 'Bevölkerungsamt (auf Französisch)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DSJP/SPOP/Police-des-etrangers/Police-des-etrangers.html',
      },
      roads: {
        label: 'Strassenverkehrsamt (auf Französisch)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DEC/OVJ/Conducteurs-et-eleves-conducteurs/Conducteurs-et-eleves-conducteurs.html',
      },
      tax: {
        label: 'Steuerverwaltung (auf Französisch)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DFI/CTR/Impots-speciaux/Impot-a-la-source/Impot-a-la-source.html',
      },
      premiums: {
        label: 'Ausgleichskasse Jura (auf Französisch)',
        url: 'https://www.ecasjura.ch/fr/Assurances/Assurance-maladie/Primes-et-reduction-des-primes-2027/Primes-et-reduction-des-primes-2027.html',
      },
      schools: {
        label: 'Bonjour Jura: Obligatorische Schule',
        url: 'https://www.bonjour-jura.ch/de/schule-und-bildung/obligatorische-schule',
      },
    },
    notes: [
      {
        text: '2026 beträgt der Mindestlohn im Kanton Jura wie seit Juli 2024 brutto CHF 21.40 pro Stunde. Er gilt nicht, wo ein allgemeinverbindlicher oder unterzeichneter Gesamtarbeitsvertrag einen eigenen vorsieht; Normalarbeitsverträge erlauben tiefere Löhne in Detailhandel, Landwirtschaft und Hauswirtschaft.',
        source: {
          label: 'Mindestlöhne (auf Französisch)',
          url: 'https://www.jura.ch/fr/Autorites/Administration/DES/Economie-et-Emploi-SEE/Conditions-de-travail/Conditions-de-travail/Salaires-minimaux.html',
        },
      },
      {
        text: 'Im Kanton Jura erfahren Personen mit einer definitiven Steuerveranlagung automatisch, ob sie Anspruch auf Prämienverbilligung haben. Quellenbesteuerte müssen sie jedes Jahr bei der Ausgleichskasse ECAS beantragen.',
        source: {
          label: 'Ausgleichskasse Jura (auf Französisch)',
          url: 'https://www.ecasjura.ch/fr/Assurances/Assurance-maladie/Primes-et-reduction-des-primes-2027/Primes-et-reduction-des-primes-2027.html',
        },
      },
    ],
  },
}
