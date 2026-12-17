import { retry, say } from '../author'
import type { Scenario, Turn, Unit } from '../types'
import { arrival } from './arrival'
import { health } from './health'
import { home } from './home'
import { welcome } from './welcome'

// Units 1–4: first steps after arriving in Switzerland.
export const units: Unit[] = [welcome, arrival, home, health]

function purpose(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Have you come to work or to study?`,
    meaning: `${meaning} Then the clerk asks why you’ve come to Switzerland.`,
    task: 'Say whether you’re here for a job or for your studies, and hand over the right document.',
    hint: 'Workers show their employment contract; students show a confirmation from their university or school.',
    options: [
      say('work', 'I’m here to work. Here’s my employment contract.', 'You say you’re here for a job and hand over your contract.',
        {
          phrase: 'Thank you, that’s all for today. We’ll be in touch about your permit. Welcome to the commune!',
          meaning: 'You’re registered, and your permit application is on its way.',
        },
        'I’m here to work', 'I came to work', 'To work', 'Work', 'For work', 'For a job', 'I have a job here', 'I’m here for work',
        'I’m here for a job', 'Here’s my employment contract', 'Here is my employment contract', 'Here’s my work contract',
        'I’m here to work, here is my contract'),
      retry('I start work tomorrow, so I’ll bring the contract next month.', 'You want to start work before the paperwork is done.',
        'You can’t start work before you’ve registered and applied for your permit, so bring your contract now.'),
      say('study', 'I’m here to study. Here’s my confirmation from the university.', 'You say you’re a student and show your proof.',
        {
          phrase: 'Perfect, thank you. We’ll be in touch about your permit. Welcome to the commune, and good luck with your studies!',
          meaning: 'You’re registered as a student, and your permit application is on its way.',
        },
        'I’m here to study', 'I came to study', 'To study', 'Study', 'For my studies', 'I’m a student', 'I’m studying here',
        'I’m here for my studies', 'Here’s my confirmation from the university', 'Here is my university confirmation',
        'Here’s my confirmation of enrolment'),
    ],
  }
}

const office: Scenario = {
  id: 'office', icon: 'home', title: 'At the residents’ office', goal: 'Register your arrival', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! How can I help you?',
      meaning: 'The clerk at the residents’ office greets you with the polite Swiss German hello and asks what you need.',
      task: 'Say you’ve just moved here and want to register, on your own or with your family.',
      hint: 'Newcomers register their arrival with the residents’ office of their commune, generally within 14 days.',
      options: [
        say('alone', 'I’ve just moved here and I’d like to register.', 'You say you’re new in the commune and want to register.', 'documents',
          'I’d like to register', 'I would like to register', 'I want to register', 'I’ve just moved here', 'I just moved here', 'I’m new here',
          'I’m new here and I’d like to register', 'I’d like to register my arrival', 'I want to register my arrival',
          'I just moved here and I want to register', 'Grüezi, I’d like to register', 'Register', 'Registration'),
        retry('I’d like to apply for a Swiss passport.', 'You ask for a Swiss passport.',
          'Swiss passports are only for Swiss citizens. As a newcomer, you start by registering your arrival.'),
        say('family', 'We’ve just moved here and we’d like to register as a family.', 'You want to register your whole family.', 'familyDocs',
          'We’d like to register as a family', 'We would like to register as a family', 'We’d like to register', 'We want to register',
          'We’ve just moved here', 'We just moved here', 'We’re new here', 'I’d like to register my family', 'I want to register my family',
          'My family and I would like to register', 'I’d like to register with my family', 'Grüezi, we’d like to register'),
      ],
    },
    documents: {
      phrase: 'Welcome! May I see your passport or ID card, and your rental contract?',
      meaning: 'The clerk asks for an identity document and your lease.',
      task: 'Hand over your passport, or your EU ID card, together with your rental contract.',
      hint: 'Bring a passport or an ID card. A driving licence doesn’t count as an identity document here.',
      options: [
        say('passport', 'Here’s my passport and my rental contract.', 'You hand over your passport and your lease.', 'purposePassport',
          'Here is my passport and my rental contract', 'Here’s my passport and rental contract', 'Here’s my passport and my lease',
          'Here’s my passport and the lease', 'My passport and my rental contract', 'Passport and rental contract', 'Here’s my passport',
          'Here you are', 'Here you go', 'Sure, here you are', 'Of course, here you are'),
        say('idCard', 'Here’s my EU ID card and my rental contract.', 'You hand over your EU identity card and your lease.', 'purposeId',
          'Here is my EU ID card and my rental contract', 'Here’s my ID card and my rental contract', 'Here’s my ID card and my lease',
          'Here’s my identity card and my rental contract', 'Here’s my ID and my lease', 'My ID card and my rental contract',
          'ID card and rental contract', 'Here’s my ID card', 'Here’s my EU ID card'),
        retry('Here’s my driving licence and my rental contract.', 'You offer your driving licence instead of a passport.',
          'A driving licence isn’t accepted as an identity document for registering. Show your passport, or your ID card if you’re an EU/EFTA citizen.'),
      ],
    },
    familyDocs: {
      phrase: 'Welcome to all of you! I’ll need everyone’s passports, your rental contract, and your marriage and birth certificates.',
      meaning: 'For a family, the clerk needs everyone’s passports, the lease and your family documents.',
      task: 'Hand over the documents, and mention it if the certificates come with official translations.',
      hint: 'Certificates that aren’t in German, French, Italian or English usually need an official translation.',
      options: [
        say('papers', 'Here are our passports, the rental contract and the certificates.', 'You hand over all the documents.', 'purposeFamily',
          'Here are our passports, our rental contract and the certificates', 'Here are the passports, the lease and the certificates',
          'Here are our documents', 'Here are the documents', 'Here is everything', 'Here you are', 'Here you go', 'Here they are'),
        retry('My partner will come and register next month.', 'You suggest your partner registers later.',
          'Everyone has to register within the deadline. In some communes, like the city of Zurich, the whole family comes to the appointment.'),
        say('translations', 'Here’s everything. The certificates come with official translations.', 'You point out the official translations.',
          'purposeTranslated',
          'Here is everything, the certificates come with official translations', 'The certificates come with official translations',
          'The certificates have official translations', 'Here are the documents with official translations',
          'Here’s everything with official translations', 'Here are the certificates and their official translations'),
      ],
    },
    purposePassport: purpose('Thank you.', 'The clerk takes your passport and lease.'),
    purposeId: purpose('Thank you, an EU ID card is fine.', 'The clerk accepts your EU identity card.'),
    purposeFamily: purpose('Thank you, that’s all in order.', 'The clerk checks your family’s documents.'),
    purposeTranslated: purpose('Thank you, the translations make it easy.', 'The clerk checks the certificates and their translations.'),
  },
}

function appointment(phrase: string, meaning: string, [first, second]: [string, string]): Turn {
  return {
    phrase: `${phrase} We have ${first} or ${second}. Which suits you?`,
    meaning: `${meaning} The assistant offers two appointments.`,
    task: `Choose ${first} or ${second}.`,
    hint: 'Just name the day or the time that suits you.',
    options: [
      say('first', `${first}, please.`, `You take the appointment on ${first}.`,
        { phrase: `${first}, then. Please bring your health insurance card. See you!`, meaning: 'Your appointment is booked: bring your insurance card.' },
        ...appointmentVariants(first)),
      say('second', `${second} works for me.`, `You take the appointment on ${second}.`,
        { phrase: `${second}, then. Please bring your health insurance card. See you!`, meaning: 'Your appointment is booked: bring your insurance card.' },
        ...appointmentVariants(second)),
      retry('Could I come on Sunday morning instead?', 'You ask for a Sunday appointment.',
        'Most practices are closed at weekends. If you need a doctor urgently outside office hours, on-call doctors and cantonal helplines are there for you.'),
    ],
  }
}

/** Other ways to accept a slot like "Thursday at 2 pm": the day alone, the time with or without "pm" or ":00". */
function appointmentVariants(slot: string) {
  const [day, time] = slot.split(' at ')
  const times = new Set([time, time.replace(/ pm$/, ''), time.replace(/:00$/, ''), time.replace(/:00$/, ' am')])
  const variants = [slot, day, `On ${day}`, `The ${day} one`, `${day} works`, `${day} works for me`, `${day} is fine`, `I’ll take ${day}`,
    `${slot} works`, `${slot} is fine`, `I’ll take ${slot}`]
  for (const t of times) variants.push(`${day} at ${t}`, `At ${t}`, t)
  return [...new Set(variants)]
}

function today(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Can you come today at 11:30 or at 4 pm?`,
    meaning: `${meaning} With a fever, the practice offers an appointment today.`,
    task: 'Choose late morning or the afternoon.',
    hint: 'Say the time that suits you: 11:30 or 4 pm.',
    options: [
      say('morning', '11:30, please.', 'You take the 11:30 appointment.',
        { phrase: 'See you at 11:30, then. Please bring your health insurance card. Get well soon!', meaning: 'Your appointment is today at 11:30.' },
        'At 11:30', 'Half past eleven', 'At half past eleven', '11:30 works', '11:30 is fine', 'I’ll come at 11:30', 'This morning',
        'In the morning', 'The morning one'),
      retry('I might be ten minutes late, but that’s fine, right?', 'You plan to arrive a bit late.',
        'Punctuality matters here: be on time, and if you’ll be more than five minutes late, phone ahead.'),
      say('afternoon', 'At 4 pm, please.', 'You take the 4 pm appointment.',
        { phrase: 'See you at 4 pm, then. Please bring your health insurance card. Get well soon!', meaning: 'Your appointment is today at 4 pm.' },
        '4 pm', 'At 4', 'At four', 'Four', '16:00', 'At 16:00', '4 pm works', '4 pm is fine', 'I’ll come at 4', 'I’ll come at 4 pm',
        'This afternoon', 'In the afternoon', 'The afternoon one'),
    ],
  }
}

