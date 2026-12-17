import { retry, say } from '../author'
import type { Scenario, Turn } from '../types'

// Learners reply in Standard German; the app accepts greetings such as Grüezi, Hoi or Sali
// before a reply and thanks such as Merci after it on its own. Swiss German lines are text only.

function extra(phrase: string, meaning: string, [total, inEnglish]: [string, string], [withCoffee, withCoffeeInEnglish]: [string, string]): Turn {
  return {
    phrase: `${phrase} Sonst noch etwas?`, meaning: `${meaning} Anything else?`,
    task: 'Say that’s all, or add a coffee to go.',
    hint: '“Das ist alles” means “that’s all.” A coffee to go is “einen Kaffee zum Mitnehmen.”',
    options: [
      say('done', 'Nein, danke. Das ist alles.', 'No, thanks. That’s all.',
        { phrase: `Das macht ${total}. Merci und schönen Tag noch!`, meaning: `That’s ${inEnglish}. Thanks, and have a nice day!` },
        'Das ist alles', 'Nein das ist alles', 'Nein', 'Das wäre alles', 'Das wär’s', 'Das war’s', 'Nein danke das wär’s'),
      retry('Ja, bitte.', 'Yes, please.', '“Ja” alone doesn’t say what else you’d like. Say “Das ist alles,” or ask for a coffee to go.'),
      say('coffee', 'Und einen Kaffee zum Mitnehmen.', 'And a coffee to go.',
        { phrase: `Gern. Zusammen macht das ${withCoffee}. Merci und schönen Tag noch!`, meaning: `Sure. That’s ${withCoffeeInEnglish} together. Thanks, and have a nice day!` },
        'Einen Kaffee zum Mitnehmen', 'Ein Kaffee zum Mitnehmen', 'Noch einen Kaffee zum Mitnehmen', 'Und einen Kaffee', 'Einen Kaffee',
        'Noch einen Kaffee', 'Ja einen Kaffee zum Mitnehmen', 'Ja einen Kaffee', 'Ja noch einen Kaffee', 'Ich hätte gern einen Kaffee zum Mitnehmen',
        'Ich nehme noch einen Kaffee', 'Einen Kaffee to go'),
    ],
  }
}

