import type { Course } from '../types'
import { meta } from './meta'
import { talks as settlingTalks, units as settling } from './settling'
import { talks as everydayTalks, units as everyday } from './everyday'
import { talks as practicalTalks, units as practical } from './practical'

export const course: Course = {
  id: 'en-ch',
  ...meta,
  // Murmi greets newcomers in Swiss German; the glossary explains each word.
  sayings: ['Hoi!', 'Grüezi!', 'Merci vilmal!', 'En Guete!', 'Hopp Schwiiz!', 'Uf Widerluege!', 'Gäll?', 'Tschau zäme!'],
  // Swiss terms of the day. No 'flag': it shows the flag of `to`, which is English here.
  daily: [
    ['Gemeinde', 'Your commune, where you register after moving in', 'home'],
    ['Hausordnung', 'House rules: quiet hours, the laundry room and shared spaces', 'book'],
    ['Apotheke', 'Pharmacy, a good first stop for minor health problems', 'heart'],
    ['Billett', 'A ticket for the train, bus, tram or cinema', 'train'],
    ['Znüni', 'A mid-morning snack, around nine o’clock', 'apple'],
    ['Apéro', 'Drinks and nibbles shared with friends or colleagues', 'cup'],
    ['Glace', 'Ice cream: the Swiss word comes from French', 'ice'],
    ['Zopf', 'Braided butter bread, a Sunday breakfast classic', 'bread'],
    ['Kafi', 'Coffee, in Swiss German', 'coffee'],
  ],
  units: [...settling, ...everyday, ...practical],
  talks: [...settlingTalks, ...everydayTalks, ...practicalTalks],
}
