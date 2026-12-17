import { complete, fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'

const requirement: Source = {
  label: 'FOPH: Requirement to be insured',
  url: 'https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland',
}
const keyPoints: Source = { label: 'FOPH: Health insurance in brief', url: 'https://www.bag.admin.ch/en/health-insurance-key-points-in-brief' }
const coPayment: Source = {
  label: 'FOPH: Co-payment',
  url: 'https://www.bag.admin.ch/en/health-insurance-co-payment-for-persons-resident-in-switzerland',
}
const deductibles: Source = { label: 'FOPH: Optional deductibles', url: 'https://www.bag.admin.ch/en/health-insurance-optional-deductibles' }
const premiums: Source = {
  label: 'FOPH: Premiums and costs FAQ',
  url: 'https://www.bag.admin.ch/en/premiums-and-costs-answers-to-frequently-asked-questions',
}
const models: Source = { label: 'FOPH: Insurance models', url: 'https://www.bag.admin.ch/en/health-insurance-restricted-choice-of-providers' }
const benefits: Source = { label: 'FOPH: Benefits and tariffs', url: 'https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs' }
const accident: Source = { label: 'ch.ch: Accident insurance', url: 'https://www.ch.ch/en/insurance/accident-insurance/' }
const emergencies: Source = { label: 'ch.ch: Emergencies and danger', url: 'https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/' }
const rega: Source = { label: 'Rega: Emergency numbers', url: 'https://www.rega.ch/en/about-us/contact/emergency-numbers' }
const alarm: Source = {
  label: 'Rega: How to raise the alarm',
  url: 'https://www.rega.ch/en/news/news-from-the-world-of-rega/detail/how-to-raise-the-alarm-correctly',
}
const medical: Source = { label: 'Canton of Bern: Medical care', url: 'https://www.hallo-bern.ch/en/health/medical-care' }
const emergencyNumbers: Source = {
  label: 'Canton of Bern: Emergency numbers',
  url: 'https://www.hallo-bern.ch/en/emergencies-and-counselling-services/emergency-numbers',
}
const insurance: Source = { label: 'Canton of Bern: Health insurance', url: 'https://www.hallo-bern.ch/en/health/health-and-accident-insurance' }

const w = {
  grundversicherung: pair('Grundversicherung', 'Compulsory basic health insurance, with the same benefits at every insurer'),
  krankenkasse: pair('Krankenkasse', 'Health insurer'),
  praemie: pair('Prämie', 'The premium you pay for your insurance, usually every month'),
  verbilligung: pair('Prämienverbilligung', 'Premium reduction from your canton, for people on low incomes'),
  franchise: pair('Franchise', 'Deductible: the costs you pay yourself each year before your insurer pays'),
  selbstbehalt: pair('Selbstbehalt', 'Your 10% share of the costs above the deductible, capped each year'),
  zusatz: pair('Zusatzversicherung', 'Optional supplementary insurance, for example for dental care; insurers may turn you down'),
  hausarzt: pair('Hausarzt', 'Family doctor, usually your first contact for health problems'),
  modell: pair('Hausarztmodell', 'Family doctor model: you always go to your chosen GP practice first, usually for a lower premium'),
  hmo: pair('HMO', 'A medical centre that is your first point of contact in an HMO insurance model'),
  apotheke: pair('Apotheke', 'Pharmacy, a good first stop for minor health problems'),
  notfallapotheke: pair('Notfallapotheke', 'Emergency pharmacy on duty outside normal opening hours'),
  unfallversicherung: pair('Unfallversicherung', 'Accident insurance; employers must insure their employees'),
  rega: pair('Rega', 'Swiss Air-Rescue, emergency number 1414 within Switzerland'),
}

export const health: Unit = {
  id: 'health',
  title: 'Health and emergencies',
  tips: [
    {
      title: 'Insure within three months',
      text: 'Basic health insurance is compulsory for almost everyone living in Switzerland, and each family member needs their own policy. Sign up within three months of arriving: your cover then starts on the day you took up residence. If you’re late, cover only starts when you sign up, and you may pay a surcharge. Some groups, such as diplomats and staff of international organisations, follow special rules.',
      source: requirement,
    },
    {
      title: 'Same cover, different prices',
      text: 'Basic insurance (Grundversicherung) offers the same benefits whichever insurer you choose, and insurers must accept everyone. Your premium (Prämie) doesn’t depend on income: it varies by insurer, place of residence and type of insurance. People on low incomes often get a premium reduction from their canton.',
      source: keyPoints,
    },
    {
      title: 'What you pay yourself',
      text: 'Besides the premium, you pay a yearly deductible (Franchise): CHF 300 for adults unless you choose a higher one, while children under 18 have none. Above it, you pay 10% of the costs (Selbstbehalt), up to CHF 700 a year for adults and CHF 350 for children. These are the 2026 amounts.',
      source: coPayment,
    },
    {
      title: 'Emergency numbers',
      text: 'Call 144 for an ambulance, 117 for the police, 118 for the fire service and 145 for poisoning. 112, the European emergency number, works too, even from a foreign SIM card or a prepaid phone without credit.',
      source: emergencies,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('health-insurance', 'Health insurance basics', 'star', [
      quiz('You moved to Switzerland on 1 March. When must you have basic health insurance?', 'Within three months of arriving', ['Within 14 days of arriving', 'Within a year of arriving'],
        'Anyone who settles in Switzerland must take out health insurance within three months of taking up residence. The same deadline applies to babies born here.',
        requirement),
      fact('If you sign up within the three months, your cover is backdated to your arrival.', true,
        'Insurance taken out in time starts on the day you took up residence, and costs since then are reimbursed. Premiums are due from that date too.',
        requirement),
      quiz('What happens if you sign up after the three-month deadline?', 'Cover only starts when you sign up, and you may pay a surcharge', ['Nothing: there’s no penalty', 'You can’t get basic insurance for a year'],
        'If you’re late, you’re not covered before you sign up, and you pay a premium surcharge unless the delay is justified. So sign up early.',
        requirement),
      fact('A health insurer can refuse you basic insurance because of your health.', false,
        'For basic insurance, insurers must accept everyone, whatever their age or health, without exclusions or a waiting period. Supplementary insurance is different: there, insurers may ask about your health or say no.',
        requirement),
      complete('Every family member, adult or child, must be insured individually.', 'individually', ['by the employer', 'once per household'],
        'Each person, children included, needs their own basic insurance. Babies must be insured within three months of birth.',
        requirement),
      quiz('What happens if you never sign up?', 'The canton assigns you an insurer', ['Nothing: insurance is optional', 'Your employer picks one for you'],
        'The authority designated by your canton automatically registers anyone who doesn’t sign up in time, and chooses the insurer for them. Better to compare and choose your own in time.',
        requirement),
    ]),
    lesson('health-costs', 'What you pay', 'star', [
      quiz('What is the standard yearly deductible (Franchise) for adults?', 'CHF 300', ['CHF 100', 'CHF 1,000'],
        'The standard deductible is CHF 300 a year for adults and CHF 0 for children (2026). If you choose a higher deductible, your premium goes down.',
        deductibles),
      complete('After the deductible, you pay 10% of further costs, up to CHF 700 a year.', '10%', ['50%', '1%'],
        'This share of the costs (Selbstbehalt) is capped at CHF 700 a year for adults and CHF 350 for children (2026). For certain medicines, the share is 40%.',
        coPayment),
      quiz('Anna’s deductible is CHF 300. Her only medical bill this year is CHF 1,300. How much does she pay herself?', 'CHF 400', ['CHF 300', 'CHF 1,300'],
        'She pays the first CHF 300 (the deductible) plus 10% of the remaining CHF 1,000 (CHF 100), so CHF 400. Her insurer pays the other CHF 900.',
        coPayment),
      fact('Choosing a higher deductible lowers your premium.', true,
        'Adults can choose a deductible between CHF 300 and CHF 2,500 (2026). A higher one means lower premiums, but make sure you could pay it if you fall ill.',
        premiums),
      fact('Health insurance premiums depend on your income.', false,
        'Premiums don’t depend on income: they vary by insurer, place of residence and type of insurance. People on low incomes can often get a premium reduction (Prämienverbilligung) from their canton.',
        keyPoints),
      quiz('Where can you compare basic insurance premiums officially?', 'Priminfo, the federal premium calculator', ['Your commune’s notice board', 'Each insurer’s newsletter'],
        'Priminfo (priminfo.ch) is the federal government’s only official premium calculator. It’s anonymous, independent and free of ads.',
        premiums),
      quiz('You want to switch insurer from 1 January. By when must your current insurer receive your notice?', '30 November', ['31 December', '1 October'],
        'Insurers announce next year’s premiums by 31 October, and your notice must reach them by 30 November. Send it by registered mail by mid-November to be safe.',
        premiums),
    ]),
    lesson('health-models', 'Models and accident cover', 'star', [
      quiz('In a family doctor model, who do you contact first with a health problem?', 'Your chosen family doctor’s practice', ['Any specialist you like', 'The hospital emergency department'],
        'In these models, your first point of contact is always a set practice, such as your GP or a medical centre, which refers you on if needed. In return, premiums can be lower.',
        models),
      terms([
        pair('PRAXIS', 'First contact: a set practice, such as your GP'),
        pair('TEL_DIG', 'First contact: by phone or app'),
        pair('PHARM', 'First contact: a partner pharmacy'),
        pair('FLEX', 'First contact: your pick from several options'),
      ], 'From the 2027 premiums, Priminfo, the federal premium calculator, sorts the models into these groups. Family doctor (Hausarztmodell) and HMO models both count as PRAXIS. Insurers give their models their own names and rules, so read them before you choose.', models),
      fact('All insurers offer the same alternative models with the same rules.', false,
        'Insurers offer different models. Before choosing one, read the terms and conditions and check that the model suits you.',
        models),
      quiz('You work 30 hours a week for one employer. Who covers a skiing accident at the weekend?', 'Your employer’s accident insurance', ['Only your health insurance', 'Nobody: leisure accidents aren’t covered'],
        'If you work at least eight hours a week for your employer, its accident insurance (Unfallversicherung) also covers accidents in your free time. You pay no deductible on accident-related costs.',
        accident),
      fact('If you work fewer than eight hours a week, your employer’s accident insurance doesn’t cover accidents in your free time.', true,
        'Below eight hours a week, only work accidents are covered, including the way to and from work. Leisure accidents are then covered by your health insurance, so check that your policy includes accident cover.',
        accident),
      quiz('Your employer fully insures you against accidents. What can you do with your health insurance?', 'Exclude accident cover to save on premiums', ['Cancel your basic insurance', 'Nothing: both must cover accidents'],
        'With full accident cover through your job, ch.ch recommends excluding accident cover from your health insurance. Your premium then goes down.',
        accident),
    ]),
    lesson('health-care', 'Doctor, pharmacy, dentist', 'book', [
      situation('story', [
        'Sam has had a cold and a sore throat for two days.',
        'It isn’t serious, but Sam would like some advice.',
        'Sam wonders whether to go to the hospital emergency department.',
      ], 'What’s the most sensible first step?', 'Ask a pharmacist for advice', ['Go straight to the hospital', 'Call 144 for an ambulance'],
      'For minor illnesses, a pharmacy (Apotheke) is a good first stop: pharmacists are well trained and give advice. Go straight to hospital only in a serious emergency.',
      medical),
      quiz('Who is usually your first contact for a health problem?', 'Your family doctor (Hausarzt)', ['The hospital', 'Your health insurer'],
        'Many people have a family doctor who knows their health history. If needed, the family doctor refers you to a specialist or to hospital.',
        medical),
      fact('Basic health insurance covers routine dental check-ups and fillings.', false,
        'In general, you pay for dental care yourself. Supplementary insurance can cover it.',
        medical),
      quiz('You need medicine at night, when pharmacies are closed. Where do you go?', 'An emergency pharmacy on duty', ['The supermarket', 'Your family doctor’s home'],
        'Regional emergency pharmacies (Notfallapotheke) sell medicines outside opening hours. Expect a night surcharge, usually paid on the spot.',
        emergencyNumbers),
      quiz('What can supplementary insurance (Zusatzversicherung) offer?', 'Extras basic insurance doesn’t cover, such as dental care', ['The same as basic insurance, but compulsory', 'A refund of your deductible'],
        'Supplementary insurance is optional. Unlike basic insurance, insurers can set conditions or turn you down.',
        insurance),
      complete('Outside office hours in the canton of Bern, a cantonal helpline tells you which doctor or hospital to contact.', 'helpline', ['fax service', 'post office'],
        'For problems that aren’t life-threatening, call your doctor first; outside office hours, on-call doctors and helplines take over. Find out which number your canton uses.',
        emergencyNumbers),
    ]),
    lesson('health-emergency', 'In an emergency', 'talk', [
      situation('dialogue', [
        'You find a man lying on the pavement. He doesn’t respond.',
        'You call 144.',
        'Dispatcher: Emergency services. Where exactly are you?',
      ], 'What’s the best reply?', 'Bahnhofstrasse 12 in Aarau, outside the bakery.', ['I’m not sure, can’t you trace my phone?', 'Please hurry, I’ll tell you the address later.'],
      'Rescuers first need to know where the emergency is, then what happened and how many people are hurt. Give the exact place first.',
      alarm),
      terms([
        pair('117', 'Police'),
        pair('118', 'Fire service'),
        pair('144', 'Ambulance'),
        pair('145', 'Poison control'),
      ], 'Save these numbers in your phone. 112, the European emergency number, also connects you to help.', emergencies),
      quiz('A hiker breaks a leg on a remote mountain path. Which number reaches Rega, the Swiss air rescue, directly?', '1414', ['145', '118'],
        'Within Switzerland, Rega’s emergency number is 1414; from abroad, call +41 333 333 333. In the canton of Valais, call 144: the cantonal rescue organisation handles rescues there.',
        rega),
      quiz('Your toddler has swallowed a dishwasher tablet. Who gives you advice by phone?', 'Poison control on 145', ['The police on 117', 'The fire service on 118'],
        '145 puts you through to doctors and trained staff who explain what to do in case of poisoning. If it’s life-threatening, call 144 straight away.',
        emergencyNumbers),
      fact('You can call 112 from a foreign SIM card or a prepaid phone with no credit.', true,
        '112 is the most important emergency number in Switzerland and Europe. It connects you to the police emergency control centre.',
        emergencies),
      quiz('A pan of oil catches fire and the flames spread. Which number do you call?', '118', ['144', '1414'],
        'Call 118 for the fire service. In a fire, remember: alert, rescue, extinguish, and don’t put yourself in danger.',
        emergencies),
    ]),
    lesson('health-review', 'Stay healthy', 'trophy', [
      complete('You must take out basic health insurance within three months of moving to Switzerland.', 'three months', ['14 days', 'one year'],
        'Sign up in time, and your cover is backdated to your arrival. You can compare premiums on Priminfo, the official premium calculator.',
        requirement),
      terms([
        pair('Grundversicherung', 'Compulsory basic insurance'),
        pair('Krankenkasse', 'Health insurer'),
        pair('Zusatzversicherung', 'Optional extra cover'),
        pair('Prämienverbilligung', 'Premium reduction'),
      ], 'You’ll meet these words on letters and forms. In the canton of Bern, for example, you apply for a premium reduction every year.', insurance),
      situation('story', [
        'Mia moved from Canada to Lausanne on 1 January.',
        'In mid-January she saw a doctor about a bad cough.',
        'On 20 February she took out basic health insurance.',
      ], 'Does her insurance help with the January bill?', 'Yes: she signed up within three months, so her cover starts on 1 January', ['No: her cover only starts on 20 February', 'Only if she pays a fine first'],
      'Insurance taken out within three months is backdated to your arrival, so costs since then are reimbursed. Premiums are owed from that date too.',
      requirement),
      quiz('Which costs does basic insurance generally not cover?', 'Routine dental treatment', ['Visits to your family doctor', 'Care during pregnancy and birth'],
        'Dental treatment is generally not covered, except in rare cases linked to a serious illness. Basic insurance does cover illness and maternity, and accidents if you have no other accident cover.',
        benefits),
      quiz('You’re hurt in an accident at work. Do you pay a deductible on the treatment?', 'No: accident insurance has no deductible', ['Yes, CHF 300', 'Yes, 10% of the costs'],
        'Accident insurance through your employer pays accident-related medical costs without a deductible or share of costs. If you’re insured against accidents through your health insurer instead, these do apply.',
        accident),
      fact('Rega, the Swiss air rescue, can be reached on 1414 within Switzerland.', true,
        'Save 1414 in your phone if you hike or ski. From abroad, Rega’s number is +41 333 333 333.',
        rega),
    ]),
  ],
}
