import type { Course } from '../types'
import { meta } from './meta'
import { talks as talksA, units as unitsA } from './part-a'
import { talks as talksB, units as unitsB } from './part-b'
import { talks as talksC, units as unitsC } from './part-c'
import { talks as talksD, units as unitsD } from './part-d'

// The German version of Living in Switzerland (`en-ch`), for German-speaking newcomers:
// the same units, lessons and facts, with German sources and the Swiss terms Germans and Austrians don't know.
export const course: Course = {
  id: 'de-ch',
  ...meta,
  // Murmi greets newcomers in Swiss German; the glossary of the first unit explains each saying.
  sayings: ['Hoi!', 'Grüezi!', 'Merci vilmal!', 'En Guete!', 'Hopp Schwiiz!', 'Uf Widerluege!', 'Gäll?', 'Tschau zäme!'],
  // Swiss words of the day. No 'flag': it shows the flag of `to`.
  daily: [
    ['Gemeinde', 'Hier meldest du dich nach dem Umzug an', 'home'],
    ['Hausordnung', 'Regeln im Mietshaus: Ruhezeiten, Waschküche, gemeinsame Räume', 'book'],
    ['Spital', 'Krankenhaus', 'heart'],
    ['Billett', 'Fahrkarte für Zug, Bus, Tram oder Kino', 'train'],
    ['Znüni', 'Zwischenmahlzeit am Vormittag, um neun Uhr', 'apple'],
    ['Apéro', 'Getränke und Häppchen mit Freunden oder Kollegen', 'cup'],
    ['Glace', 'Speiseeis; das Wort kommt aus dem Französischen', 'ice'],
    ['Zopf', 'Geflochtenes Butterbrot, ein Klassiker zum Sonntagsfrühstück', 'bread'],
    ['Kafi', 'Kaffee, auf Schweizerdeutsch', 'coffee'],
    ['Hahnenwasser', 'Leitungswasser, auf Schweizer Art gesagt', 'water'],
  ],
  units: [...unitsA, ...unitsB, ...unitsC, ...unitsD],
  talks: [...talksA, ...talksB, ...talksC, ...talksD],
}
