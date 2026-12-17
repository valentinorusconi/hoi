import type { Canton } from './types'

// Official pages of SH, AR, AI, SG, GR, AG, TG, TI, VD, VS, NE, GE and JU, opened on 17 December 2026.
// Notes, registration deadlines and residents' offices name the page or law that states them.
export const cantons: Canton[] = [
  {
    code: 'SH',
    name: 'Schaffhausen',
    local: 'Schaffhausen',
    languages: ['de'],
    capital: 'Schaffhausen',
    offices: {
      portal: { label: 'Canton of Schaffhausen (in German)', url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen-1756-DE.html' },
      welcome: { label: 'Welcome to Schaffhausen', url: 'https://willkommen-sh.ch/en' },
      migration: {
        label: 'Migrationsamt und Passbüro (in German)',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Departement-des-Innern/Migrationsamt-und-Passb-ro-3454-DE.html',
      },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Baudepartement/Strassenverkehrs--und-Schifffahrtsamt-19523377-DE.html',
      },
      tax: {
        label: 'Steuerverwaltung (in German)',
        url: 'https://sh.ch/CMS/Webseite/Kanton-Schaffhausen/Beh-rde/Verwaltung/Finanzdepartement/Steuerverwaltung/Quellensteuer-21813710-DE.html',
      },
      premiums: { label: 'SVA Schaffhausen (in German)', url: 'https://www.svash.ch/ipv/' },
      schools: { label: 'Welcome to Schaffhausen: School', url: 'https://willkommen-sh.ch/en/schule' },
    },
    notes: [
      {
        text: 'In Schaffhausen, premium reductions are granted on application. SVA Schaffhausen sends a form at the end of January to people likely to qualify and puts it online around mid-February for everyone else; the deadline is 30 April.',
        source: { label: 'SVA Schaffhausen (in German)', url: 'https://www.svash.ch/ipv/anmeldung/' },
      },
    ],
  },
  {
    code: 'AR',
    name: 'Appenzell Ausserrhoden',
    local: 'Appenzell Ausserrhoden',
    languages: ['de'],
    capital: 'Herisau',
    offices: {
      portal: { label: 'Appenzell Ausserrhoden (in German)', url: 'https://ar.ch/' },
      // Not hallo-ar.ch: it calls the first kindergarten year voluntary, but the school act in force since 2023 makes both compulsory.
      welcome: {
        label: 'Informationsstelle INFI (in German)',
        url: 'https://ar.ch/verwaltung/departement-gesundheit-und-soziales/amt-fuer-soziales/abteilung-chancengleichheit/integration-migrationsbevoelkerung/kantonales-integrationsprogramm-kip/informationsstelle-integration-infi/',
      },
      migration: {
        label: 'Abteilung Migration (in German)',
        url: 'https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/',
      },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://ar.ch/verwaltung/departement-inneres-und-sicherheit/strassenverkehrsamt/fuehrerausweis/auslaendischer-fuehrerausweis/',
      },
      tax: {
        label: 'Steuerverwaltung (in German)',
        url: 'https://ar.ch/verwaltung/departement-finanzen/steuerverwaltung/formulare-und-wegleitungen/quellensteuer/',
      },
      premiums: { label: 'Sozialversicherungen AR (in German)', url: 'https://www.sovar.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: {
        label: 'Amt für Volksschule (in German)',
        url: 'https://ar.ch/verwaltung/departement-bildung-und-kultur/amt-fuer-volksschule-und-sport/',
      },
    },
    notes: [
      {
        text: 'In Appenzell Ausserrhoden, children who turn four by 30 April must start school at the beginning of the next school year, with two compulsory years of kindergarten.',
        source: { label: 'Volksschulgesetz (in German)', url: 'https://ar.clex.ch/app/de/texts_of_law/412.00' },
      },
      {
        text: 'Premium reductions in Appenzell Ausserrhoden must be applied for every year at SOVAR, by 31 March. People who move in from abroad can claim from the month in which they apply.',
        source: { label: 'Sozialversicherungen AR (in German)', url: 'https://www.sovar.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      },
    ],
  },
  {
    code: 'AI',
    name: 'Appenzell Innerrhoden',
    local: 'Appenzell Innerrhoden',
    languages: ['de'],
    capital: 'Appenzell',
    offices: {
      portal: { label: 'Appenzell Innerrhoden (in German)', url: 'https://www.ai.ch/' },
      welcome: { label: 'Fachstelle Integration (in German)', url: 'https://www.ai.ch/themen/auslaender/integration' },
      migration: { label: 'Bevölkerungsdienste (in German)', url: 'https://www.ai.ch/themen/auslaender/einreise-und-aufenthalt' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.ai.ch/themen/mobilitaet-und-verkehr/strassenverkehr/fuehrerausweise/umschrieb-auslaendischer-fuehrerausweise',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://www.ai.ch/themen/steuern/steuerarten/quellensteuer' },
      premiums: {
        label: 'Gesundheitsamt (in German)',
        url: 'https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung',
      },
      schools: { label: 'Volksschulamt (in German)', url: 'https://www.ai.ch/themen/bildung/eltern-und-schule' },
    },
    // No `register`: the canton's registration page and its foreigners' ordinance (142.110, art. 7) give 14 days; the
    // 8 days in this decree (art. 2) concern Swiss citizens, and an older page on work permits repeats them for foreigners.
    residents: {
      text: 'In Appenzell Innerrhoden, one residents’ office, the Einwohnerkontrolle in Appenzell, keeps the register for the whole inner part of the canton, so newcomers there register with it. Only Oberegg’s district administration keeps its own register.',
      source: { label: 'Residence decree, art. 1–2 (in German)', url: 'https://ai.clex.ch/app/de/texts_of_law/142.001' },
    },
    notes: [
      {
        text: 'Appenzell Innerrhoden grants premium reductions automatically: the Gesundheitsamt works out who qualifies and tells them, so you don’t need to apply.',
        source: {
          label: 'Gesundheitsamt (in German)',
          url: 'https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung',
        },
      },
      {
        text: 'In Appenzell Innerrhoden, only one year of kindergarten is compulsory: children who turn five before 1 April start it with the next school year. Schools also offer a voluntary first year, which almost all children attend.',
        source: { label: 'Volksschulamt (in German)', url: 'https://www.ai.ch/themen/bildung/schulwesen/kindergarten' },
      },
    ],
  },
  {
    code: 'SG',
    name: 'St. Gallen',
    local: 'St. Gallen',
    languages: ['de'],
    capital: 'St. Gallen',
    offices: {
      portal: { label: 'Canton of St. Gallen (in German)', url: 'https://www.sg.ch/' },
      welcome: { label: 'hallo.sg.ch: Living in St. Gallen', url: 'https://www.hallo.sg.ch/en.html' },
      migration: { label: 'Migrationsamt (in German)', url: 'https://www.sg.ch/sicherheit/einreise-aufenthalt-ausreise.html' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.sg.ch/verkehr/strassenverkehr/fuehrerausweise/umschreibung_vom_ausland.html',
      },
      tax: { label: 'Kantonales Steueramt (in German)', url: 'https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html' },
      premiums: { label: 'SVA St. Gallen (in German)', url: 'https://www.svasg.ch/produkte/ipv/' },
      schools: { label: 'hallo.sg.ch: Compulsory school', url: 'https://www.hallo.sg.ch/en/schule-bildung/obligatorische-schule.html' },
    },
    notes: [
      {
        text: 'In St. Gallen, premium reductions are granted on application to SVA St. Gallen, which writes to people likely to qualify. Applications made by 31 March cover the whole year; people who move from abroad during the year can claim from the month they apply.',
        source: { label: 'SVA St. Gallen (in German)', url: 'https://www.svasg.ch/produkte/ipv/' },
      },
    ],
  },
  {
    code: 'GR',
    name: 'Graubünden',
    local: 'Graubünden / Grigioni / Grischun',
    languages: ['de', 'rm', 'it'],
    capital: 'Chur',
    offices: {
      portal: { label: 'Canton of Graubünden', url: 'https://www.gr.ch/EN/Seiten/welcome.aspx' },
      // Not hallo.gr.ch: it still says school is compulsory from 7 to 16, without kindergarten (compulsory since August 2025).
      welcome: {
        label: 'Fachstelle Integration (in German)',
        url: 'https://www.gr.ch/DE/themen/Integration/dienstleistungen/infoint/Seiten/default.aspx',
      },
      migration: {
        label: 'Amt für Migration (in German)',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/djsg/afm/dienstleistungen/Einreise_Aufenthalt/Seiten/default.aspx',
      },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/djsg/stva/fuehrerausweis/fuehrerausweis/Seiten/ausland.aspx',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://www.gr.ch/DE/institutionen/verwaltung/dfg/stv/Seiten/startseite.aspx' },
      premiums: { label: 'SVA Graubünden (in German)', url: 'https://www.sva.gr.ch/praemienverbilligung.html' },
      schools: {
        label: 'Amt für Volksschule (in German)',
        url: 'https://www.gr.ch/DE/institutionen/verwaltung/ekud/avs/Seiten/startseite.aspx',
      },
    },
    notes: [
      {
        text: 'Graubünden has three official languages: German, Romansh and Italian. Each commune sets its official and school language, so state schools teach in German, Romansh or Italian depending on where you live.',
        source: {
          label: 'Amt für Volksschule (in German)',
          url: 'https://www.gr.ch/DE/institutionen/verwaltung/ekud/avs/Schulbetrieb/sprachen/Seiten/default.aspx',
        },
      },
      {
        text: 'Since August 2025, kindergarten has been compulsory in Graubünden: two years, starting in August of the year in which a child turns five.',
        source: { label: 'Volksschulgesetz (in German)', url: 'https://www.gr-lex.gr.ch/app/de/texts_of_law/421.000' },
      },
      {
        text: 'Premium reductions in Graubünden are granted on application to SVA Graubünden. The application for a year must reach SVA Graubünden by 31 December of that year.',
        source: {
          label: 'SVA Graubünden guide (PDF, in German)',
          url: 'https://www.sva.gr.ch/files/sva/dienstleistungen/07_ipv/ipv_wegleitung_d.pdf',
        },
      },
    ],
  },
  {
    code: 'AG',
    name: 'Aargau',
    local: 'Aargau',
    languages: ['de'],
    capital: 'Aarau',
    offices: {
      portal: { label: 'Canton of Aargau (in German)', url: 'https://www.ag.ch/' },
      welcome: { label: 'Hallo Aargau (newcomer guide)', url: 'https://www.hallo-aargau.ch/en' },
      migration: { label: 'Amt für Migration MIKA (in German)', url: 'https://www.ag.ch/de/themen/migration-integration/aufenthalt' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.ag.ch/de/themen/mobilitaet-verkehr/strassenverkehr/fuehrerausweise?dl=umtausch-eines-auslaendischen-fuehrerausweises-4b37e8a6-61a8-426b-8296-1dcc152c13d3_de',
      },
      tax: {
        label: 'Kantonales Steueramt (in German)',
        url: 'https://www.ag.ch/de/themen/steuern-finanzen/steuern/qellensteuern-abwickeln/quellensteuerpflichtige-personen',
      },
      premiums: { label: 'SVA Aargau (in German)', url: 'https://www.sva-aargau.ch/pv' },
      schools: {
        label: 'Hallo Aargau: Compulsory education',
        url: 'https://www.hallo-aargau.ch/en/school-and-education/compulsory-education',
      },
    },
    notes: [
      {
        text: 'In Aargau, premium reductions must be applied for every year, online with a code that SVA Aargau posts to people likely to qualify or sends on request; applications for 2027 close on 31 December 2026. People new to the canton need no code: they apply with SVA Aargau’s change request.',
        source: { label: 'SVA Aargau (in German)', url: 'https://www.sva-aargau.ch/informationsblattpv' },
      },
    ],
  },
  {
    code: 'TG',
    name: 'Thurgau',
    local: 'Thurgau',
    languages: ['de'],
    capital: 'Frauenfeld',
    offices: {
      portal: { label: 'Canton of Thurgau (in German)', url: 'https://www.tg.ch/' },
      // The page links the welcome guide in 13 languages, English included; the guide itself is a 32 MB PDF.
      welcome: {
        label: 'Grüezi im Kanton Thurgau (in German)',
        url: 'https://migrationsamt.tg.ch/integration/migrationsbevoelkerung.html/9971/l/de',
      },
      migration: { label: 'Migrationsamt (in German)', url: 'https://migrationsamt.tg.ch/einreise-und-aufenthalt.html/11463' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://strassenverkehrsamt.tg.ch/fuehrerzulassung/fuehrerausweis/umtausch-auslaendischer-fuehrerausweis.html/13128',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://steuerverwaltung.tg.ch/hauptrubrik-1/quellensteuern.html/2876' },
      premiums: {
        label: 'Amt für Gesundheit (in German)',
        url: 'https://gesundheit.tg.ch/bevoelkerung/krankenversicherung/praemienverbilligung.html/5578',
      },
      schools: { label: 'Amt für Volksschule (in German)', url: 'https://av.tg.ch/themen/informationen-fuer-eltern.html/17599' },
    },
    notes: [
      {
        text: 'Thurgau grants premium reductions only on application, every year: in spring, communes send a form to people likely to qualify, due back by 31 December of that year. Apart from short-stay (L) permit holders, only people who lived in Thurgau on 1 January can qualify for that year.',
        source: {
          label: 'Amt für Gesundheit (in German)',
          url: 'https://gesundheit.tg.ch/bevoelkerung/krankenversicherung/praemienverbilligung.html/5578',
        },
      },
      {
        text: 'In Thurgau, children who turn four by 31 July start two years of compulsory kindergarten in August. Parents may postpone the start by a year without giving a reason if they tell the school authority by 1 March.',
        source: { label: 'Amt für Volksschule (in German)', url: 'https://av.tg.ch/themen/schuleintritt.html/13462' },
      },
    ],
  },
  {
    code: 'TI',
    name: 'Ticino',
    local: 'Ticino',
    languages: ['it'],
    capital: 'Bellinzona',
    offices: {
      portal: { label: 'Canton of Ticino (in Italian)', url: 'https://www.ti.ch/' },
      welcome: {
        label: 'Integrazione stranieri (in Italian)',
        url: 'https://www4.ti.ch/di/integrazione-degli-stranieri/prima-informazione',
      },
      migration: { label: 'Ufficio della migrazione (in Italian)', url: 'https://www4.ti.ch/di/spop/chi-siamo/ufficio-della-migrazione' },
      roads: { label: 'Sezione della circolazione (in Italian)', url: 'https://www4.ti.ch/di/sc/conducenti/licenza-di-condurre-estera' },
      tax: {
        label: 'Ufficio imposte alla fonte (in Italian)',
        url: 'https://www4.ti.ch/dfe/dc/dichiarazione/imposte-alla-fonte-1/informazioni-sullimposte-alla-fonte/',
      },
      premiums: {
        label: 'IAS, Servizio sussidi (in Italian)',
        url: 'https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/riduzione-dei-premi-dellassicurazione-malattia-ripam/',
      },
      schools: { label: 'Divisione della scuola (in Italian)', url: 'https://www4.ti.ch/decs/ds/divisione' },
    },
    register: {
      days: 8,
      source: { label: 'Regolamento abitanti (in Italian)', url: 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/18' },
    },
    notes: [
      {
        text: 'Ticino has a minimum wage that depends on the economic sector: from 1 January 2027, it is between CHF 20.50 and 21.00 gross an hour.',
        source: {
          label: 'USML: Salario minimo (in Italian)',
          url: 'https://www4.ti.ch/dfe/de/usml/salariominimo/salario-minimo-cantonale/',
        },
      },
      {
        text: 'In Ticino you apply for a premium reduction (RIPAM) to the IAS by 31 December of the year before. If you apply later, the reduction only starts in the month after your application.',
        source: {
          label: 'IAS, Servizio sussidi (in Italian)',
          url: 'https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/riduzione-dei-premi-dellassicurazione-malattia-ripam/',
        },
      },
      {
        text: 'School is compulsory in Ticino from age four: children who turn four by 31 July start two compulsory years of scuola dell’infanzia, and an optional first year is open to three-year-olds.',
        source: {
          label: 'Divisione della scuola (in Italian)',
          url: 'https://www4.ti.ch/decs/ds/harmos/harmos/armonizzazione-delle-strutture',
        },
      },
    ],
  },
  {
    code: 'VD',
    name: 'Vaud',
    local: 'Vaud',
    languages: ['fr'],
    capital: 'Lausanne',
    offices: {
      portal: { label: 'Canton of Vaud (in French)', url: 'https://www.vd.ch/' },
      welcome: { label: 'BCI: Welcome to Vaud', url: 'https://www.vaud-welcome.ch/' },
      migration: { label: 'Service de la population (in French)', url: 'https://www.vd.ch/population/population-etrangere/entree-et-sejour' },
      roads: {
        label: 'Service des automobiles (in French)',
        url: 'https://www.vd.ch/mobilite/automobile-et-navigation/permis/echanger-un-permis-etranger',
      },
      tax: {
        label: 'Administration des impôts (in French)',
        url: 'https://www.vd.ch/etat-droit-finances/impots/impots-pour-les-individus/les-impots-les-differents-types-dimpots/imposition-pour-les-travailleurs-etrangers',
      },
      premiums: {
        label: 'OVAM: subsides LAMal (in French)',
        url: 'https://www.vd.ch/sante-soins-et-handicap/assurance-maladie/subside-a-lassurance-maladie',
      },
      schools: {
        label: 'Enseignement obligatoire (in French)',
        url: 'https://www.vd.ch/formation/enseignement-obligatoire-et-pedagogie-specialisee/rejoindre-lecole-obligatoire',
      },
    },
    // The cantonal welcome portal states the 8 days for newcomers from abroad (ID "with entry visa, if applicable").
    register: {
      days: 8,
      source: { label: 'BCI: Welcome to Vaud', url: 'https://www.vaud-welcome.ch/' },
    },
    notes: [
      {
        text: 'In Vaud, health insurance subsidies are granted on application, online or at your regional social insurance agency. A subsidy starts on the first day of the second month after you apply.',
        source: {
          label: 'OVAM: subsides LAMal (in French)',
          url: 'https://www.vd.ch/sante-soins-et-handicap/assurance-maladie/subside-a-lassurance-maladie',
        },
      },
    ],
  },
  {
    code: 'VS',
    name: 'Valais',
    local: 'Valais / Wallis',
    languages: ['fr', 'de'],
    capital: 'Sion',
    offices: {
      portal: { label: 'Canton of Valais (in French)', url: 'https://www.vs.ch/' },
      welcome: { label: 'SPM: Intégration (in French)', url: 'https://www.vs.ch/web/spm/integration' },
      migration: { label: 'Service de la population (in French)', url: 'https://www.vs.ch/web/spm/entree-et-sejour' },
      roads: { label: 'Service de la circulation (in French)', url: 'https://www.vs.ch/web/scn/permis-de-conduire-etranger' },
      tax: { label: 'Service des contributions (in French)', url: 'https://www.vs.ch/web/scc/source' },
      premiums: {
        label: 'Caisse de compensation (in French)',
        url: 'https://www.avsvalais.ch/fr/Assurances/RIP-Reduction-individuelle-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-caisse-maladie.html',
      },
      schools: { label: 'Service de l’enseignement (in French)', url: 'https://www.vs.ch/web/se' },
    },
    notes: [
      {
        text: 'Valais is bilingual: state schools teach in French in the French-speaking part of the canton and in German in the German-speaking part, Upper Valais.',
        source: { label: 'Primary school act, art. 29 (in French)', url: 'https://lex.vs.ch/app/fr/texts_of_law/411.0' },
      },
      {
        text: 'Valais bans keeping 12 dog breeds it considers potentially dangerous, such as Rottweilers, Dobermans and pit bull terriers, and their crosses, including the American Bully. Holiday stays of up to 30 days a year are the only exception.',
        source: { label: 'Office vétérinaire (in French)', url: 'https://www.vs.ch/web/scav/veterinaire/securit%C3%A9-publique' },
      },
      {
        text: 'In Valais, most premium reductions are granted automatically from tax data. People taxed at source (permits B, L, F and N) must apply to the Caisse de compensation by 31 December of the year concerned.',
        source: {
          label: 'Caisse de compensation (in French)',
          url: 'https://www.avsvalais.ch/fr/Assurances/RIP-Reduction-individuelle-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-caisse-maladie.html',
        },
      },
    ],
  },
  {
    code: 'NE',
    name: 'Neuchâtel',
    local: 'Neuchâtel',
    languages: ['fr'],
    capital: 'Neuchâtel',
    offices: {
      portal: { label: 'Canton of Neuchâtel (in French)', url: 'https://www.ne.ch/' },
      welcome: {
        label: 'Cohésion multiculturelle (in French)',
        url: 'https://www.ne.ch/themes/migration-et-integration/integration-dans-le-canton-de-neuchatel/arrivee-dans-le-canton-de-neuchatel',
      },
      migration: { label: 'Service des migrations (in French)', url: 'https://www.ne.ch/autorites/decs/smig/ocse' },
      roads: {
        label: 'Service des automobiles (in French)',
        url: 'https://www.scan-ne.ch/conducteur/permis/obtenir-un-permis/permis-etrangers/echange-du-permis-etranger-contre-permis-suisse-voiture-ou-moto/',
      },
      tax: {
        label: 'Service des contributions (in French)',
        url: 'https://www.ne.ch/themes/impots/impot-la-source-et-frontaliers/impot-la-source',
      },
      premiums: {
        label: 'OCAB: subsides LAMal (in French)',
        url: 'https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal',
      },
      schools: {
        label: 'Enseignement obligatoire (in French)',
        url: 'https://www.ne.ch/themes/scolarite-et-formation/scolarite-obligatoire-et-pedagogie-specialisee/frequenter-lecole-obligatoire/commencer-lecole',
      },
    },
    notes: [
      {
        text: 'Neuchâtel has a cantonal minimum wage, adjusted to inflation every year: CHF 21.35 gross an hour in 2026 and CHF 21.52 in 2027. Lower minimums apply in agriculture, viticulture and horticulture.',
        source: {
          label: 'Salaire minimum 2027 (PDF, in French)',
          url: 'https://www.ne.ch/sites/default/files/2026-11/M%C3%A9mento%20sur%20le%20salaire%20minimum%20cantonal%202027.pdf',
        },
      },
      {
        text: 'Neuchâtel works out premium subsidies from tax assessments and writes to people who qualify, who must return the reply slip within 30 days. People who have just moved to the canton or are taxed at source get no letter: they apply at their regional social office (guichet social régional).',
        source: {
          label: 'OCAB: subsides LAMal (in French)',
          url: 'https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal',
        },
      },
      {
        text: 'In Neuchâtel, children start school in August if they turn four by 31 July. Starting earlier is not allowed; delaying by a year needs a written request with a medical certificate by 30 April.',
        source: {
          label: 'Enseignement obligatoire (in French)',
          url: 'https://www.ne.ch/themes/scolarite-et-formation/scolarite-obligatoire-et-pedagogie-specialisee/frequenter-lecole-obligatoire/commencer-lecole',
        },
      },
    ],
  },
  {
    code: 'GE',
    name: 'Geneva',
    local: 'Genève',
    languages: ['fr'],
    capital: 'Geneva',
    offices: {
      portal: { label: 'Canton of Geneva (in French)', url: 'https://www.ge.ch/' },
      welcome: { label: 'Welcome to Geneva', url: 'https://www.ge.ch/en/welcome-geneva' },
      migration: { label: 'OCPM: Announcing my arrival', url: 'https://www.ge.ch/en/announcing-my-arrival-ocpm' },
      roads: { label: 'Office des véhicules (in French)', url: 'https://www.ge.ch/echanger-son-permis-conduire-etranger' },
      tax: { label: 'Administration fiscale (in French)', url: 'https://www.ge.ch/impot-source' },
      premiums: {
        label: 'Service assurance-maladie (in French)',
        url: 'https://www.ge.ch/informations-generales-subside-assurance-maladie',
      },
      schools: { label: 'Instruction publique (in French)', url: 'https://www.ge.ch/inscrire-mon-enfant-ecole-primaire' },
    },
    residents: {
      text: 'In Geneva, everyone who settles in the canton announces their arrival within 14 days to the cantonal population and migration office (OCPM), not to their commune. Foreign nationals do this by applying for a residence permit there.',
      source: { label: 'OCPM: Announcing my arrival', url: 'https://www.ge.ch/en/announcing-my-arrival-ocpm' },
    },
    notes: [
      {
        text: 'Geneva has a minimum wage, indexed to the cost of living every year: CHF 24.59 gross an hour in 2026 and CHF 24.73 in 2027. Agriculture and floriculture have lower minimums.',
        source: { label: 'OCIRT: salaire minimum (in French)', url: 'https://www.ge.ch/appliquer-salaire-minimum-genevois' },
      },
      {
        text: 'In Geneva, education is compulsory until 18: after compulsory school, which usually ends at 15, young people living in the canton must stay in education or training, such as an apprenticeship or upper-secondary school.',
        source: { label: 'Formation jusqu’à 18 ans (in French)', url: 'https://www.ge.ch/prevenir-surmonter-decrochage-scolaire' },
      },
      {
        text: 'Geneva normally grants health insurance subsidies automatically, based on income from two years earlier. People who have just moved to Geneva or are taxed at source must apply to the Service de l’assurance-maladie.',
        source: { label: 'Service assurance-maladie (in French)', url: 'https://www.ge.ch/demander-subside-assurance-maladie-2027' },
      },
    ],
  },
  {
    code: 'JU',
    name: 'Jura',
    local: 'Jura',
    languages: ['fr'],
    capital: 'Delémont',
    offices: {
      portal: { label: 'Canton of Jura (in French)', url: 'https://www.jura.ch/' },
      welcome: { label: 'Bonjour Jura (newcomer guide)', url: 'https://www.bonjour-jura.ch/en' },
      migration: {
        label: 'Service de la population (in French)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DSJP/SPOP/Police-des-etrangers/Police-des-etrangers.html',
      },
      roads: {
        label: 'Office des véhicules (in French)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DEC/OVJ/Conducteurs-et-eleves-conducteurs/Conducteurs-et-eleves-conducteurs.html',
      },
      tax: {
        label: 'Service des contributions (in French)',
        url: 'https://www.jura.ch/fr/Autorites/Administration/DFI/CTR/Impots-speciaux/Impot-a-la-source/Impot-a-la-source.html',
      },
      premiums: {
        label: 'ECAS Jura (in French)',
        url: 'https://www.ecasjura.ch/fr/Assurances/Assurance-maladie/Primes-et-reduction-des-primes-2027/Primes-et-reduction-des-primes-2027.html',
      },
      schools: {
        label: 'Bonjour Jura: Compulsory schooling',
        url: 'https://www.bonjour-jura.ch/en/school-and-education/compulsory-schooling',
      },
    },
    notes: [
      {
        text: 'In 2026, Jura’s minimum wage is CHF 21.40 gross an hour, the rate in force since July 2024. It doesn’t apply where an extended or signed collective agreement sets its own minimum wage, and standard contracts allow lower wages in retail, agriculture and domestic work.',
        source: {
          label: 'Salaires minimaux (in French)',
          url: 'https://www.jura.ch/fr/Autorites/Administration/DES/Economie-et-Emploi-SEE/Conditions-de-travail/Conditions-de-travail/Salaires-minimaux.html',
        },
      },
      {
        text: 'In Jura, people with a final tax assessment are told automatically if they qualify for a premium reduction. People taxed at source must apply to ECAS every year.',
        source: {
          label: 'ECAS Jura (in French)',
          url: 'https://www.ecasjura.ch/fr/Assurances/Assurance-maladie/Primes-et-reduction-des-primes-2027/Primes-et-reduction-des-primes-2027.html',
        },
      },
    ],
  },
]