const bakery: Scenario = {
  id: 'bakery', icon: 'cafe', title: 'At the bakery', goal: 'Buy croissants or a Zopf', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Was darf es sein?', meaning: 'Hello! What can I get you?',
      task: 'Order two croissants or a braided loaf.',
      hint: '“Gipfeli” are croissants, and a “Zopf” is a braided loaf. “Zwei Gipfeli, bitte” is all you need.',
      options: [
        say('gipfeli', 'Zwei Gipfeli, bitte.', 'Two croissants, please.', 'gipfeli',
          'Zwei Gipfeli', 'Ich hätte gern zwei Gipfeli', 'Ich hätte gerne zwei Gipfeli', 'Ich nehme zwei Gipfeli', 'Ich möchte zwei Gipfeli'),
        retry('Auf Wiedersehen!', 'Goodbye!', 'You’ve only just come in! Order something first: Gipfeli or a Zopf.'),
        say('zopf', 'Einen Zopf, bitte.', 'A braided loaf, please.', 'zopf',
          'Einen Zopf', 'Ein Zopf', 'Zopf', 'Ich hätte gern einen Zopf', 'Ich hätte gerne einen Zopf', 'Ich nehme einen Zopf', 'Ich möchte einen Zopf'),
      ],
    },
    gipfeli: {
      phrase: 'Gern. Buttergipfeli oder Laugengipfeli?', meaning: 'Sure. Butter croissants or pretzel croissants?',
      task: 'Choose butter croissants or pretzel croissants.',
      hint: '“Laugengipfeli” are made with pretzel dough. Name the one you want and add “bitte.”',
      options: [
        say('butter', 'Buttergipfeli, bitte.', 'Butter croissants, please.', 'butter',
          'Buttergipfeli', 'Butter', 'Die Buttergipfeli', 'Zwei Buttergipfeli', 'Lieber Buttergipfeli'),
        retry('Mit Milch, bitte.', 'With milk, please.', 'Milk is for coffee. Choose butter croissants or pretzel croissants.'),
        say('laugen', 'Laugengipfeli, bitte.', 'Pretzel croissants, please.', 'laugen',
          'Laugengipfeli', 'Laugen', 'Die Laugengipfeli', 'Zwei Laugengipfeli', 'Lieber Laugengipfeli'),
      ],
    },
    zopf: {
      phrase: 'Gern. Einen grossen oder einen kleinen Zopf?', meaning: 'Sure. A big or a small braided loaf?',
      task: 'Choose a big or a small Zopf.',
      hint: '“Gross” means big and “klein” means small: “Einen grossen” or “Einen kleinen.”',
      options: [
        say('big', 'Einen grossen, bitte.', 'A big one, please.', 'big',
          'Einen grossen', 'Gross', 'Grossen', 'Einen grossen Zopf', 'Den grossen', 'Den grossen Zopf', 'Lieber einen grossen', 'Ein grosser', 'Ein grosser Zopf'),
        say('small', 'Einen kleinen, bitte.', 'A small one, please.', 'small',
          'Einen kleinen', 'Klein', 'Kleinen', 'Einen kleinen Zopf', 'Den kleinen', 'Den kleinen Zopf', 'Lieber einen kleinen', 'Ein kleiner', 'Ein kleiner Zopf'),
        retry('Zwei Gipfeli, bitte.', 'Two croissants, please.', 'Gipfeli are great too, but first: a big Zopf or a small one?'),
      ],
    },
    butter: extra('Bitte schön, zwei Buttergipfeli.', 'Here you go, two butter croissants.',
      ['drei Franken vierzig', 'three francs forty'], ['sieben Franken neunzig', 'seven francs ninety']),
    laugen: extra('Bitte schön, zwei Laugengipfeli.', 'Here you go, two pretzel croissants.',
      ['drei Franken achtzig', 'three francs eighty'], ['acht Franken dreissig', 'eight francs thirty']),
    big: extra('Bitte schön, ein grosser Zopf.', 'Here you go, a big braided loaf.',
      ['sieben Franken fünfzig', 'seven francs fifty'], ['zwölf Franken', 'twelve francs']),
    small: extra('Bitte schön, ein kleiner Zopf.', 'Here you go, a small braided loaf.',
      ['vier Franken achtzig', 'four francs eighty'], ['neun Franken dreissig', 'nine francs thirty']),
  },
}

function bag(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Bruuched Sie es Säckli?`, meaning: `${meaning} Do you need a bag?`,
    task: 'Say if you need a bag.',
    hint: '“Säckli” is Swiss German for a small bag. “Ich habe eine Tasche” means you brought your own.',
    options: [
      say('bag', 'Ja, bitte.', 'Yes, please.', 'bagTotal',
        'Ja', 'Ja gern', 'Ja gerne', 'Ja ein Säckli', 'Ein Säckli', 'Ja eine Tasche', 'Ja ich brauche eine Tasche', 'Ja ich brauche ein Säckli'),
      retry('Ich zahle bar.', 'I’ll pay in cash.', 'You’ll pay in a moment. First the cashier wants to know: do you need a bag?'),
      say('own', 'Nein, danke. Ich habe eine Tasche.', 'No, thanks. I have a bag.', 'ownTotal',
        'Nein', 'Ich habe eine Tasche', 'Nein ich habe eine Tasche', 'Ich habe eine', 'Nein ich habe eine', 'Ich habe meine Tasche dabei',
        'Nicht nötig', 'Nein nicht nötig'),
    ],
  }
}

function pay(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Bar oder mit Karte?`, meaning: `${meaning} Cash or card?`,
    task: 'Pay in cash or by card.',
    hint: '“Bar” means in cash. “Mit Karte” means by card.',
    options: [
      say('cash', 'Bar, bitte.', 'Cash, please.', { phrase: 'Merci vilmal! Schöne Tag no!', meaning: 'Thanks a lot! Have a nice day!' },
        'Bar', 'In bar', 'Ich zahle bar', 'Mit Bargeld', 'Bargeld'),
      say('card', 'Mit Karte, bitte.', 'By card, please.',
        { phrase: 'Gern. Halten Sie die Karte einfach ans Gerät. Schönen Tag noch!', meaning: 'Sure. Just hold your card to the reader. Have a nice day!' },
        'Mit Karte', 'Karte', 'Ich zahle mit Karte', 'Mit der Karte', 'Per Karte', 'Mit Kreditkarte', 'Mit Debitkarte'),
      retry('Das ist alles.', 'That’s all.', 'You’re done shopping – now the cashier wants to know how you’ll pay: cash or card?'),
    ],
  }
}

