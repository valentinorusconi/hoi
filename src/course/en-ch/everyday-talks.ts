import { retry, say } from '../author'
import type { Pair, Scenario, Turn } from '../types'

// At the SBB counter: buy a half-fare travelcard (Halbtax) or a ticket to Bern.

function anythingElse(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Anything else?`, meaning,
    task: 'Say that’s all, or ask about buying tickets in the app.',
    hint: 'You can also buy tickets in the SBB Mobile app – always before the train leaves.',
    options: [
      say('done', 'No, that’s all, thank you.', 'You’re finished at the counter.',
        { phrase: 'You’re welcome. Have a good trip!', meaning: 'The agent wishes you a good journey.' },
        'That’s all', 'No', 'No that’s all', 'Nothing else', 'No nothing else', 'That’s everything', 'No that’s everything',
        'That’s it', 'No that’s it', 'All good', 'I’m fine'),
      say('app', 'Can I buy my next ticket in the app?', 'You ask about the SBB Mobile app.',
        {
          phrase: 'Yes, in SBB Mobile it only takes a few taps. Just buy it before the train leaves. Have a good trip!',
          meaning: 'A ticket bought in the app only counts if you buy it before departure.',
        },
        'Can I buy tickets in the app', 'Can I buy a ticket in the app', 'Can I buy my ticket in the app', 'Can I use the app next time',
        'Can I buy tickets on my phone', 'Can I buy tickets in SBB Mobile', 'Can I use the SBB Mobile app', 'Can I use the app',
        'Does the app sell tickets too'),
      retry('Next time I’ll bring my bike – bikes travel free, right?', 'You think bikes ride for free.',
        'Bikes need their own ticket, for example a Bike Day Pass, and you load them yourself. From 21 March to 31 October, InterCity trains also need a bike space reservation.'),
    ],
  }
}

const ticket: Scenario = {
  id: 'ticket', icon: 'station', title: 'At the SBB counter', goal: 'Buy a half-fare travelcard or a ticket', length: 3,
  turns: {
    start: {
      phrase: 'Good morning! How can I help you?', meaning: 'The agent at the SBB ticket counter greets you.',
      task: 'Ask for a half-fare travelcard, or for a ticket to Bern.',
      hint: 'The half-fare travelcard (Halbtax) halves most fares for a year; bring an ID, as it’s checked when you buy one. For a single trip, ask for a ticket.',
      options: [
        say('halfFare', 'I’d like a half-fare travelcard, please.', 'You ask for a Halbtax.', 'halfFare',
          'A half-fare travelcard', 'Half-fare travelcard', 'The half-fare travelcard', 'A Halbtax', 'Halbtax', 'I’d like a Halbtax',
          'I’d like to buy a half-fare travelcard', 'I want a half-fare travelcard', 'Can I get a half-fare travelcard',
          'I need a half-fare travelcard', 'A half-fare card', 'Half-fare card', 'I’d like a half-fare card', 'Can I get a Halbtax'),
        retry('I’ll buy my ticket from the conductor on the train.', 'You plan to pay on board.',
          'Swiss trains don’t sell tickets on board: you need a valid ticket before the train leaves, or you pay a surcharge on top of the fare.'),
        say('bern', 'A ticket to Bern, please.', 'You ask for a train ticket to Bern.', 'bern',
          'A ticket to Bern', 'Ticket to Bern', 'One ticket to Bern', 'To Bern', 'Bern', 'I’d like a ticket to Bern', 'I need a ticket to Bern',
          'A train ticket to Bern', 'Can I have a ticket to Bern', 'I want a ticket to Bern', 'I’d like to go to Bern', 'A Billett to Bern'),
      ],
    },
    halfFare: {
      phrase: 'Gladly. It halves most fares for a year and renews automatically unless you cancel it. Do you want it on a SwissPass card or in the app?',
      meaning: 'Your travelcard is stored on your SwissPass: a card, or SwissPass Mobile in the app.',
      task: 'Choose the card or the app.',
      hint: '“On a card” gets you a SwissPass card; “in the app” shows the travelcard in SBB Mobile.',
      options: [
        say('card', 'On a card, please.', 'You’d like a SwissPass card.', 'card',
          'On a card', 'A card', 'Card', 'The card', 'On the card', 'As a card', 'A SwissPass card', 'On a SwissPass card', 'SwissPass card',
          'A plastic card', 'The SwissPass card'),
        retry('Great, so I won’t need any more tickets.', 'You think the travelcard covers every trip.',
          'That’s the GA travelcard. With the half-fare travelcard you still buy a ticket for every trip – it’s just cheaper.'),
        say('app', 'In the app, please.', 'You’d like it on your phone.', 'app',
          'In the app', 'The app', 'App', 'On the app', 'On my phone', 'In SBB Mobile', 'In the SBB Mobile app', 'Digital', 'Digitally',
          'SwissPass Mobile', 'On my mobile', 'On my smartphone'),
      ],
    },
    bern: {
      phrase: 'Sure. One way or return?', meaning: 'A return ticket is for going there and back on the same day.',
      task: 'Say if you’re coming back today.',
      hint: 'A ticket is valid on the day you choose, until 5 am the next morning.',
      options: [
        say('single', 'One way, please.', 'You only travel there.', 'single',
          'One way', 'Single', 'A single', 'A single ticket', 'One-way ticket', 'A one-way ticket', 'Just one way', 'Only one way', 'One way only'),
        retry('A return, please. I’m coming back next week.', 'You want to come back a week later.',
          'A return ticket is only valid for one day, until 5 am the next morning. To come back next week, buy two one-way tickets.'),
        say('return', 'Return, please. I’m coming back tonight.', 'You travel there and back today.', 'return',
          'Return', 'A return', 'Return ticket', 'A return ticket', 'Round trip', 'A round trip', 'There and back', 'I’m coming back tonight',
          'Return I’m coming back tonight', 'I’m coming back today', 'Return I’m coming back today', 'A return I’m coming back tonight'),
      ],
    },
    card: anythingElse('Done! We’ll send your SwissPass card by post.', 'Your Halbtax is on your SwissPass, and the card comes by post.'),
    app: anythingElse('Done! Sign in to SBB Mobile with your SwissPass login, and your Halbtax is there to show when your ticket is checked.',
      'Your travelcard is on your phone, in SwissPass Mobile.'),
    single: anythingElse('Here’s your one-way ticket to Bern.', 'Your ticket is valid on the day you chose.'),
    return: anythingElse('Here’s your return ticket to Bern, valid today.', 'Travel back before 5 am tomorrow.'),
  },
}

// At a work Apéro: start formally, accept the “du”, then toast.

function duOffer(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Accept Ruth’s offer to use first names.',
    hint: 'When a colleague offers the “du”, accept and use their first name from now on.',
    options: [
      say('accept', 'Thank you, Ruth!', 'You accept and switch to first names.', 'toast',
        'Thanks Ruth', 'Gladly Ruth', 'With pleasure Ruth', 'Great Ruth', 'Sure Ruth', 'Of course Ruth', 'Okay Ruth', 'OK Ruth', 'Ruth',
        'Nice to meet you Ruth', 'Thank you Ruth please call me Alex', 'Thanks Ruth please call me Alex', 'Please call me Alex',
        'Call me Alex', 'Thanks Ruth I’m Alex', 'Thank you Ruth I’m Alex', 'Gladly'),
      retry('Thank you, Ms Meier!', 'You keep using her surname.',
        'Ruth has just offered first names. Use “Ruth” from now on – sticking to “Ms Meier” would sound distant.'),
      say('drink', 'Thanks, Ruth! What are we drinking?', 'You accept and ask about the wine.', 'wine',
        'What are we drinking', 'What are we drinking Ruth', 'Thank you Ruth what are we drinking', 'What’s in the glass',
        'What wine is this', 'What is this wine', 'Thanks Ruth what is this wine', 'What are we having', 'Thanks Ruth what are we having'),
    ],
  }
}

const cheers: Pair = { phrase: 'Prost! Come, I’ll introduce you to the others.', meaning: 'Ruth takes you round to meet the team.' }
const sante: Pair = { phrase: 'Santé! And do try the cheese – it’s from the region.', meaning: 'Ruth offers you something to eat.' }

function toast(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Toast with Ruth.',
    hint: 'Raise your glass and say “Prost!” or “Santé!”. Many people look each other in the eye as their glasses clink.',
    options: [
      say('prost', 'Prost, Ruth!', 'You clink glasses and look her in the eye.', cheers,
        'Prost', 'Proscht', 'Cheers', 'Cheers Ruth', 'Zum Wohl', 'Zum Wohl Ruth', 'Proscht Ruth'),
      retry('Let me just take a sip first.', 'You start drinking before the toast.',
        'Wait for the toast: raise your glass, clink with the people near you, ideally looking them in the eye, and say “Prost” or “Santé” – then take your first sip.'),
      say('sante', 'Santé! To a good start.', 'You toast in French and wish the team well.', sante,
        'Santé', 'Sante', 'Santé Ruth', 'To a good start', 'Here’s to a good start', 'To the team', 'Santé to the team', 'Salute', 'Viva'),
    ],
  }
}

const apero: Scenario = {
  id: 'apero', icon: 'friends', title: 'Apéro with colleagues', goal: 'Meet a colleague and toast', length: 3,
  turns: {
    start: {
      phrase: 'Hello! You must be new on the team. I’m Ruth Meier, from finance.',
      meaning: 'A colleague introduces herself with her full name.',
      task: 'Introduce yourself to Ruth Meier.',
      hint: 'Until someone offers first names, stay formal: “Ms Meier”, or “Frau Meier” in German.',
      options: [
        say('name', 'Nice to meet you, Ms Meier. I’m Alex.', 'You greet her politely and say your name.', 'du',
          'Nice to meet you Ms Meier', 'Pleased to meet you Ms Meier', 'Pleased to meet you Ms Meier I’m Alex', 'Good to meet you Ms Meier',
          'Nice to meet you Mrs Meier', 'Nice to meet you Frau Meier', 'I’m Alex nice to meet you Ms Meier', 'Ms Meier I’m Alex',
          'Ms Meier nice to meet you', 'Grüezi Frau Meier', 'Grüezi Ms Meier', 'Nice to meet you Ms Meier my name is Alex',
          'My name is Alex nice to meet you Ms Meier', 'Nice to meet you Ms Meier I’m Alex', 'Hello Ms Meier'),
        retry('Hi Ruth! Great to meet you.', 'You use her first name straight away.',
          'She introduced herself with her full name, so start with “Ms Meier” until she offers first names. Many Swiss workplaces start formally.'),
        say('question', 'Nice to meet you, Ms Meier. How long have you worked here?', 'You greet her politely and ask a question.', 'years',
          'How long have you worked here', 'How long have you worked here Ms Meier', 'How long have you been here', 'How long have you been here Ms Meier',
          'Nice to meet you how long have you worked here', 'Nice to meet you Ms Meier how long have you been here',
          'Have you worked here long', 'Have you been here long Ms Meier', 'How long have you been with the company'),
      ],
    },
    du: duOffer('Nice to meet you too, Alex. On this team we all say “du” – please call me Ruth!',
      'Ruth offers first names: the informal “du”.'),
    years: duOffer('Twelve years already! And please, we say “du” here – call me Ruth.',
      'Ruth answers and offers first names: the informal “du”.'),
    toast: toast('Welcome to the team! Prost!', 'Ruth raises her glass to clink with you.'),
    wine: toast('A Chasselas from Vaud. Welcome to the team – Prost!', 'Ruth names the white wine and raises her glass.'),
  },
}

// At the post office: pay a paper QR-bill, or collect a parcel with the collection note.

const paid = (phrase: string, meaning: string): Pair => ({ phrase, meaning })

function payment(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} That’s CHF 84.50. Cash or card?`, meaning,
    task: 'Choose how to pay.',
    hint: 'Many branches take cash and debit cards; “Locations” on post.ch shows what yours accepts.',
    options: [
      say('cash', 'In cash, please.', 'You pay with banknotes.',
        paid('Here’s your change and your receipt. Have a nice day!', 'Keep the receipt as proof that you paid.'),
        'Cash', 'In cash', 'With cash', 'I’ll pay cash', 'I’ll pay in cash', 'Cash is fine'),
      retry('You can keep the receipt, I don’t need it.', 'You don’t want the receipt.',
        'Keep the receipt: it confirms that you paid the bill, in case the sender asks.'),
      say('card', 'By card, please.', 'You pay with your debit card.',
        paid('Done! Here’s your receipt. Have a nice day!', 'Keep the receipt as proof that you paid.'),
        'Card', 'By card', 'With my card', 'With card', 'Debit card', 'With a debit card', 'I’ll pay by card', 'I’ll pay with my card',
        'PostFinance Card'),
    ],
  }
}