const doctor: Scenario = {
  id: 'doctor', icon: 'doctor', title: 'Calling the doctor', goal: 'Book an appointment at a practice', length: 3,
  turns: {
    start: {
      phrase: 'Good morning, Dr Keller’s practice. How can I help you?',
      meaning: 'The medical assistant answers the phone and asks what you need.',
      task: 'Ask for an appointment about your cough, or ask whether the doctor takes new patients.',
      hint: 'Say you’d like an appointment and why, or that you’ve just moved here and need a family doctor.',
      options: [
        say('cough', 'I’d like an appointment. I’ve had a bad cough for a week.', 'You ask to see the doctor about your cough.', 'symptoms',
          'I’d like an appointment', 'I would like an appointment', 'I’d like to make an appointment', 'I need an appointment',
          'Can I make an appointment', 'Could I have an appointment', 'I have a bad cough', 'I’ve had a bad cough for a week',
          'I’d like an appointment for my cough', 'An appointment'),
        say('newPatient', 'I’ve just moved here. Is the doctor taking new patients?', 'You ask whether the practice accepts new patients.',
          'newPatient',
          'Is the doctor taking new patients', 'Are you taking new patients', 'Do you take new patients', 'Do you accept new patients',
          'Are you accepting new patients', 'I’m looking for a family doctor', 'I need a family doctor', 'I’m new here and I need a family doctor',
          'I just moved here and I need a family doctor', 'Can I become a patient'),
        retry('My neighbour has collapsed and isn’t breathing!', 'You report a life-threatening emergency.',
          'That’s a life-threatening emergency: hang up and call 144 straight away. A practice is for problems that can wait for an appointment.'),
      ],
    },
    symptoms: {
      phrase: 'I’m sorry to hear that. Do you also have a fever or trouble breathing?',
      meaning: 'The assistant checks how urgent it is.',
      task: 'Say whether you have a fever, or that it’s only the cough.',
      hint: 'A fever makes it more urgent. If it’s only the cough, say it can wait a few days.',
      options: [
        say('fever', 'Yes, I’ve had a fever since yesterday.', 'You say you have a fever too.', 'today',
          'Yes, I have a fever', 'I have a fever', 'I’ve had a fever since yesterday', 'Yes, a fever', 'A fever', 'Fever', 'Yes, since yesterday'),
        retry('I’ll go to the hospital emergency department instead.', 'You think about going to hospital.',
          'Hospital emergency departments are for serious emergencies. For a cough, your doctor’s practice is the right first contact.'),
        say('noFever', 'No, just the cough. It can wait a few days.', 'You say it isn’t urgent.', 'laterCough',
          'No, just the cough', 'Just the cough', 'Only the cough', 'No', 'No fever', 'No, no fever', 'It can wait', 'It can wait a few days',
          'It’s not urgent', 'No, it’s not urgent'),
      ],
    },
    newPatient: {
      phrase: 'Yes, we can take you on. Are you in the standard insurance model or a family doctor model?',
      meaning: 'The practice accepts new patients and asks about your health insurance model.',
      task: 'Say which insurance model you have.',
      hint: 'In the standard model you choose any doctor. In a family doctor model, your chosen practice is always your first contact.',
      options: [
        say('standard', 'The standard model, with a free choice of doctor.', 'You have the standard model.', 'laterStandard',
          'The standard model', 'Standard model', 'Standard', 'I have the standard model', 'I’m in the standard model', 'Free choice of doctor',
          'The standard one'),
        say('gp', 'A family doctor model, and I’d like you to be my family doctor.', 'You’re in a family doctor model and choose this practice.',
          'laterGp',
          'A family doctor model', 'Family doctor model', 'The family doctor model', 'I have a family doctor model',
          'I’m in a family doctor model', 'Family doctor', 'A GP model', 'GP model', 'I’d like you to be my family doctor'),
        retry('Can I have my teeth checked there too?', 'You ask about a dental check-up.',
          'Teeth are a job for a dentist, not a doctor’s practice. And remember: basic insurance generally doesn’t cover dental care.'),
      ],
    },
    today: today('Then the doctor should see you today.', 'The assistant wants the doctor to see you soon.'),
    laterCough: appointment('Then let’s find a slot in the next few days.', 'It isn’t urgent.', ['Tuesday at 9:30', 'Thursday at 2 pm']),
    laterStandard: appointment('Welcome to the practice!', 'The practice welcomes you as a new patient.', ['Monday at 10:00', 'Wednesday at 3 pm']),
    laterGp: appointment('Welcome! Then we’ll be your first point of contact.', 'In a family doctor model, this practice is now your first contact.',
      ['Monday at 10:00', 'Wednesday at 3 pm']),
  },
}