const checkout: Scenario = {
  id: 'checkout', icon: 'shop', title: 'At the checkout', goal: 'Pay for your groceries', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Händ Sie Cumulus?', meaning: 'Hello! Do you have a Cumulus card?',
      task: 'Say if you have a Cumulus card, the Migros points card.',
      hint: '“Händ Sie Cumulus?” is Swiss German for “Haben Sie Cumulus?” Say “Ja, hier, bitte” and show it, or “Nein, leider nicht.”',
      options: [
        say('points', 'Ja, hier, bitte.', 'Yes, here you go.', 'points',
          'Ja hier', 'Ja', 'Hier', 'Ja hier ist sie', 'Ja ich habe eine', 'Ja ich habe Cumulus', 'Ja ich habe eine Cumulus-Karte'),
        retry('Ja, mit Karte.', 'Yes, by card.', 'The cashier is asking about the Migros points card, not how you’ll pay. Do you have a Cumulus card?'),
        say('none', 'Nein, leider nicht.', 'No, unfortunately not.', 'noPoints',
          'Nein', 'Leider nicht', 'Nein ich habe keine', 'Ich habe keine', 'Nein danke'),
      ],
    },
    points: bag('Merci.', 'Thanks.'),
    noPoints: bag('Kei Problem.', 'No problem.'),
    bagTotal: pay('Hier, bitte. Das macht vierundzwanzig Franken.', 'Here you go. That’s twenty-four francs.'),
    ownTotal: pay('Gut. Das macht vierundzwanzig Franken.', 'Okay. That’s twenty-four francs.'),
  },
}

function trip(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Einfach oder retour?`, meaning: `${meaning} One-way or round trip?`,
    task: 'Choose a one-way or a round-trip ticket.',
    hint: '“Einfach” is one-way. “Retour” is a round trip.',
    options: [
      say('single', 'Einfach, bitte.', 'One-way, please.', 'single', 'Einfach', 'Nur einfach', 'Einfache Fahrt', 'Eine einfache Fahrt', 'Nur hin'),
      retry('Um acht Uhr, bitte.', 'At eight o’clock, please.', 'The agent is asking about the ticket, not the time: “einfach” (one-way) or “retour” (round trip)?'),
      say('return', 'Retour, bitte.', 'Round trip, please.', 'return', 'Retour', 'Hin und zurück', 'Hin und retour', 'Mit Rückfahrt', 'Einmal retour'),
    ],
  }
}

function halfFare(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Haben Sie ein Halbtax?`, meaning: `${meaning} Do you have a Half Fare travelcard?`,
    task: 'Say if you have a Halbtax.',
    hint: 'The Halbtax is the Half Fare travelcard. Say “Ja, ich habe ein Halbtax” or “Nein, leider nicht.”',
    options: [
      say('yes', 'Ja, ich habe ein Halbtax.', 'Yes, I have a Half Fare travelcard.',
        { phrase: 'Gut, dann zahlen Sie die Hälfte. Der Zug fährt auf Gleis sieben. Gute Reise!', meaning: 'Good, then you pay half. The train leaves from track seven. Have a good trip!' },
        'Ja', 'Ja habe ich', 'Ja ein Halbtax', 'Ich habe ein Halbtax', 'Ja ich habe eins', 'Ja mit Halbtax', 'Mit Halbtax'),
      say('no', 'Nein, leider nicht.', 'No, unfortunately not.',
        { phrase: 'Kein Problem. Der Zug fährt auf Gleis sieben. Gute Reise!', meaning: 'No problem. The train leaves from track seven. Have a good trip!' },
        'Nein', 'Leider nicht', 'Nein ich habe keins', 'Ich habe keins', 'Ich habe kein Halbtax', 'Nein danke', 'Ohne Halbtax'),
      retry('Ich habe ein Billett.', 'I have a ticket.', 'You’re buying the ticket right now! The agent wants to know if you have a Half Fare travelcard.'),
    ],
  }
}

