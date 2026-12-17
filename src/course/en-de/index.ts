import type { Course } from '../types'
import { cafe } from './cafe'
import { greetings } from './greetings'
import { home } from './home'
import { meta } from './meta'
import { people } from './people'
import { plans } from './plans'
import { shopping } from './shopping'
import { talks } from './talks'
import { town } from './town'
import { train } from './train'

const units = [greetings, cafe, people, shopping, town, train, home, plans]

/**
 * Swiss German, exactly as written: no available voice reads it correctly, so these lines are
 * text only, and their tips say how they sound. This includes lines made only of a Swiss greeting
 * and a name. Standard German sentences that merely contain Grüezi, Hoi or Merci, as Swiss people
 * use them when they speak Standard German, stay audible.
 */
const swissGerman = [
  // Murmi’s sayings and words of the day
  'Grüezi!', 'En Guete!', 'Freut mi!', 'Merci vilmal!', 'Es isch nöd wiit!', 'Gueti Reis!', 'Willkomme!', 'Schöns Wuchenänd!',
  'Hoi!', 'Kafi',
  // Say hello
  'Uf Widerluege!', 'Grüezi mitenand!', 'Grüezi, Frau Keller!', 'Wie gaht’s?', 'Mir gaht’s guet.', 'Gärn gscheh!', 'Exgüsi!',
  'Murmi sagt: Grüezi mitenand!', 'Super! Hoi, Reto! Wie gaht’s?', 'Exgüsi! Es tut mir leid!', 'Ja! Merci vilmal!',
  // Café and bakery
  'En Kafi, bitte.', 'Was choschtet das?',
  // Meet people
  'Ich bi de Reto.', 'Vo wo chunsch?', 'Ich verstah nöd.', 'Chönd Sie bitte Hochdütsch rede?', 'Priya sagt: Ich verstah nöd!',
  'Freut mi! Vo wo chömed Sie?',
  // Go shopping
  'Das macht füf Franke füfzg.', 'Bruuched Sie es Säckli?', 'Ich gang go poschte.', 'Händ Sie Cumulus?',
  'An der Kasse fragt die Kassiererin: Bruuched Sie es Säckli?',
  // Find your way
  'Es isch nöd wiit.', 'Wo isch de Bahnhof?', 'Eine Frau sagt: Grad us und dänn links. Es isch nöd wiit.',
  // Take the train
  'De Zug hät Verspätig.', 'Isch da no frei?', 'Murmi fragt eine Frau: Isch da no frei?', 'Ja, klar! Gueti Reis!',
  // At home
  'Kei Problem!', 'Isch guet.', 'Isch guet. Kei Problem!', 'Brunner, grüezi.',
  // Make plans
  'Chunsch au?', 'Proscht!', 'Gäll?', 'Nina lacht: In den Bergen grüsst man alle, gäll?', 'Dann sagt Nina: Lueg! Bald regnet es.',
  'Wir grillieren am Samstag am See. Chunsch au?',
  // Conversations
  'Grüezi! Händ Sie Cumulus?', 'Merci. Bruuched Sie es Säckli?', 'Kei Problem. Bruuched Sie es Säckli?', 'Merci vilmal! Schöne Tag no!',
  'Gärn gscheh! Uf Widerluege!', 'Gärn gscheh! Und willkomme im Huus!', 'Gern! Hier, dein Weisswein. Proscht!',
  'Gern! Hier, dein Mineral. Proscht!', 'Super! Dann schöns Wuchenänd!', 'Auch schön! Schöns Wuchenänd!',
]

// A story or dialogue is also one phrase, all its lines joined: text only when one of its lines is.
const scenes = units.flatMap(unit => unit.lessons.flatMap(lesson => lesson.exercises))
  .filter(ex => (ex.kind === 'story' || ex.kind === 'dialogue') && ex.pairs?.some(line => swissGerman.includes(line.phrase)))
  .map(ex => ex.phrase)

export const course: Course = {
  id: 'en-de',
  ...meta,
  // Murmi says one phrase per unit in Swiss German (Zurich spelling); each one comes up in the course.
  sayings: ['Grüezi!', 'En Guete!', 'Freut mi!', 'Merci vilmal!', 'Es isch nöd wiit!', 'Gueti Reis!', 'Willkomme!', 'Schöns Wuchenänd!'],
  silent: [...swissGerman, ...scenes],
  daily: [
    ['Hoi!', 'Hi!', 'flag'], ['Kafi', 'coffee (Swiss German)', 'coffee'], ['die Glace', 'the ice cream', 'ice'],
    ['der Zopf', 'the braided loaf', 'bread'], ['das Hahnenwasser', 'the tap water', 'water'], ['der Zug', 'the train', 'train'],
    ['die Wohnung', 'the apartment', 'home'], ['grillieren', 'to barbecue', 'fire'], ['Merci vilmal!', 'Thanks a lot!', 'heart'],
    ['der Apéro', 'the Apéro (drinks and snacks)', 'cup'], ['die Aktion', 'the special offer', 'shop'],
  ],
  units,
  talks,
}