function quiet(phrase: string, meaning: string): Turn {
  return {
    phrase: `${phrase} Oh, and one more thing: please keep the noise down after 10 pm. The walls are thin!`,
    meaning: `${meaning} Then she asks you to respect the night-time quiet hours.`,
    task: 'Agree to keep it quiet, and mention a party if you’re planning one.',
    hint: 'Night-time quiet usually starts at 10 pm; your house rules give the exact times. If you plan a party, tell the neighbours in advance.',
    options: [
      say('agree', 'Of course. I’ll keep it quiet after ten.', 'You promise to respect the quiet hours.',
        { phrase: 'Thank you! Welcome to the building. If you need anything, just ring my bell.', meaning: 'Your neighbour welcomes you warmly.' },
        'Of course', 'Sure', 'No problem', 'Of course, no problem', 'I’ll keep it quiet', 'I will keep it quiet after 10 pm',
        'I’ll keep it quiet after 10', 'Of course, I’ll keep it quiet', 'Of course I will', 'Understood'),
      retry('Sure! Is it OK if I vacuum on Sunday morning, then?', 'You ask about vacuuming on a Sunday.',
        'Sundays and public holidays are quiet days, so save noisy chores like vacuuming for another day.'),
      say('party', 'Of course. I’m planning a small housewarming on Saturday, so I’ll let everyone know.', 'You promise quiet and announce your party in advance.',
        { phrase: 'How kind of you to tell us! Have a lovely party, and welcome to the building.', meaning: 'She appreciates that you announced your party.' },
        'I’m planning a small housewarming on Saturday', 'I’m planning a party on Saturday', 'I’m having a party on Saturday',
        'I’m having a housewarming on Saturday', 'I’ll let everyone know about my party', 'Of course, and I’m having a party on Saturday',
        'I’m having a party on Saturday, I’ll tell everyone first'),
    ],
  }
}