const ticket: Scenario = {
  id: 'ticket', icon: 'station', title: 'At the ticket counter', goal: 'Buy a train ticket', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Wohin soll es gehen?', meaning: 'Hello! Where are you headed?',
      task: 'Buy a ticket to Bern or to Lucerne.',
      hint: 'Say “nach Bern” or “nach Luzern.” At Swiss counters, “Einmal Luzern” is enough.',
      options: [
        say('bern', 'Nach Bern, bitte.', 'To Bern, please.', 'bern',
          'Nach Bern', 'Bern', 'Einmal Bern', 'Einmal nach Bern', 'Ein Billett nach Bern', 'Ich möchte nach Bern', 'Ich fahre nach Bern'),
        retry('Ich wohne in Zürich.', 'I live in Zurich.', 'The agent wants to know where you’re going, not where you live. Say “nach Bern” or “nach Luzern.”'),
        say('lucerne', 'Einmal Luzern, bitte.', 'One ticket to Lucerne, please.', 'lucerne',
          'Einmal Luzern', 'Luzern', 'Nach Luzern', 'Einmal nach Luzern', 'Ein Billett nach Luzern', 'Ich möchte nach Luzern', 'Ich fahre nach Luzern'),
      ],
    },
    bern: trip('Nach Bern, gern.', 'To Bern, sure.'),
    lucerne: trip('Nach Luzern, gern.', 'To Lucerne, sure.'),
    single: halfFare('Einfach, gut.', 'One-way, okay.'),
    return: halfFare('Retour, gut.', 'Round trip, okay.'),
  },
}

function thanks(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Thank the man, or ask where the tram stop is.',
    hint: '“Vielen Dank!” is a warm thank-you. The stop is “die Haltestelle.”',
    options: [
      say('thanks', 'Vielen Dank!', 'Thanks a lot!', { phrase: 'Gärn gscheh! Uf Widerluege!', meaning: 'You’re welcome! Goodbye!' },
        'Danke', 'Danke schön', 'Dankeschön', 'Danke vielmals', 'Herzlichen Dank', 'Merci', 'Merci vielmal', 'Merci vilmal', 'Merci vielmals'),
      retry('Entschuldigung!', 'Excuse me!', 'You already have his attention. Thank him, or ask where the stop is.'),
      say('stop', 'Wo ist die Haltestelle?', 'Where is the stop?', { phrase: 'Gleich da vorne, links. Auf Wiedersehen!', meaning: 'Just up ahead, on the left. Goodbye!' },
        'Wo ist die nächste Haltestelle', 'Wo ist hier die Haltestelle', 'Und wo ist die Haltestelle', 'Wo ist die Tramhaltestelle',
        'Wo fährt das Tram', 'Wo ist das Tram', 'Gibt es eine Haltestelle'),
    ],
  }
}

const far = ['Ist das weit', 'Wie weit ist es', 'Wie weit ist das', 'Ist es weit zu Fuss', 'Wie lange zu Fuss', 'Wie lange dauert es']

