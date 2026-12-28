import type { Canton } from './types'

// ZH to BL in the order of the Federal Constitution. Pages checked on 17 December 2026, Zurich city on 28 December.
// None of these cantons sets a registration deadline shorter than 14 days, so none has `register`.
export const cantons: Canton[] = [
  {
    code: 'ZH',
    name: 'Zurich',
    local: 'Zürich',
    languages: ['de'],
    capital: 'Zurich',
    offices: {
      portal: { label: 'Kanton Zürich (in German)', url: 'https://www.zh.ch/de.html' },
      welcome: { label: 'Welcome to the Canton of Zurich', url: 'https://www.zh.ch/de/migration-integration/willkommen/english.html' },
      migration: { label: 'Migrationsamt (in German)', url: 'https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis.html',
      },
      tax: { label: 'Kantonales Steueramt (in German)', url: 'https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer.html' },
      premiums: { label: 'SVA Zürich (in German)', url: 'https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung.html' },
      schools: {
        label: 'Volksschulamt: parent information',
        url: 'https://www.zh.ch/de/bildung/schulen/volksschule/informationen-fuer-eltern-in-vielen-sprachen/sprachversionen/englisch.html',
      },
    },
    residents: {
      text: 'Moving to the city of Zurich from abroad? Book an appointment at the Personenmeldeamt Zürich Süd. Register in person after moving in and bring proof of your address, such as a lease. Elsewhere in the canton, contact your commune.',
      source: {
        label: 'Zurich: appointments (in German)',
        url: 'https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/zuzug.html',
      },
    },
    notes: [
      {
        text: 'In Zurich, premium reductions are only paid on application to SVA Zürich. By the end of July, it sends a form for the next year to people who probably qualify, judging by their last final tax assessment; others apply online. Applications for a year are accepted until 31 March of the year after.',
        source: {
          label: 'SVA Zürich (in German)',
          url: 'https://svazurich.ch/unsere-produkte/weitere-produkte/krankenversicherung--kvg-/praemienverbilligung/anmeldung.html',
        },
      },
      {
        text: 'Zurich bans some dog breeds. Since June 2025, anyone who gets a dog or moves here with one must, with some exceptions, finish practical training with an approved trainer within 12 months; those who haven’t kept a dog for six months in the past ten years also take a theory course within two months.',
        source: { label: 'Kanton Zürich: Hunde (in German)', url: 'https://www.zh.ch/de/umwelt-tiere/tiere/haustiere-heimtiere/hunde.html' },
      },
    ],
  },
  {
    code: 'BE',
    name: 'Bern',
    local: 'Bern / Berne',
    languages: ['de', 'fr'],
    capital: 'Bern',
    offices: {
      portal: { label: 'Kanton Bern (in German)', url: 'https://www.be.ch/de/start.html' },
      welcome: { label: 'Hallo Bern', url: 'https://www.hallo-bern.ch/en' },
      migration: { label: 'Migrationsdienst (in German)', url: 'https://www.migration.sid.be.ch/de/start.html' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.svsa.sid.be.ch/de/start/fuehrerausweise/rund-um-fuehrerausweis/umtausch-fuehrerausweis-ausland.html',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://www.sv.fin.be.ch/de/start/themen/quellensteuer.html' },
      premiums: { label: 'Amt für Sozialversicherungen (in German)', url: 'https://www.asv.dij.be.ch/de/start/themen/pv.html' },
      schools: { label: 'Hallo Bern: Compulsory Education', url: 'https://www.hallo-bern.ch/en/school-and-education/compulsory-education' },
    },
    notes: [
      {
        text: 'Bern’s official languages are German and French: French in the Bernese Jura, both in Biel/Bienne and Evilard, and German in the other communes. You can contact the authorities responsible for the whole canton in either language.',
        source: { label: 'Verfassung des Kantons Bern (in German)', url: 'https://www.belex.sites.be.ch/app/de/texts_of_law/101.1' },
      },
      {
        text: 'In Bern, entitlement to premium reductions is normally worked out automatically from your final tax data. You have to apply yourself if, for example, you are taxed at source or moved to the canton from abroad during the year.',
        source: {
          label: 'Amt für Sozialversicherungen (in German)',
          url: 'https://www.asv.dij.be.ch/de/start/themen/pv/pv_besondere-personengruppen.html',
        },
      },
    ],
  },
  {
    code: 'LU',
    name: 'Lucerne',
    local: 'Luzern',
    languages: ['de'],
    capital: 'Lucerne',
    offices: {
      portal: { label: 'Kanton Luzern (in German)', url: 'https://www.lu.ch/' },
      welcome: { label: 'Grüezi: Canton of Lucerne', url: 'https://gruezi.lu.ch/?sc_lang=en' },
      migration: { label: 'Amt für Migration (in German)', url: 'https://migration.lu.ch/' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://strassenverkehrsamt.lu.ch/Strassenverkehr/fuehrer_und_lerner/spezielle_fuehrerausweise/auslaendischer_fuehrerausweis',
      },
      tax: { label: 'Dienststelle Steuern (in German)', url: 'https://steuern.lu.ch/natuerlichepersonen/Steuerarten/quellensteuer' },
      premiums: { label: 'WAS Ausgleichskasse Luzern (in German)', url: 'https://www.was-luzern.ch/praemienverbilligung' },
      schools: { label: 'Volksschulbildung (in German)', url: 'https://volksschulbildung.lu.ch/syst_schulen/ss_schulsystem' },
    },
    notes: [
      {
        text: 'In Lucerne, you apply for premium reductions every year to WAS Ausgleichskasse Luzern, by 31 October of the year before (31 October 2026 for 2027). If you apply later, you only get them for the following months; people moving from abroad can be entitled for part of a year.',
        source: { label: 'WAS Ausgleichskasse Luzern (in German)', url: 'https://www.was-luzern.ch/praemienverbilligung' },
      },
      {
        text: 'In Lucerne, only one year of kindergarten is compulsory, from the August after a child turns five. Children may also attend a voluntary year before it if they meet its requirements, such as managing the way to school and everyday tasks.',
        source: {
          label: 'Volksschulbildung Luzern (in German)',
          url: 'https://volksschulbildung.lu.ch/syst_schulen/ss_schulsystem/ss_syst_stufen_ilink/ss_syst_stu_kg_bs',
        },
      },
    ],
  },
  {
    code: 'UR',
    name: 'Uri',
    local: 'Uri',
    languages: ['de'],
    capital: 'Altdorf',
    offices: {
      portal: { label: 'Kanton Uri (in German)', url: 'https://www.ur.ch/' },
      welcome: { label: 'Abteilung Integration (in German)', url: 'https://www.ur.ch/familiesoziales/2083' },
      migration: { label: 'Abteilung Migration (in German)', url: 'https://www.ur.ch/arbeit/6424' },
      roads: { label: 'Strassen- und Schiffsverkehr (in German)', url: 'https://www.ur.ch/dienstleistungen/3229' },
      tax: { label: 'Amt für Steuern (in German)', url: 'https://www.ur.ch/finanzen/1576' },
      premiums: { label: 'SVS Uri (in German)', url: 'https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: { label: 'Amt für Volksschulen (in German)', url: 'https://www.ur.ch/bildung/1298' },
    },
    notes: [
      {
        text: 'In Uri, people who live in the canton on 1 January and are taxed in the ordinary way get a decision on premium reductions without applying. People taxed at source must apply by 30 April, and people who move from abroad during the year by 30 June.',
        source: { label: 'SVS Uri (in German)', url: 'https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      },
      {
        text: 'In Uri, only one year of kindergarten is compulsory; communes must also offer a second year.',
        source: { label: 'Kanton Uri: Kindergarten (in German)', url: 'https://www.ur.ch/dienstleistungen/4224' },
      },
    ],
  },
  {
    code: 'SZ',
    name: 'Schwyz',
    local: 'Schwyz',
    languages: ['de'],
    capital: 'Schwyz',
    offices: {
      portal: { label: 'Kanton Schwyz (in German)', url: 'https://www.sz.ch/' },
      welcome: {
        label: 'Amt für Migration: advice (in German)',
        url: 'https://www.sz.ch/verwaltung/volkswirtschaftsdepartement/amt-fuer-migration/auslaenderwesen/information-und-beratung.html/8756-8758-8802-10373-10961-10965-12497',
      },
      migration: {
        label: 'Amt für Migration (in German)',
        url: 'https://www.sz.ch/behoerden/verwaltung/volkswirtschaftsdepartement/amt-fuer-migration.html/8756-8758-8802-10373-10961',
      },
      roads: {
        label: 'Verkehrsamt (in German)',
        url: 'https://www.sz.ch/verkehrsamt/strassenverkehr/fahrzeuglenker/fuehrerausweis/auslaendischer-fuehrerausweis.html/8756-8758-8802-9276-9293-12520-12381-12527-12539',
      },
      tax: {
        label: 'Steuerverwaltung (in German)',
        url: 'https://www.sz.ch/verwaltung/finanzdepartement/steuerverwaltung/privatpersonen/quellensteuer.html/8756-8758-8802-10332-10354-13197-13432',
      },
      premiums: { label: 'SVA Schwyz (in German)', url: 'https://www.sva-sz.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv' },
      schools: {
        label: 'Volksschulen und Sport (in German)',
        url: 'https://www.sz.ch/behoerden/verwaltung/bildungsdepartement/amt-fuer-volksschulen-und-sport.html/8756-8758-8802-9466-9467',
      },
    },
    notes: [
      {
        text: 'In Schwyz, premium reductions are paid on application to SVA Schwyz, by 31 December of the year concerned (31 December 2027 for 2027). People who received one the year before are registered automatically.',
        source: {
          label: 'SVA Schwyz leaflet 2027 (in German)',
          url: 'https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Merkblatt-IPV-2027.pdf',
        },
      },
      {
        text: 'In Schwyz, the first year of kindergarten is voluntary and only the second is compulsory: children who turn five by 31 May start it the following August.',
        source: {
          label: 'Kanton Schwyz: Kindergarten (in German)',
          url: 'https://www.sz.ch/behoerden/verwaltung/bildungsdepartement/amt-fuer-volksschulen-und-sport/kindergarten.html/8756-8758-8802-9466-9467-12827',
        },
      },
    ],
  },
  {
    code: 'OW',
    name: 'Obwalden',
    local: 'Obwalden',
    languages: ['de'],
    capital: 'Sarnen',
    offices: {
      portal: { label: 'Kanton Obwalden (in German)', url: 'https://www.ow.ch/' },
      welcome: { label: 'Integration Obwalden', url: 'https://integration.ow.ch/en/' },
      migration: { label: 'Abteilung Migration (in German)', url: 'https://www.ow.ch/fachbereiche/1822' },
      roads: {
        label: 'Verkehrssicherheitszentrum (in German)',
        url: 'https://www.vsz.ch/strassenverkehr/fuehrerausweis/privatpersonen/auslaendische-fuehrerausweise',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://www.ow.ch/steuern/3517' },
      premiums: { label: 'Ausgleichskasse Obwalden (in German)', url: 'https://www.akow.ch/dienstleistungen/praemienverbilligung' },
      schools: { label: 'Volksschule (in German)', url: 'https://www.ow.ch/bildung/3467' },
    },
    notes: [
      {
        text: 'In Obwalden, premium reductions are only paid on application to the Ausgleichskasse Obwalden. People who may qualify get an invitation with login details in November; for 2027, applications are due by 30 April 2027.',
        source: { label: 'Ausgleichskasse Obwalden (in German)', url: 'https://www.akow.ch/dienstleistungen/praemienverbilligung' },
      },
      {
        text: 'In Obwalden, only one year of kindergarten is compulsory, and communes also offer a voluntary year before it. Compulsory schooling lasts ten years.',
        source: { label: 'Bildungsgesetz Obwalden (in German)', url: 'https://gdb.ow.ch/app/de/texts_of_law/410.1' },
      },
    ],
  },
  {
    code: 'NW',
    name: 'Nidwalden',
    local: 'Nidwalden',
    languages: ['de'],
    capital: 'Stans',
    offices: {
      portal: { label: 'Kanton Nidwalden (in German)', url: 'https://www.nw.ch/' },
      welcome: { label: 'Integration Nidwalden (in German)', url: 'https://integration.nw.ch/' },
      migration: { label: 'Amt für Justiz, Migration (in German)', url: 'https://www.nw.ch/amtjustizdienste/1766' },
      roads: {
        label: 'Verkehrssicherheitszentrum (in German)',
        url: 'https://www.vsz.ch/strassenverkehr/fuehrerausweis/privatpersonen/auslaendische-fuehrerausweise',
      },
      tax: { label: 'Kantonales Steueramt (in German)', url: 'https://www.steuern-nw.ch/privatpersonen/quellensteuer/' },
      premiums: { label: 'Ausgleichskasse Nidwalden (in German)', url: 'https://www.aknw.ch/dienstleistungen/praemienverbilligung-ipv' },
      schools: { label: 'Schulsystem Nidwalden (in German)', url: 'https://www.nw.ch/amtschulesportdienste/2339' },
    },
    notes: [
      {
        text: 'In Nidwalden, premium reductions are only paid on application to the Ausgleichskasse Nidwalden, by 30 April of the year concerned. People moving from abroad must apply within three months of arriving.',
        source: { label: 'kKVG Nidwalden, Art. 22 (in German)', url: 'https://gesetze.nw.ch/app/de/texts_of_law/742.1' },
      },
      {
        text: 'In Nidwalden, compulsory schooling lasts ten years and includes only the second year of kindergarten.',
        source: { label: 'Schulsystem Nidwalden (in German)', url: 'https://www.nw.ch/amtschulesportdienste/2339' },
      },
    ],
  },
  {
    code: 'GL',
    name: 'Glarus',
    local: 'Glarus',
    languages: ['de'],
    capital: 'Glarus',
    offices: {
      portal: { label: 'Kanton Glarus (in German)', url: 'https://www.gl.ch/' },
      welcome: { label: 'Hallo Glarus', url: 'https://www.hallo-glarus.ch/en' },
      migration: {
        label: 'Abteilung Migration (in German)',
        url: 'https://www.gl.ch/verwaltung/sicherheit-und-justiz/justiz/migration.html/1215',
      },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://www.gl.ch/verwaltung/sicherheit-und-justiz/justiz/strassenverkehrsamt/strassenverkehr/fuehrerzulassung/auslaendischer-ausweis/umtausch.html/401',
      },
      tax: {
        label: 'Steuerverwaltung (in German)',
        url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/organisation/quellensteuer.html/497',
      },
      premiums: {
        label: 'Steuerverwaltung, IPV (in German)',
        url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/individuelle-praemienverbilligung-ipv.html/502',
      },
      schools: { label: 'Hallo Glarus: Compulsory Education', url: 'https://www.hallo-glarus.ch/en/school-and-education/compulsory-education' },
    },
    notes: [
      {
        text: 'In Glarus, the cantonal tax administration handles premium reductions. Most people must apply, by 31 January of the year concerned; people who receive supplementary benefits or social assistance get them automatically.',
        source: {
          label: 'Steuerverwaltung, IPV (in German)',
          url: 'https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/individuelle-praemienverbilligung-ipv.html/502',
        },
      },
    ],
  },
  {
    code: 'ZG',
    name: 'Zug',
    local: 'Zug',
    languages: ['de'],
    capital: 'Zug',
    offices: {
      portal: { label: 'Kanton Zug (in German)', url: 'https://zg.ch/de' },
      welcome: { label: 'Neu in Zug (in German)', url: 'https://zg.ch/de/migration-integration/neu-in-zug' },
      migration: { label: 'Amt für Migration (in German)', url: 'https://zg.ch/de/sicherheitsdirektion/amt-fuer-migration' },
      roads: {
        label: 'Strassenverkehrsamt (in German)',
        url: 'https://zg.ch/de/mobilitaet-reisen/strassenverkehr/fuehrerausweise#AuslaendischerFuehrerausweis',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://zg.ch/de/steuern-finanzen/steuern/quellensteuer' },
      premiums: { label: 'Ausgleichskasse Zug (in German)', url: 'https://www.akzug.ch/dienstleistungen/praemienverbilligung' },
      schools: { label: 'Gemeindliche Schulen (in German)', url: 'https://zg.ch/de/bildung/schulen/gemeindliche-schulen' },
    },
    // The source is the city of Zug's page; Baar's page and the Amt für Migration's form A1 say the same for the
    // rest of the canton.
    residents: {
      text: 'In Zug, foreign nationals arriving from abroad or from another canton don’t register with their commune: whatever their permit, they register with the cantonal Amt für Migration, which checks their documents and passes the registration on to the commune.',
      source: { label: 'Einwohnerkontrolle Stadt Zug (in German)', url: 'https://stadtzug.ch/de/leben/wohnen-umziehen/umziehen/zuzug' },
    },
    notes: [
      {
        text: 'In Zug, premium reductions need a new application every year, between 1 February and 30 April, and only people whose tax domicile was in the canton on 1 January qualify. Later applications are not accepted.',
        source: { label: 'Ausgleichskasse Zug (in German)', url: 'https://www.akzug.ch/dienstleistungen/praemienverbilligung' },
      },
      {
        text: 'In Zug, compulsory school starts with one year of kindergarten: children who turn five by the end of February must start it that August, and those who turn five by 31 May may. All communes also offer a voluntary year before it.',
        source: {
          label: 'Kanton Zug: Kindergarten (in German)',
          url: 'https://zg.ch/de/bildung/schulen/gemeindliche-schulen/eintritt-kindergarten',
        },
      },
    ],
  },
  {
    code: 'FR',
    name: 'Fribourg',
    local: 'Fribourg / Freiburg',
    languages: ['fr', 'de'],
    capital: 'Fribourg',
    offices: {
      portal: { label: 'Etat de Fribourg (in French)', url: 'https://www.fr.ch/' },
      welcome: { label: 'Hello Fribourg (in French)', url: 'https://www.fr.ch/hello-fribourg' },
      migration: { label: 'Service de la population (in French)', url: 'https://www.fr.ch/dsjs/spomi' },
      roads: { label: 'Office de la circulation (in French)', url: 'https://www.ocn.ch/fr/changements-de/pays-arrivee-en-suisse' },
      tax: { label: 'Service des contributions (in French)', url: 'https://www.fr.ch/impots/impot-a-la-source' },
      premiums: {
        label: 'Caisse de compensation (in French)',
        url: 'https://www.ecasfr.ch/fr/Assurances/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie.html',
      },
      schools: { label: 'Scolarité obligatoire (in French)', url: 'https://www.fr.ch/formation-et-ecoles/scolarite-obligatoire' },
    },
    residents: {
      text: 'In Fribourg, foreign nationals arriving from abroad or from another canton report first to the cantonal Service de la population et des migrants (SPoMi) and then to their commune, all within two weeks.',
      source: {
        label: 'Hello Fribourg (in French)',
        url: 'https://www.fr.ch/hello-fribourg/arriver-dans-le-canton-de-fribourg/annoncer-votre-arrivee',
      },
    },
    notes: [
      {
        text: 'In Fribourg, premium reductions need an application to the cantonal compensation office, which must arrive by 31 August of the current year. For people who already receive one, the next year is reviewed automatically.',
        source: {
          label: 'Caisse de compensation (in French)',
          url: 'https://www.ecasfr.ch/fr/Assurances/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie.html',
        },
      },
      {
        text: 'Fribourg’s official languages are French and German. Each commune’s official language is French or German, and both can be where there is a significant long-established minority; you can address authorities responsible for the whole canton in either.',
        source: { label: 'Constitution fribourgeoise (in French)', url: 'https://bdlf.fr.ch/app/fr/texts_of_law/10.1' },
      },
    ],
  },
  {
    code: 'SO',
    name: 'Solothurn',
    local: 'Solothurn',
    languages: ['de'],
    capital: 'Solothurn',
    offices: {
      portal: { label: 'Kanton Solothurn (in German)', url: 'https://so.ch/' },
      welcome: {
        label: 'Anlaufstellen Integration (in German)',
        url: 'https://so.ch/verwaltung/departement-des-innern/amt-fuer-gesellschaft-und-soziales/integration-und-gleichstellung/integrationsfoerderung/anlaufstellen/',
      },
      migration: { label: 'Migrationsamt (in German)', url: 'https://so.ch/verwaltung/departement-des-innern/migrationsamt/' },
      roads: {
        label: 'Motorfahrzeugkontrolle (in German)',
        url: 'https://so.ch/verwaltung/bau-und-justizdepartement/motorfahrzeugkontrolle/fuehrerinnen-und-fuehrer/fahrzeugfuehrerinnen-und-fahrzeugfuehrer/umtausch-des-auslaendischen-fuehrerausweises/',
      },
      tax: {
        label: 'Steueramt (in German)',
        url: 'https://so.ch/verwaltung/finanzdepartement/steueramt/quellensteuer/formulare-arbeitnehmende/',
      },
      premiums: { label: 'Ausgleichskasse Solothurn (in German)', url: 'https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv' },
      schools: {
        label: 'Volksschulamt (in German)',
        url: 'https://so.ch/verwaltung/departement-fuer-bildung-kultur-und-sport/volksschulamt/',
      },
    },
    notes: [
      {
        text: 'In Solothurn, the compensation office AKSO sends an application form to people who probably qualify for premium reductions, judging by their final tax data; it must be returned within 30 days. People taxed at source apply themselves, from May until 31 December of the year concerned.',
        source: { label: 'Ausgleichskasse Solothurn (in German)', url: 'https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv' },
      },
    ],
  },
  {
    code: 'BS',
    name: 'Basel-Stadt',
    local: 'Basel-Stadt',
    languages: ['de'],
    capital: 'Basel',
    offices: {
      portal: { label: 'Kanton Basel-Stadt (in German)', url: 'https://www.bs.ch/' },
      welcome: {
        label: 'Neu in Basel-Stadt (in German)',
        url: 'https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/neuinbasel',
      },
      migration: { label: 'Migrationsamt (in German)', url: 'https://www.bs.ch/jsd/bdm/migrationsamt' },
      roads: {
        label: 'Motorfahrzeugkontrolle (in German)',
        url: 'https://www.bs.ch/themen/mobilitaet/fuehrerausweise/umtausch-schweizer-fuehrerausweis',
      },
      tax: { label: 'Steuerverwaltung (in German)', url: 'https://www.bs.ch/themen/arbeit-und-steuern/quellensteuer' },
      premiums: { label: 'Amt für Sozialbeiträge (in German)', url: 'https://www.bs.ch/themen/finanzielle-hilfe/leistungen/praemienverbilligung' },
      schools: {
        label: 'Schulsystem Basel-Stadt (in German)',
        url: 'https://www.bs.ch/themen/bildung-und-kinderbetreuung/schule/das-schulsystem',
      },
    },
    residents: {
      text: 'In the city of Basel, the residents’ office is the cantonal Einwohneramt. People moving to Riehen or Bettingen can register there or with their commune, but foreign nationals arriving from abroad must go to the Einwohneramt in person to have their biometric data taken.',
      source: {
        label: 'Einwohneramt Basel-Stadt (in German)',
        url: 'https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt/anmeldeformular-pdf-fuer-nicht-digitale-anmeldung-im-kanton-basel-stadt',
      },
    },
    notes: [
      {
        text: 'Basel-Stadt has a minimum wage for work done in the canton: CHF 22.50 gross an hour from 1 January 2027 (CHF 22.20 in 2026), plus holiday pay for hourly workers. It doesn’t apply in sectors with a generally binding collective agreement.',
        source: { label: 'Mindestlohn Basel-Stadt (in German)', url: 'https://www.bs.ch/wsu/awa/arbeitsbeziehungen/loehne/mindestlohn' },
      },
      {
        text: 'In Basel-Stadt, premium reductions are only paid on application to the Amt für Sozialbeiträge and start the month after you apply. If you move from abroad and apply within three months, they start with your insurance; from another canton, only on the next 1 January.',
        source: { label: 'Amt für Sozialbeiträge (in German)', url: 'https://www.bs.ch/themen/finanzielle-hilfe/leistungen/praemienverbilligung' },
      },
    ],
  },
  {
    code: 'BL',
    name: 'Basel-Landschaft',
    local: 'Basel-Landschaft',
    languages: ['de'],
    capital: 'Liestal',
    offices: {
      portal: { label: 'Kanton Basel-Landschaft (in German)', url: 'https://www.baselland.ch/' },
      welcome: { label: 'Hallo Baselland', url: 'https://www.hallo-baselland.ch/en' },
      migration: {
        label: 'Amt für Migration (in German)',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/amt_fuer_migration',
      },
      roads: {
        label: 'Motorfahrzeugkontrolle (in German)',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/motorfahrzeugkontrolle/fuehrer-und-lernfahrausweise/motorfahrzeugfuehrer-aus-dem-ausland',
      },
      tax: {
        label: 'Steuerverwaltung (in German)',
        url: 'https://www.baselland.ch/politik-und-behorden/direktionen/finanz-und-kirchendirektion/steuerverwaltung/quellensteuer',
      },
      premiums: {
        label: 'SVA Basel-Landschaft (in German)',
        url: 'https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv',
      },
      schools: {
        label: 'Hallo Baselland: Compulsory Education',
        url: 'https://www.hallo-baselland.ch/en/school-and-education/compulsory-education',
      },
    },
    notes: [
      {
        text: 'In Basel-Landschaft, people moving from another canton, or from abroad if they aren’t taxed at source, apply in writing to SVA Basel-Landschaft for premium reductions for the year after their move, by 31 December of that year.',
        source: {
          label: 'SVA Basel-Landschaft (in German)',
          url: 'https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv/zuziehende-personen',
        },
      },
    ],
  },
]
