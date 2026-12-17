import { complete, fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'

const federalism: Source = {
  label: 'ch.ch: Swiss federalism',
  url: 'https://www.ch.ch/en/political-system/operation-and-organisation-of-switzerland/federalism/',
}
const politics: Source = { label: 'FDFA: Political system', url: 'https://www.aboutswitzerland.eda.admin.ch/en/political-system' }
const languages: Source = { label: 'FDFA: Languages', url: 'https://www.aboutswitzerland.eda.admin.ch/en/language' }
const dialects: Source = {
  label: 'FDFA: Languages and dialects',
  url: 'https://www.aboutswitzerland.eda.admin.ch/en/languages-and-dialects',
}
const romansh: Source = {
  label: 'FDFA: Romansh',
  url: 'https://www.aboutswitzerland.eda.admin.ch/en/allegra-a-look-at-romansh-switzerlands-fourth-language',
}
const romanshHello: Source = {
  label: 'Engadin tourism: Romansh phrases',
  url: 'https://www.engadin.com/en/das-unterengadin/kultur/romansh-language',
}
const bern: Source = {
  label: 'Canton of Bern: Living together',
  url: 'https://www.hallo-bern.ch/en/good-to-know/living-together-in-switzerland',
}
const baselland: Source = {
  label: 'Basel-Landschaft: Coexistence',
  url: 'https://www.hallo-baselland.ch/en/good-to-know/what-makes-switzerland-tick',
}
const greetings: Source = {
  label: 'Linguistik online: Greeting rituals',
  url: 'https://bop.unibe.ch/linguistik-online/article/view/1426/2421',
}
const dialectAtlas: Source = {
  label: 'SRF: Dialect atlas (in German)',
  url: 'https://www.srf.ch/radio-srf-1/mundart/dialektatlas-schweiz-gruessen-beim-wandern-siezen-im-buero-alt-und-jung-im-vergleich',
}
const gell: Source = { label: 'DWDS dictionary: gell (in German)', url: 'https://www.dwds.de/wb/gell' }
const fanChant: Source = {
  label: 'SRF: Fan chants (in German)',
  url: 'https://www.srf.ch/radio-srf-3/musik/fangesaenge-im-stadion-hopp-schwiiz-geht-s-noch-lahmer',
}
const merci: Source = { label: 'Duden: merci (in German)', url: 'https://www.duden.de/rechtschreibung/merci' }

/** Shared with the arrival unit: a term must mean the same everywhere in the course. */
export const gemeinde = pair('Gemeinde', 'Commune or municipality, the local authority where you register (commune in French, comune in Italian)')

// Murmi's sayings in index.ts are all explained here.
const w = {
  hoi: pair('Hoi!', 'Hi! An informal Swiss German greeting for people you know well'),
  gruezi: pair('Grüezi!', 'Hello! The polite greeting in much of German-speaking Switzerland, for people you address as Sie'),
  gruessech: pair('Grüessech!', 'Hello! The polite greeting in Bernese German'),
  merci: pair('Merci vilmal!', 'Thank you very much! Merci means thanks, vilmal means many times'),
  guete: pair('En Guete!', 'Enjoy your meal! Said before eating, and to colleagues heading off to lunch'),
  gliichfalls: pair('Merci, gliichfalls!', 'Thanks, the same to you! The usual reply to En Guete and other good wishes'),
  hopp: pair('Hopp Schwiiz!', 'Let’s go, Switzerland! The cheer at sports events'),
  widerluege: pair('Uf Widerluege!', 'Goodbye! The polite farewell to people you address as Sie'),
  gaell: pair('Gäll?', 'Right? Isn’t it? Added to a sentence when the speaker expects you to agree'),
  tschau: pair('Tschau zäme!', 'Bye, everyone! Tschau is an informal bye, and zäme means all together'),
  sie: pair('Sie', 'The polite “you” for adults you don’t know well, such as officials, shop staff and new neighbours'),
  du: pair('du', 'The informal “you” for friends, family and children; many workplaces use it too'),
  kanton: pair('Kanton', 'Canton, one of the 26 member states of Switzerland, each with its own constitution'),
  gemeinde,
  bundesstadt: pair('Bundesstadt', 'Federal city, the official title of Bern: Switzerland has no official capital'),
  romandie: pair('Romandie', 'The French-speaking part of Switzerland'),
  schweizerdeutsch: pair('Schweizerdeutsch', 'Swiss German, the spoken dialects of German-speaking Switzerland'),
  hochdeutsch: pair('Hochdeutsch', 'Standard German, used for writing, at school and in official letters'),
  bonjour: pair('Bonjour', 'Hello in French, the usual greeting in the Romandie'),
  buongiorno: pair('Buongiorno', 'Hello in Italian, the greeting in Ticino and the Italian-speaking valleys'),
  allegra: pair('Allegra', 'Hello in Romansh, heard in the Romansh-speaking valleys of Graubünden'),
}

export const welcome: Unit = {
  id: 'welcome',
  title: 'Welcome to Switzerland',
  tips: [
    {
      title: 'Cantons and communes',
      text: 'Switzerland has three political levels: the Confederation, 26 cantons and around 2,100 communes. Each canton has its own constitution and taxes, so many rules differ from one canton to the next. Your commune (Gemeinde) keeps the register of residents, so that’s where you register when you move in.',
      source: federalism,
    },
    {
      title: 'Four national languages',
      text: 'German, French, Italian and Romansh are all national languages. German is the most widely spoken, French is the main language of the Romandie, Italian of Ticino and parts of Graubünden, and Romansh is spoken in parts of Graubünden. Bern, Fribourg, Valais and Graubünden are officially multilingual.',
      source: languages,
    },
    {
      title: 'Spoken dialect, written standard',
      text: 'In German-speaking Switzerland, everyday life happens in Swiss German (Schweizerdeutsch) dialects, which differ from region to region. Apart from text messages, people write in Standard German (Hochdeutsch), so letters and forms are in the German you may know from class.',
      source: dialects,
    },
    {
      title: 'Handshakes and punctuality',
      text: 'A Swiss greeting is a handshake with eye contact, between men and women too. Say please and thank you often: in shops it’s almost a ritual. And if you’ll be more than five minutes late, phone ahead.',
      source: bern,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('welcome-hello', 'Say hello', 'star', [
      quiz('You walk into a small shop in Zurich. How do you say hello politely?', 'Grüezi!', ['Tschau zäme!', 'En Guete!'],
        'Grüezi is the polite hello in much of German-speaking Switzerland, for people you address as Sie. Friends greet each other with Hoi, Salü or Tschau instead.',
        greetings),
      terms([
        pair('Grüezi', 'Hello in Swiss German'),
        pair('Bonjour', 'Hello in French'),
        pair('Buongiorno', 'Hello in Italian'),
        pair('Allegra', 'Hello in Romansh'),
      ], 'Each national language has its own hello: in the Romansh-speaking valleys of Graubünden, people say Allegra. Listen to what people around you say, and greet them the same way.', romanshHello),
      fact('Hoi is the right way to greet an official at the commune.', false,
        'Hoi is informal: people say it when they know each other well. With officials and people you don’t know, use the polite greeting, such as Grüezi, or Griezi as they say in Basel.',
        baselland),
      quiz('You meet a new colleague in Bern. What usually comes with the hello?', 'A handshake and eye contact', ['A hug', 'A bow, avoiding eye contact'],
        'A Swiss greeting involves shaking hands and looking each other in the eye, also between men and women. Among friends, greetings vary more.',
        bern),
      complete('In the canton of Bern, the polite hello in Bernese German is Grüessech.', 'Grüessech', ['Hoi', 'Tschau'],
        'In the canton of Bern, people say Grüessech in Bernese German and Bonjour in French. If you’re not sure which greeting to use there, these two are the best choice.',
        bern),
      quiz('You’re leaving a bank in Zurich. Which goodbye is polite?', 'Uf Widerluege!', ['Hopp Schwiiz!', 'Gäll?'],
        'Uf Widerluege and ade are goodbyes for people you address as Sie. Tschau and tschüss are for friends and family.',
        greetings),
    ]),
    lesson('welcome-country', 'Cantons and communes', 'star', [
      quiz('How many cantons does Switzerland have?', '26', ['16', '20'],
        'Switzerland has three political levels: the Confederation, 26 cantons and around 2,100 communes. Each level has its own powers and tasks.',
        federalism),
      fact('Bern is the official capital of Switzerland.', false,
        'Switzerland has no official capital. Bern is the federal city (Bundesstadt): as the seat of government, it works as the capital in practice.',
        politics),
      quiz('Which political level keeps the register of residents?', 'The commune', ['The Confederation', 'The canton’s parliament'],
        'Communes keep the register of the resident population. That’s why you register with your commune (Gemeinde) when you move in.',
        federalism),
      terms([
        pair('Confederation', 'Foreign policy, defence, customs and currency'),
        pair('Kanton', 'Its own constitution, budget and taxes'),
        pair('Gemeinde', 'Residents’ register, schools and local planning'),
        pair('Subsidiarity', 'Tasks stay at the lowest level that can handle them'),
      ], 'Power is shared by the Confederation, the cantons and the communes. Under the principle of subsidiarity, nothing that a lower level can do should be done higher up.', federalism),
      fact('Each canton has its own constitution.', true,
        'Cantons enjoy a lot of autonomy: each has its own constitution and sets its own budget and taxes. That’s why many rules differ from one canton to the next.',
        federalism),
      quiz('Who governs Switzerland at the federal level?', 'The Federal Council, seven members who decide together', ['A president elected by the people', 'A prime minister and a cabinet'],
        'The Federal Council has seven members, elected by Parliament, who work towards a consensus. Parliament has two chambers: the National Council and the Council of States.',
        politics),
    ]),
    lesson('welcome-languages', 'Four languages', 'star', [
      quiz('How many national languages does Switzerland have?', 'Four', ['Two', 'Three'],
        'German, French, Italian and Romansh are all national languages. Multilingualism is part of Swiss identity and is enshrined in law.',
        languages),
      terms([
        pair('German', 'The most widely spoken'),
        pair('French', 'Main language of the Romandie'),
        pair('Italian', 'Main language of Ticino'),
        pair('Romansh', 'Spoken in parts of Graubünden'),
      ], 'German is the main language for more than 60% of people, mostly spoken as Swiss German dialects. Italian is also the main language in some parts of Graubünden.', languages),
      quiz('What is the French-speaking part of Switzerland called?', 'Romandie', ['Ticino', 'Graubünden'],
        'French is the official language of the Romandie. Swiss French differs only slightly from standard French, so standard French will serve you well there.',
        dialects),
      fact('Ticino is the only place in Switzerland where Italian is a main language.', false,
        'Italian is also the official language in the southern valleys of Graubünden, such as Val Poschiavo and Val Bregaglia. Swiss Italian is shaped by Lombard dialects and by the other national languages.',
        dialects),
      quiz('Which canton is officially multilingual?', 'Fribourg', ['Zurich', 'Ticino'],
        'Four cantons are officially multilingual: Bern, Fribourg, Valais and Graubünden. So is the city of Biel/Bienne.',
        languages),
      quiz('Graubünden is the only canton with three official languages. Which three?', 'German, Romansh and Italian', ['German, French and Italian', 'French, Italian and Romansh'],
        'Graubünden is Switzerland’s only trilingual canton. Romansh speakers are all bilingual: they also speak another national language.',
        romansh),
      complete('In German-speaking Switzerland, people speak dialect but usually write in Standard German.', 'Standard German', ['Swiss German', 'English'],
        'Apart from informal messages, Swiss German isn’t written. Children start learning Standard German (Hochdeutsch) when they go to school.',
        dialects),
    ]),
    lesson('welcome-dialect', 'Murmi’s Swiss German', 'book', [
      situation('story', [
        'It’s your first week at a new job in Zurich.',
        'At noon, your colleague Anna picks up her lunch box.',
        'Anna: I’m off to lunch. En Guete mitenand!',
        'Everyone answers: Merci, gliichfalls!',
      ], 'What is Anna wishing her colleagues?', 'Enjoy your meal', ['Have a nice weekend', 'Get well soon'],
      'En Guete means enjoy your meal, and mitenand (together) addresses everybody. It’s polite to wish it to colleagues before you leave for lunch, and the reply is Merci, gliichfalls: thanks, the same to you.',
      greetings),
      quiz('Your neighbour says: “Lovely weather today, gäll?” What does gäll mean?', 'Right?', ['Goodbye', 'Excuse me'],
        'Gäll? (gell in Standard German) means “right?” or “isn’t it?”. It turns a remark into a friendly question that expects you to agree.',
        gell),
      quiz('The Swiss national football team is playing. What do the fans chant?', 'Hopp Schwiiz!', ['Uf Widerluege!', 'En Guete!'],
        'Hopp Schwiiz! means “Let’s go, Switzerland!” You’ll hear it at sports events whenever a Swiss team plays.',
        fanChant),
      terms([
        pair('Hoi!', 'Hi! (to people you know well)'),
        pair('Grüezi!', 'Hello! (to people you address as Sie)'),
        pair('Tschau zäme!', 'Bye, everyone! (informal)'),
        pair('Uf Widerluege!', 'Goodbye! (polite)'),
      ], 'Hoi and tschau go with first names and du, Grüezi and uf Widerluege with Sie. Add zäme, “together”, when you greet a whole group.', greetings),
      quiz('A neighbour helps you carry boxes up the stairs. What do you say?', 'Merci vilmal!', ['En Guete!', 'Hopp Schwiiz!'],
        'Merci is the everyday Swiss word for thanks, and vilmal means many times. Merci vilmal! is a warm “thank you very much”.',
        merci),
      fact('Swiss German speakers from Basel, Zurich and Bern can understand each other.', true,
        'The dialects of Basel, Zurich and Bern differ a lot, but all Swiss German speakers understand each other. Some dialects, like Upper Valais German, have especially strong regional features.',
        dialects),
    ]),
    lesson('welcome-manners', 'First etiquette', 'talk', [
      situation('dialogue', [
        'You meet your new landlord for the first time.',
        'Landlord: Grüezi! I’m Peter Keller.',
      ], 'What’s the best reply?', 'Grüezi, Mr Keller. Nice to meet you.', ['Hoi Peter, what’s up?', 'Tschau zäme!'],
      'With someone new, use the polite form: Grüezi with Mr or Ms and the surname. First names, Hoi and du come later, once you’re on informal terms.',
      greetings),
      fact('In many companies in German-speaking Switzerland, everyone says du, even to the boss.', true,
        'Many companies have introduced du for everyone, and younger people say du to their boss much more often than older people. Elsewhere, start with Sie.',
        dialectAtlas),
      quiz('You’ll be ten minutes late for an appointment. What’s expected?', 'Phone ahead and say you’ll be late', ['Apologise only if someone asks', 'Nothing: ten minutes isn’t late'],
        'Swiss punctuality isn’t just a cliché: if you’ll be more than five minutes late, phone ahead. At work, even five minutes counts as late.',
        bern),
      fact('Dropping in on Swiss friends without warning is common and welcome.', false,
        'Private meetings are generally planned ahead, and unannounced visits are not common. Agree on a time first.',
        bern),
      quiz('Your neighbour is bothered by your music. How might they tell you?', 'With a polite note or letter', ['By shouting from the balcony', 'By telling the whole building first'],
        'Many people avoid direct confrontation: a neighbour who feels disturbed may write you a letter instead of knocking. If you’re unsure what someone means, ask.',
        baselland),
      quiz('In a Swiss shop, how often will you say please and thank you?', 'Several times: it’s almost a ritual', ['Once, at the very end', 'Rarely: it sounds too formal'],
        'Saying please and thank you several times in shops or restaurants is almost a ritual. Politeness matters a lot in Switzerland.',
        bern),
    ]),
    lesson('welcome-review', 'Grüezi, Switzerland!', 'trophy', [
      terms([
        pair('En Guete!', 'Enjoy your meal!'),
        pair('Merci, gliichfalls!', 'Thanks, the same to you!'),
        pair('Grüezi mitenand!', 'Hello, everybody!'),
        pair('Tschau zäme!', 'Bye, everyone!'),
      ], 'Mitenand and zäme both mean together: add them when you greet or say goodbye to a group. Merci, gliichfalls is the polite reply to good wishes.', greetings),
      complete('Bern is officially called the federal city, as the seat of the Swiss government.', 'federal city', ['capital city', 'royal city'],
        'Bern works as the capital in practice, but its official title is federal city (Bundesstadt). Officially, Switzerland has no capital.',
        politics),
      quiz('Where is Italian the main language?', 'In Ticino and some valleys of Graubünden', ['In Geneva and Vaud', 'In Basel and Zurich'],
        'Italian is the official language in Ticino and in the southern valleys of Graubünden. Like Swiss German, the local dialects are mostly spoken, not written.',
        dialects),
      complete('If you’ll be more than five minutes late, phone ahead.', 'five minutes', ['thirty minutes', 'two hours'],
        'Punctuality matters, especially at work. Private meetings are planned ahead, so a quick call before you’re late is appreciated.',
        bern),
      fact('Romansh is one of Switzerland’s four national languages.', true,
        'Romansh became a national language in 1938. Around 60,000 people speak it, mostly in the canton of Graubünden.',
        romansh),
      quiz('You greet a group of neighbours you don’t know yet. What do you say?', 'Grüezi mitenand!', ['Hoi zäme, what’s up?', 'En Guete!'],
        'Grüezi is the polite greeting, and mitenand (together) addresses the whole group. Hoi zäme would be the informal version, for friends.',
        greetings),
    ]),
  ],
}