const directions: Scenario = {
  id: 'directions', icon: 'directions', title: 'Asking the way', goal: 'Find the lake or the old town', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Suchen Sie etwas?', meaning: 'Hello! Are you looking for something?',
      task: 'Ask the way to the lake or to the old town.',
      hint: '“Wie komme ich zum See?” asks the way to the lake. “Ich suche die Altstadt” means you’re looking for the old town.',
      options: [
        say('lake', 'Ja, wie komme ich zum See?', 'Yes, how do I get to the lake?', 'lake',
          'Wie komme ich zum See', 'Wo ist der See', 'Ja wo ist der See', 'Ich suche den See', 'Ja ich suche den See', 'Zum See', 'Der See'),
        retry('Ist es weit?', 'Is it far?', 'First say where you want to go: the lake or the old town.'),
        say('town', 'Ja, ich suche die Altstadt.', 'Yes, I’m looking for the old town.', 'town',
          'Ich suche die Altstadt', 'Wo ist die Altstadt', 'Ja wo ist die Altstadt', 'Wie komme ich zur Altstadt', 'Ja wie komme ich zur Altstadt',
          'Wie komme ich in die Altstadt', 'Zur Altstadt', 'Die Altstadt'),
      ],
    },
    lake: {
      phrase: 'Zum See? Gehen Sie geradeaus und bei der Ampel rechts.', meaning: 'To the lake? Go straight ahead and turn right at the traffic light.',
      task: 'Check the way by repeating the turn, or ask if it’s far.',
      hint: '“Rechts” is right. “Ist es weit?” asks if it’s far.',
      options: [
        say('right', 'Bei der Ampel rechts?', 'Right at the traffic light?', 'lakeRight',
          'Rechts', 'Also rechts', 'Dann rechts', 'Also bei der Ampel rechts', 'An der Ampel rechts', 'Geradeaus und dann rechts',
          'Geradeaus und bei der Ampel rechts'),
        retry('Bei der Ampel links?', 'Left at the traffic light?', '“Links” is left. The man said “rechts,” right.'),
        say('far', 'Ist es weit?', 'Is it far?', 'lakeFar', ...far),
      ],
    },
    town: {
      phrase: 'Die Altstadt? Gehen Sie über die Brücke und dann links.', meaning: 'The old town? Go over the bridge and then left.',
      task: 'Check the way by repeating the turn, or ask if it’s far.',
      hint: '“Links” is left. “Ist es weit?” asks if it’s far.',
      options: [
        say('far', 'Ist es weit?', 'Is it far?', 'townFar', ...far),
        say('left', 'Nach der Brücke links?', 'Left after the bridge?', 'townLeft',
          'Links', 'Also links', 'Dann links', 'Also nach der Brücke links', 'Über die Brücke und dann links', 'Nach der Brücke nach links'),
        retry('Nach der Brücke rechts?', 'Right after the bridge?', '“Rechts” is right. The man said “links,” left.'),
      ],
    },
    lakeRight: thanks('Genau! Dann sehen Sie schon den See.', 'Exactly! Then you’ll already see the lake.'),
    lakeFar: thanks('Nein, nur zehn Minuten zu Fuss.', 'No, only ten minutes on foot.'),
    townLeft: thanks('Richtig! Dann sind Sie in der Altstadt.', 'That’s right! Then you’re in the old town.'),
    townFar: thanks('Zu Fuss zwanzig Minuten. Mit dem Tram nur fünf.', 'Twenty minutes on foot. Only five by tram.'),
  },
}