const neighbour: Scenario = {
  id: 'neighbour', icon: 'friends', title: 'Meeting the neighbour', goal: 'Talk about laundry days and quiet hours', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! You must be the new neighbour on the second floor. I’m Mrs Meier.',
      meaning: 'Your neighbour greets you politely and introduces herself.',
      task: 'Greet her back and introduce yourself as Sam, or ask her about the laundry room.',
      hint: 'With a neighbour you don’t know yet, use Grüezi and her surname.',
      options: [
        say('greet', 'Grüezi, Mrs Meier! I’m Sam. Nice to meet you.', 'You greet her politely and introduce yourself.', 'laundry',
          'Grüezi, Mrs Meier', 'Grüezi Mrs Meier, I’m Sam', 'Grüezi, I’m Sam', 'Grüezi, I’m Sam, nice to meet you', 'Grüezi, nice to meet you',
          'Nice to meet you, Mrs Meier', 'Nice to meet you, I’m Sam', 'I’m Sam, nice to meet you', 'Hello Mrs Meier, I’m Sam',
          'Good morning Mrs Meier, I’m Sam', 'Yes, I’m Sam', 'Yes, I’m Sam. Nice to meet you'),
        retry('Hoi! I’m Sam. What’s up?', 'You greet her very casually.',
          'Hoi is for people you know well. With a new neighbour, say Grüezi and use her surname; she may offer du later.'),
        say('ask', 'Grüezi! Yes, I’m Sam. How does the laundry room work here?', 'You introduce yourself and ask about the laundry room.', 'schedule',
          'How does the laundry room work here', 'How does the laundry room work', 'Grüezi, how does the laundry room work',
          'I’m Sam, how does the laundry room work', 'Can you tell me how the laundry room works', 'When can I use the laundry room',
          'When can I do my laundry'),
      ],
    },
    laundry: {
      phrase: 'Nice to meet you too, Sam! Do you know how the laundry room works here?',
      meaning: 'She asks whether you know the laundry room rules.',
      task: 'Ask which day is yours, or ask to swap your day.',
      hint: 'Many buildings have a laundry schedule (Waschplan) with a day or time for each flat.',
      options: [
        say('day', 'Not yet. Which day is mine?', 'You ask which washing day is yours.', 'quietDay',
          'Not yet', 'No, not yet', 'Which day is mine', 'Which day is my day', 'What day is mine', 'When is my day', 'When can I wash',
          'When can I use it', 'No, which day is mine'),
        say('swap', 'I saw the schedule. Could I swap my Wednesday for a Saturday?', 'You ask to swap your washing day.', 'quietSwap',
          'Could I swap my Wednesday for a Saturday', 'Can I swap my day', 'Could I swap days', 'Can I swap with someone',
          'I’d like to swap my day', 'Can I change my day', 'Could I change my washing day'),
        retry('I’ll just wash whenever the machine is free.', 'You plan to wash at any time.',
          'Many buildings have fixed laundry times, set in the rental agreement or on a schedule in the laundry room. Check your slot before you wash.'),
      ],
    },
    schedule: {
      phrase: 'Each flat has its own washing day: it’s on the schedule in the laundry room. Yours is Wednesday.',
      meaning: 'She explains the laundry schedule and tells you your day.',
      task: 'Say Wednesday works for you, or ask to swap with someone.',
      hint: 'You can accept your day, or ask whether a neighbour might swap.',
      options: [
        say('ok', 'Wednesday works for me. Thanks!', 'You accept your washing day.', 'quietOk',
          'Wednesday works', 'Wednesday works for me', 'Wednesday is fine', 'Wednesday is perfect', 'That works for me', 'That’s fine',
          'Perfect', 'Great', 'OK', 'Okay'),
        retry('Can I leave my washing in the machine until the weekend?', 'You want to leave your laundry in the machine.',
          'The laundry room is shared by all tenants: empty the machine after your slot and leave the room clean for the next person.'),
        say('swap', 'I work on Wednesdays. Could I swap with someone?', 'You ask to swap your washing day.', 'quietSwap',
          'Could I swap with someone', 'Can I swap with someone', 'Can I swap my day', 'Could I swap days', 'I work on Wednesdays',
          'Can I change my day', 'Is it possible to swap'),
      ],
    },
    quietDay: quiet('Yours is Wednesday: it’s on the schedule next to the machines.', 'She tells you your washing day.'),
    quietSwap: quiet('Ask Mr Rossi on the third floor: he’s often happy to swap.', 'She suggests a neighbour who may swap days.'),
    quietOk: quiet('Perfect.', 'She’s glad the day suits you.'),
  },
}

export const talks: Scenario[] = [office, doctor, neighbour]