function identity(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} It’s a Signature parcel, so I need to see some ID.`, meaning,
    task: 'Show a photo ID.',
    hint: 'Valid ID: a passport, an ID card, a Swiss driving licence or your residence permit.',
    options: [
      say('permit', 'Here’s my residence permit.', 'You show your foreign national’s ID card.',
        paid('Thank you. Here’s your parcel – have a nice day!', 'A residence permit counts as photo ID.'),
        'My residence permit', 'Residence permit', 'Here is my residence permit', 'My permit', 'Here’s my permit', 'My B permit',
        'Here’s my B permit', 'My ID card', 'Here’s my ID card', 'Here’s my ID', 'My ID', 'ID card'),
      say('passport', 'Here’s my passport.', 'You show your passport.',
        paid('Thanks, that’s fine. Here’s your parcel!', 'A passport is valid photo ID.'),
        'My passport', 'Passport', 'Here is my passport', 'Sure here’s my passport', 'Of course here’s my passport'),
      retry('Here’s my health insurance card.', 'You show your health insurance card.',
        'That’s not an identity document. Show a photo ID: a passport, an ID card, a Swiss driving licence or your residence permit.'),
    ],
  }
}

const post: Scenario = {
  id: 'post', icon: 'shop', title: 'At the post office', goal: 'Pay a bill or collect a parcel', length: 3,
  turns: {
    start: {
      phrase: 'Good morning! What can I do for you?', meaning: 'The clerk at the post office counter greets you.',
      task: 'Pay your bill, or collect your parcel.',
      hint: 'You can pay paper QR-bills at the counter. For a parcel, bring the collection note or the QR code in the Post app.',
      options: [
        say('bill', 'I’d like to pay this bill, please.', 'You hand over a paper QR-bill.', 'bill',
          'I’d like to pay this bill', 'I want to pay this bill', 'I want to pay a bill', 'I’d like to pay a bill', 'Pay this bill',
          'To pay a bill', 'I need to pay a bill', 'I need to pay this bill', 'Can I pay this bill', 'Can I pay this bill here',
          'I’d like to pay this QR-bill', 'A bill to pay'),
        retry('Can I pay this bill? It’s on my phone.', 'You show a PDF bill on your phone.',
          'At the counter you need the bill on paper, with its payment part and receipt. A bill on your phone is easiest to pay in your banking app: just scan the QR code.'),
        say('parcel', 'I’m here to pick up a parcel.', 'You want to collect a parcel you missed.', 'parcel',
          'I’d like to pick up a parcel', 'I’d like to collect a parcel', 'I’m here to collect a parcel', 'Pick up a parcel',
          'Collect a parcel', 'I have a parcel to pick up', 'I have a parcel to collect', 'I want to pick up a parcel', 'A parcel',
          'I’m picking up a parcel', 'I’d like to pick up my parcel', 'I’m here for a parcel'),
      ],
    },
    bill: {
      phrase: 'Of course. Please tear off the payment part with the receipt along the perforation.',
      meaning: 'At the counter, only the payment part with the QR code and the receipt are needed.',
      task: 'Hand over the right part, or ask where to tear.',
      hint: 'The payment part and the receipt are at the bottom of the QR-bill. Without a perforation, cut along the lines.',
      options: [
        say('here', 'Here’s the payment part with the receipt.', 'You hand over the two parts.', 'payHere',
          'Here you go', 'Here it is', 'Here', 'Here’s the payment part', 'Here are both parts', 'Here is the payment part and the receipt',
          'Payment part and receipt', 'Here’s the payment part and the receipt', 'Sure here you go'),
        say('where', 'Sorry, where exactly do I tear it?', 'You ask for help.', 'payHelp',
          'Where do I tear it', 'Where do I tear', 'Where exactly', 'Which part', 'Which part do you need', 'Can you show me',
          'Could you show me where', 'Where is the perforation', 'Can you help me', 'Sorry where do I tear it'),
        retry('Here’s the whole letter, with all the pages.', 'You hand over the entire bill.',
          'Only the payment part with the QR code and the receipt are needed: tear them off along the perforation, or cut along the separator lines.'),
      ],
    },
    payHere: payment('Thank you.', 'The clerk scans the QR code and asks how you want to pay.'),
    payHelp: payment('Right here, along the perforated line at the bottom. Thank you!',
      'The clerk shows you where to tear, then asks how you want to pay.'),
    parcel: {
      phrase: 'Sure. Do you have the collection note?', meaning: 'The clerk asks for the slip that was left in your letterbox.',
      task: 'Show the collection note or the QR code in the Post app.',
      hint: 'You can collect a parcel with the paper collection note or with the QR code in the Post app.',
      options: [
        say('note', 'Yes, here it is.', 'You hand over the collection note.', 'noteId',
          'Here it is', 'Yes', 'Here you go', 'Yes here you go', 'Here', 'Yes here', 'Here is the note', 'Here’s the note',
          'Here’s the collection note', 'Yes I have it', 'Yes here’s the note'),
        say('qr', 'I have the QR code in the Post app.', 'You show the code on your phone.', 'appId',
          'In the app', 'I have it in the app', 'The QR code', 'Here’s the QR code', 'It’s in the Post app', 'I have the QR code',
          'On my phone', 'In the Post app', 'QR code', 'I have it on my phone', 'Here’s the code'),
        retry('No – it’s my neighbour’s parcel, she asked me to get it.', 'You want to collect someone else’s parcel.',
          'For someone else’s parcel you need their authorisation and your own photo ID, unless you live in the same household.'),
      ],
    },
    noteId: identity('Thanks, here it is.', 'The clerk finds your parcel and asks for ID.'),
    appId: identity('Thanks, I’ve scanned it.', 'The clerk scans the code and asks for ID.'),
  },
}

export const talks: Scenario[] = [ticket, apero, post]