function laundryDay(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Heute ist mein Waschtag.`, meaning: `${meaning} Today is my laundry day.`,
    task: 'Ask when your laundry day is, or where the key to the laundry room is.',
    hint: '“Wann ist mein Waschtag?” asks for your day. The key is “der Schlüssel.”',
    options: [
      say('when', 'Wann ist mein Waschtag?', 'When is my laundry day?', 'schedule',
        'Und wann ist mein Waschtag', 'Und mein Waschtag', 'Wann kann ich waschen', 'Wann darf ich waschen', 'Wann habe ich Waschtag',
        'Welcher Tag ist mein Waschtag'),
      retry('Heute ist mein Waschtag.', 'Today is my laundry day.', 'Today is Ms. Keller’s laundry day, not yours! Ask when yours is, or where the key is.'),
      say('key', 'Wo ist der Schlüssel für die Waschküche?', 'Where is the key to the laundry room?', 'key',
        'Wo ist der Schlüssel', 'Wer hat den Schlüssel', 'Wer hat den Schlüssel für die Waschküche', 'Wo ist der Waschküchenschlüssel',
        'Und der Schlüssel'),
    ],
  }
}

function goodbye(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Thank Ms. Keller, or wish her a nice day.',
    hint: '“Vielen Dank!” is a warm thank-you. “Schönen Tag noch!” wishes a nice day.',
    options: [
      say('thanks', 'Vielen Dank, Frau Keller!', 'Thanks a lot, Ms. Keller!', { phrase: 'Gärn gscheh! Und willkomme im Huus!', meaning: 'You’re welcome! And welcome to the building!' },
        'Vielen Dank', 'Danke', 'Danke schön', 'Dankeschön', 'Danke Frau Keller', 'Danke vielmals', 'Merci', 'Merci vielmal', 'Merci vilmal',
        'Merci Frau Keller'),
      retry('Gern geschehen!', 'You’re welcome!', 'Ms. Keller helped you, so you’re the one who says thanks.'),
      say('day', 'Schönen Tag noch!', 'Have a nice day!', { phrase: 'Danke, gleichfalls! Bis bald!', meaning: 'Thanks, you too! See you soon!' },
        'Einen schönen Tag noch', 'Schönen Tag', 'Einen schönen Tag', 'Schönen Tag noch Frau Keller', 'Ihnen auch einen schönen Tag'),
    ],
  }
}

const laundry: Scenario = {
  id: 'laundry', icon: 'home', title: 'In the laundry room', goal: 'Meet your neighbor and ask about laundry day', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Sie sind neu im Haus, oder?', meaning: 'Hello! You’re new in the building, aren’t you?',
      task: 'Say yes and give your name, Sam – or say that you live on the ground floor.',
      hint: '“Ich heisse Sam” gives your name. “Ich wohne im Parterre” means you live on the ground floor.',
      options: [
        say('name', 'Ja, ich heisse Sam.', 'Yes, my name is Sam.', 'name',
          'Ich heisse Sam', 'Ja ich bin Sam', 'Ich bin Sam', 'Ja mein Name ist Sam', 'Mein Name ist Sam', 'Ja ich bin neu ich heisse Sam'),
        retry('Nein, danke.', 'No, thanks.', 'Ms. Keller isn’t offering you anything – she’s asking if you’re new. Say yes and introduce yourself.'),
        say('floor', 'Ja, ich wohne im Parterre.', 'Yes, I live on the ground floor.', 'floor',
          'Ich wohne im Parterre', 'Ja im Parterre', 'Im Parterre', 'Ja ich bin neu und wohne im Parterre'),
      ],
    },
    name: laundryDay('Freut mich, Sam! Ich bin Frau Keller aus dem ersten Stock.', 'Nice to meet you, Sam! I’m Ms. Keller from the second floor.'),
    floor: laundryDay('Willkommen! Ich bin Frau Keller aus dem ersten Stock.', 'Welcome! I’m Ms. Keller from the second floor.'),
    schedule: goodbye('Das steht auf dem Plan an der Tür. Ich glaube, am Donnerstag.', 'It’s on the schedule on the door. I think it’s Thursday.'),
    key: goodbye('Den hat der Hauswart, Herr Brunner. Er wohnt im Parterre.', 'The building superintendent, Mr. Brunner, has it. He lives on the ground floor.'),
  },
}

function toast(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Proscht!`, meaning: `${meaning} Cheers!`,
    task: 'Raise your glass and say cheers.',
    hint: 'Reto said “Proscht!”, Swiss German for “Prost!” Say “Zum Wohl!” or “Prost!” – and look him in the eye.',
    options: [
      say('wohl', 'Zum Wohl!', 'Cheers!', 'wohl', 'Zum Wohl Reto', 'Auf dein Wohl', 'Zum Wohl zusammen'),
      retry('Guten Appetit!', 'Enjoy your meal!', 'That’s what you say before eating. With drinks, say “Zum Wohl!” or “Prost!”'),
      say('prost', 'Prost!', 'Cheers!', 'prost', 'Prost Reto', 'Proscht', 'Prost zusammen', 'Prosit'),
    ],
  }
}

function weekend(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Say you’re going hiking, or that you’re staying home.',
    hint: '“Ich gehe wandern” means “I’m going hiking.” “Ich bleibe zu Hause” means “I’m staying home.”',
    options: [
      say('hike', 'Ich gehe wandern.', 'I’m going hiking.', { phrase: 'Super! Dann schöns Wuchenänd!', meaning: 'Great! Have a nice weekend, then!' },
        'Wandern', 'Ich gehe in die Berge', 'Wir gehen wandern', 'Ich mache eine Wanderung', 'Am Samstag gehe ich wandern',
        'Am Sonntag gehe ich wandern', 'Ich gehe am Samstag wandern', 'Ich gehe am Sonntag wandern'),
      retry('Am Wochenende.', 'On the weekend.', 'Reto knows it’s the weekend – he wants to know what you’re doing. Hiking, or staying home?'),
      say('home', 'Ich bleibe zu Hause.', 'I’m staying home.', { phrase: 'Auch schön! Schöns Wuchenänd!', meaning: 'That’s nice too! Have a nice weekend!' },
        'Zu Hause', 'Zuhause', 'Ich bleibe zuhause', 'Ich bleibe daheim', 'Daheim', 'Ich bin zu Hause', 'Ich mache nichts', 'Nichts', 'Ich ruhe mich aus'),
    ],
  }
}

const apero: Scenario = {
  id: 'apero', icon: 'friends', title: 'Apéro with colleagues', goal: 'Have a drink and talk about the weekend', length: 3,
  turns: {
    start: {
      phrase: 'Hoi! Schön, dass du da bist. Was möchtest du trinken?', meaning: 'Hi! Great that you’re here. What would you like to drink?',
      task: 'Ask for a glass of white wine or a mineral water.',
      hint: '“Weisswein” is white wine. In Switzerland, “ein Mineral” is a mineral water.',
      options: [
        say('wine', 'Ein Glas Weisswein, bitte.', 'A glass of white wine, please.', 'wine',
          'Ein Glas Weisswein', 'Weisswein', 'Einen Weisswein', 'Ein Weisswein', 'Ich nehme einen Weisswein', 'Ich hätte gern einen Weisswein',
          'Ich hätte gern ein Glas Weisswein', 'Gern einen Weisswein'),
        retry('Ein Gipfeli, bitte.', 'A croissant, please.', 'Reto is asking about drinks: white wine or mineral water?'),
        say('water', 'Ein Mineral, bitte.', 'A mineral water, please.', 'water',
          'Ein Mineral', 'Mineral', 'Ein Mineralwasser', 'Mineralwasser', 'Ein Wasser', 'Wasser', 'Ich nehme ein Mineral', 'Ich hätte gern ein Mineral',
          'Gern ein Mineral'),
      ],
    },
    wine: toast('Gern! Hier, dein Weisswein.', 'Sure! Here’s your white wine.'),
    water: toast('Gern! Hier, dein Mineral.', 'Sure! Here’s your mineral water.'),
    wohl: weekend('Zum Wohl! Sag mal, was machst du am Wochenende?', 'Cheers! Tell me, what are you doing on the weekend?'),
    prost: weekend('Prost! Und, was machst du am Wochenende?', 'Cheers! So, what are you doing on the weekend?'),
  },
}

export const talks: Scenario[] = [bakery, checkout, ticket, directions, laundry, apero]
