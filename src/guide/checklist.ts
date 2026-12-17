import type { Source } from '../course/types'
import type { Emergency, Task } from './types'

// The arrival checklist and the emergency numbers. Each task keeps to what its source says;
// deadlines come from federal rules unless the text says they vary by canton or commune.

const src = {
  working: {
    label: 'ch.ch: Working as a foreign national',
    url: 'https://www.ch.ch/en/work/working-in-switzerland-as-a-foreign-national/',
  },
  withoutWork: {
    label: 'ch.ch: Living here without working',
    url: 'https://www.ch.ch/en/foreign-nationals-in-switzerland/entry-and-stay-in-switzerland/living-in-switzerland-without-gainful-employment/',
  },
  visas: {
    label: 'ch.ch: Visas for foreign nationals',
    url: 'https://www.ch.ch/en/foreign-nationals-in-switzerland/entry-and-stay-in-switzerland/visas-for-foreign-nationals/',
  },
  // The customs form for household goods sets out the rules and documents, in German and English.
  customs: {
    label: 'FOCBS: Form 18.44 (PDF)',
    url: 'https://www.bazg.admin.ch/dam/en/sd-web/lokVGdOnQG-l/18_44_uebersiedlungsgut_d.pdf',
  },
  // The FSVO's page on dogs exists only in German, French and Italian.
  dogs: { label: 'FSVO: Dogs (in German)', url: 'https://www.blv.admin.ch/de/hunde' },
  freeMovement: { label: 'SEM: FAQ on free movement', url: 'https://www.sem.admin.ch/en/faq-free-movement-of-persons' },
  insurance: {
    label: 'FOPH: Requirement to be insured',
    url: 'https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland',
  },
  // The countries whose licences need no control drive (FEDRO's list under VZV Art. 150 para. 5); ch.ch doesn't
  // name them. FEDRO's blog post with the list stopped answering over HTTPS in December 2026; Zurich's road
  // traffic office gives the same federal rules and list, in German only.
  licence: {
    label: 'Zurich: Foreign licences (in German)',
    url: 'https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis.html',
  },
  // The one-year deadline for Swiss plates is federal (VZV Art. 115 para. 1 let. b).
  car: { label: 'FOCBS: Relocating with a vehicle', url: 'https://www.bazg.admin.ch/en/customs-clearance-vehicles-relocation' },
  accident: { label: 'ch.ch: Accident insurance', url: 'https://www.ch.ch/en/insurance/accident-insurance/' },
  subsidies: { label: 'FOPH: Premium subsidies', url: 'https://www.bag.admin.ch/en/health-insurance-premium-subsidies' },
  oasi: { label: 'ch.ch: OASI contributions', url: 'https://www.ch.ch/en/taxes-and-finances/old-age-pension/oasi-contributions/' },
  accounts: { label: 'Canton of Bern: Accounts and payments', url: 'https://www.hallo-bern.ch/en/money-and-taxes/accounts--transactions' },
  arriving: {
    label: 'Canton of Zurich: Your arrival',
    url: 'https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html',
  },
  school: {
    label: 'ch.ch: School and kindergarten',
    url: 'https://www.ch.ch/en/school-and-education/compulsory-education/school-and-kindergarten/',
  },
  allowance: { label: 'ch.ch: Family allowance', url: 'https://www.ch.ch/en/work/family-and-work/family-allowance/' },
  liability: { label: 'ch.ch: Personal liability insurance', url: 'https://www.ch.ch/en/insurance/personal-liability-insurance/' },
  medical: { label: 'Canton of Bern: Medical care', url: 'https://www.hallo-bern.ch/en/health/medical-care' },
  noise: { label: 'ch.ch: Quiet times and noise', url: 'https://www.ch.ch/en/housing/rent/noise--damage-and-rent/' },
  waste: { label: 'Canton of Bern: Waste disposal', url: 'https://www.hallo-bern.ch/en/housing/waste-disposal' },
  halfFare: { label: 'SBB: Half Fare Travelcard', url: 'https://www.sbb.ch/en/offers/half-fare-travelcard' },
  integration: { label: 'SEM: I am an immigrant', url: 'https://www.sem.admin.ch/en/i-am-an-immigrant' },
  fee: { label: 'OFCOM: Radio and TV fee FAQ', url: 'https://www.bakom.admin.ch/en/frequently-asked-questions-faq' },
  // Tax at source is federal law (DBG Art. 83–89a), so these rules apply in every canton. The anchor opens the section
  // on tax returns for people taxed at source. Once such a return is due, it stays due every year until tax at source
  // ends (DBG Art. 89 para. 5 and Art. 89a para. 5; QStV Art. 9 para. 4).
  atSource: {
    label: 'FTA: Taxation at source (in German)',
    url: 'https://www.estv2.admin.ch/stp/ds/e-besteuerung-an-der-quelle-de.pdf#page=11',
  },
  moving: {
    label: 'ch.ch: Notifying a move',
    url: 'https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/',
  },
  emergencies: { label: 'ch.ch: Emergencies and danger', url: 'https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/' },
  rega: { label: 'Rega: Emergency numbers', url: 'https://www.rega.ch/en/about-us/contact/emergency-numbers' },
  poison: { label: 'Tox Info Suisse: Emergency 145', url: 'https://www.toxinfo.ch/notruf-145_en' },
  // The helpline's own English pages: its English name and its English-language line.
  helpline: { label: '143.ch: Contact options', url: 'https://www.143.ch/en/a-conversation-often-helps/' },
} satisfies Record<string, Source>

export const tasks: Task[] = [
  // Before you move.
  {
    id: 'work-permit',
    title: 'Get your work permit approved',
    text: 'Without EU/EFTA citizenship, you need a work permit even for a short job, and the number of permits is limited. Your future employer applies for it at the cantonal authorities before you move, and once you arrive, you can only start work after registering with your commune. Spouses of Swiss citizens or of C permit holders don’t need a work permit.',
    due: 'before',
    when: { origin: 'other', work: 'employed' },
    office: 'migration',
    learn: 'arrival',
    source: src.working,
  },
  {
    id: 'self-employed-permit',
    title: 'Apply for a self-employment permit',
    text: 'Without EU/EFTA citizenship, you also need a permit to work as a self-employed person, and the number of permits is limited. Unlike employees, you apply for it yourself, at the cantonal immigration and labour market authorities. Once you arrive, you can only start working after registering with your commune.',
    due: 'before',
    when: { origin: 'other', work: 'self' },
    office: 'migration',
    learn: 'arrival',
    source: src.working,
  },
  {
    id: 'permit-without-work',
    title: 'Apply for your residence permit',
    text: 'To live here without working, for example as a student or retiree, apply to the cantonal migration authorities for a residence permit before you arrive. You need enough money to support yourself without social welfare, and adequate health and accident insurance. Students also show proof of admission to a recognised school or university and a study plan.',
    due: 'before',
    when: { origin: 'other', work: 'none' },
    office: 'migration',
    learn: 'arrival',
    source: src.withoutWork,
  },
  {
    id: 'visa',
    title: 'Apply for a visa if you need one',
    text: 'Depending on your nationality, you need a visa to enter Switzerland: for a stay of more than 90 days, a long-stay (type D) visa. Apply at a Swiss embassy or consulate, preferably at least two months but no more than six months before you travel. The State Secretariat for Migration (SEM) lists the rules for each nationality.',
    due: 'before',
    when: { origin: 'other' },
    source: src.visas,
  },
  {
    id: 'customs',
    title: 'Declare your belongings at customs',
    text: 'Your household goods enter Switzerland duty-free if you’ve used them for at least six months and keep using them here. Declare them on customs form 18.44, signed and in duplicate, with a list of your belongings, proof of your new home, such as your lease, and, unless you’re from the EU or EFTA, your Swiss residence permit; customs may ask for more, such as your employment contract. Customs clears household goods only on working days, during its hours for commercial goods; if a removal company brings them, give it these documents. You have up to two years from your move to bring everything in, but declare later shipments on a separate list at the first import.',
    due: 'before',
    source: src.customs,
  },

  // Deadlines after you arrive.
  {
    id: 'dog-registration',
    title: 'Register your dog',
    text: 'Your commune keeps the details of dog owners, so register your dog there when you register yourself. Within 10 days of bringing your dog to Switzerland, have a Swiss vet check its microchip and report it to AMICUS, the national dog database. Some cantons have special rules for certain types of dog, so check with your canton’s veterinary office before you move.',
    due: { days: 10 },
    when: { dog: true },
    source: src.dogs,
  },
  {
    id: 'register',
    title: 'Register with your commune',
    text: 'Register at your commune’s residents’ office, generally within 14 days of arriving, and before your first day of work. Bring a valid passport (EU/EFTA citizens can use their ID card) and, if you’ve come to work, your employment contract. Ask your commune what else it needs: the details and fees vary.',
    due: { days: 14 },
    learn: 'arrival',
    registration: true,
    source: src.working,
  },
  {
    id: 'eu-permit',
    title: 'Apply for your EU/EFTA permit',
    text: 'When you register with your commune, you also apply for your residence permit, showing your passport or ID card. Employees bring their contract: a job of more than three months but less than a year leads to an L permit, one of a year or more, or open-ended, to a B permit. The self-employed show proof of their business, and people who won’t work show that they have enough money and adequate health and accident insurance. Jobs of up to three months need no permit, only an online notification by your employer.',
    due: { days: 14 },
    when: { origin: 'eu' },
    office: 'migration',
    learn: 'arrival',
    source: src.freeMovement,
  },
  {
    id: 'health-insurance',
    title: 'Take out health insurance',
    text: 'Basic health insurance is compulsory, and each family member needs their own policy. Sign up with an approved insurer of your choice within three months of arriving: your cover then starts on the day you moved here, and premiums are due from then too. If you’re late, cover only starts when you sign up and you may pay a surcharge; if you don’t sign up at all, the canton chooses an insurer for you. A few groups, such as diplomats, follow special rules.',
    due: { months: 3 },
    learn: 'health',
    source: src.insurance,
  },
  {
    id: 'driving-licence',
    title: 'Exchange your driving licence',
    text: 'Once you live here, you can drive with your foreign licence for 12 months; then you must exchange it for a Swiss one at your canton’s road traffic office. As a rule, you first have to pass a control drive (Kontrollfahrt), which checks your driving skills. Licences from the EU, EFTA countries and Great Britain are exempt, and so are those from 14 other countries, including the USA, Canada, Australia and Japan. Different rules apply to professional drivers.',
    due: { months: 12 },
    when: { car: true },
    office: 'roads',
    learn: 'transport',
    source: src.licence,
  },
  {
    id: 'car-registration',
    title: 'Get Swiss plates for your car',
    text: 'If you bring your car from abroad, declare it at a staffed customs office the first time it crosses the border after your move, during the hours for commercial goods, with form 18.44 and the documents it lists; if you missed that, do it straight away. Customs gives you inspection report 13.20 A, which you need to register the car at your canton’s road traffic office. Apply there for Swiss plates within a year of your move at the latest, and ask the office what else it needs.',
    due: { months: 12 },
    when: { car: true },
    office: 'roads',
    source: src.car,
  },

  // As soon as you can.
  {
    id: 'accident-insurance',
    title: 'Check your accident insurance',
    text: 'Everyone in Switzerland must be insured against accidents. If you work for an employer at least eight hours a week, it insures you against accidents at work and in your free time; below eight hours, only accidents at work and on the way to work are covered. If you’re self-employed, you can take out accident insurance voluntarily. Otherwise, accidents are covered by your health insurance, so check that your policy includes accident cover.',
    due: 'soon',
    learn: 'health',
    source: src.accident,
  },
  {
    id: 'premium-reduction',
    title: 'Check for a premium reduction',
    text: 'Cantons reduce the health insurance premiums of people on modest incomes, and for lower- and middle-income families they must cut children’s premiums by at least 80%. Each canton decides who qualifies: some grant the reduction automatically, while in others you have to apply. The canton pays it straight to your insurer, which lowers your premium.',
    due: 'soon',
    office: 'premiums',
    learn: 'health',
    source: src.subsidies,
  },
  {
    id: 'ahv-without-work',
    title: 'Pay AHV contributions without a job',
    text: 'Everyone living in Switzerland pays AHV/AVS contributions from 1 January after their 20th birthday until retirement age, even without a job. If you don’t work, for example as a student or early retiree, you pay at least a minimum contribution each year, unless your spouse or registered partner works and pays at least twice that minimum. Contact your canton’s compensation office (Ausgleichskasse): each missing year reduces your pension later.',
    due: 'soon',
    when: { work: 'none' },
    learn: 'money',
    source: src.oasi,
  },
  {
    id: 'ahv-self-employed',
    title: 'Set up your AHV contributions',
    text: 'As a self-employed person, you calculate and pay your own AHV/AVS contributions, along with those for disability insurance and loss of earnings compensation. Contact your canton’s compensation office (Ausgleichskasse) to set this up.',
    due: 'soon',
    when: { work: 'self' },
    learn: 'money',
    source: src.oasi,
  },
  {
    id: 'bank-account',
    title: 'Open a bank account',
    text: 'Your salary is paid into a bank or post office account, and you’ll pay most bills from it. Opening an account is usually free, but fees, interest and services vary, so compare offers. Banks ask for your passport or another ID and your residence permit.',
    due: 'soon',
    learn: 'arrival',
    source: src.accounts,
  },
  {
    id: 'phone',
    title: 'Choose a mobile plan',
    text: 'Three major providers run their own mobile networks: Salt, Sunrise and Swisscom. Other operators offer plans too, and prices vary a lot, so compare services and costs before you sign a contract.',
    due: 'soon',
    learn: 'arrival',
    source: src.arriving,
  },
  {
    id: 'school',
    title: 'Enrol your children at school',
    text: 'Most children start kindergarten at four, and compulsory education usually lasts 11 years, kindergarten included. Compulsory education is the cantons’ responsibility, so check your canton’s pages to see how to enrol your child; the school year starts in August. Children who speak another language can take intensive language courses.',
    due: 'soon',
    when: { children: true },
    office: 'schools',
    learn: 'school',
    source: src.school,
  },
  {
    id: 'family-allowances',
    title: 'Claim family allowances',
    text: 'As an employee, you’re entitled to a monthly allowance for each child, usually until they turn 16, and up to 25 while they’re in education. It isn’t paid automatically: ask your employer, who sends your application to its family allowance fund and then pays the allowance with your salary. Only one parent receives it per child, and you can claim up to five years back.',
    due: 'soon',
    when: { children: true, work: 'employed' },
    learn: 'school',
    source: src.allowance,
  },
  {
    id: 'family-allowances-self',
    title: 'Claim family allowances',
    text: 'As a self-employed parent, you’re also entitled to a monthly allowance for each child, usually until they turn 16, and up to 25 while they’re in education. It isn’t paid automatically: apply to your own family allowance fund. Only one parent receives it per child, and you can claim up to five years back.',
    due: 'soon',
    when: { children: true, work: 'self' },
    learn: 'school',
    source: src.allowance,
  },
  {
    id: 'family-allowances-none',
    title: 'Check for family allowances',
    text: 'If you don’t work and your taxable income is low, you may also receive a monthly allowance for each child; the income limit can vary by canton. Apply to the cantonal family allowance fund, run by your canton’s OASI compensation office (AHV-Ausgleichskasse). If you’re registered as unemployed, you get a supplement to your unemployment benefit instead.',
    due: 'soon',
    when: { children: true, work: 'none' },
    learn: 'school',
    source: src.allowance,
  },
  {
    id: 'liability-insurance',
    title: 'Get liability and household insurance',
    text: 'Personal liability insurance pays for damage you cause to others, for example if you knock over a passer-by on your bike. It isn’t generally compulsory, but you may struggle to rent a flat without it, and most cantons require it for dog owners. It often comes in a package with household contents insurance, which covers your own belongings against fire, water damage and burglary.',
    due: 'soon',
    learn: 'home',
    source: src.liability,
  },
  {
    id: 'family-doctor',
    title: 'Find a family doctor',
    text: 'Many people have a family doctor (Hausarzt) who knows their health history, is their first contact for health problems and refers them to a specialist or hospital if needed; children often see a paediatrician. Find a practice before you need one. For minor problems a pharmacist can advise you, and only serious emergencies go straight to hospital.',
    due: 'soon',
    learn: 'health',
    source: src.medical,
  },
  {
    id: 'house-rules',
    title: 'Read your house rules',
    text: 'In most rented homes, the house rules (Hausordnung) say when you may make noise, for example by playing music. In many places, night-time quiet lasts from 10 pm to 6 am, and most also expect quiet over lunch, from noon to 1 pm, and on Sundays and public holidays. If a neighbour is too noisy, talk to them first, and if that doesn’t help, write to your landlord.',
    due: 'soon',
    learn: 'home',
    source: src.noise,
  },
  {
    id: 'waste',
    title: 'Learn your commune’s waste rules',
    text: 'Your commune organises waste collection and sets its own rules; you usually get its waste calendar (Abfallkalender) when you move in. In most communes, household rubbish goes in official bags or bags with a fee sticker, put out only on collection days. Paper, glass, batteries and other recyclables go to collection points, and PET bottles back to most shops.',
    due: 'soon',
    learn: 'home',
    source: src.waste,
  },
  {
    id: 'half-fare',
    title: 'Consider a half-fare travelcard',
    text: 'The Half Fare Travelcard (Halbtax) halves or reduces most fares on trains, boats and PostBuses for a year, in 1st and 2nd class, and can pay for itself after a few journeys. It sits on your SwissPass and renews automatically, so cancel it in time if you no longer need it.',
    due: 'soon',
    learn: 'transport',
    source: src.halfFare,
  },
  {
    id: 'integration',
    title: 'Find support for newcomers',
    text: 'Through their integration programmes, the cantons support newcomers who want to learn the local language, find work or training and take part in local life. For information or advice, contact a cantonal or communal integration office near you; your canton’s welcome pages are a good place to start.',
    due: 'soon',
    office: 'welcome',
    source: src.integration,
  },

  // From now on.
  {
    id: 'radio-tv-fee',
    title: 'Pay the radio and TV fee',
    text: 'Apart from a few exemptions, every household pays one radio and TV fee, whether or not it has a TV or radio. You don’t need to sign up: Serafe gets your address from the residents’ register and sends a bill once a year, which you can also pay in quarterly instalments. All adults in a household are jointly responsible for paying it.',
    due: 'ongoing',
    learn: 'arrival',
    source: src.fee,
  },
  {
    id: 'income-tax',
    title: 'Find out how you pay income tax',
    text: 'If you’re a foreign employee without a C permit, your employer usually deducts tax at source (Quellensteuer) from your salary, at rates that vary by canton. From a gross salary of CHF 120,000 a year (2026) you must also file a tax return; below that, you can ask for one by 31 March of the following year to claim extra deductions. Once you file one, you must do so every year for as long as you’re taxed at source. If you have a C permit or a Swiss or C permit spouse, or you’re self-employed, you’re taxed the ordinary way, with a tax return every year.',
    due: 'ongoing',
    office: 'tax',
    learn: 'money',
    source: src.atSource,
  },
  {
    id: 'moving',
    title: 'Report a later move',
    text: 'When you move within Switzerland, tell your old commune you’re leaving and register with the new one, generally within 14 days; in some cantons you can do both online with eMovingCH. If you move within the same commune, simply report your new address. If you have a dog, tell both communes.',
    due: 'ongoing',
    learn: 'arrival',
    source: src.moving,
  },
]

export const emergencies: Emergency[] = [
  {
    number: '112',
    label: 'European emergency number',
    text: 'In any emergency: it reaches the police emergency centre, even from a foreign SIM card or a prepaid phone with no credit.',
    source: src.emergencies,
  },
  { number: '117', label: 'Police', text: 'When you need the police urgently, for example after a crime or a traffic accident.', source: src.emergencies },
  {
    number: '118',
    label: 'Fire service',
    text: 'If there’s a fire: call first, then warn and rescue people without putting yourself in danger.',
    source: src.emergencies,
  },
  { number: '144', label: 'Ambulance', text: 'For a medical emergency, when someone is seriously ill or injured.', source: src.emergencies },
  {
    number: '145',
    label: 'Poison control (Tox Info Suisse)',
    text: 'Day and night, if someone may have swallowed, inhaled or touched something poisonous; if they’re unconscious or not breathing, call 144 instead.',
    source: src.poison,
  },
  {
    number: '1414',
    label: 'Rega air rescue',
    text: 'For an air rescue, for example after an accident in the mountains; in the canton of Valais, call 144.',
    source: src.rega,
  },
  {
    number: '143',
    label: 'Heart2Heart (Die Dargebotene Hand)',
    text: 'If you need someone to talk to: day and night in German, French or Italian, and in English on 0800 143 000 from 6 to 11 pm.',
    source: src.helpline,
  },
  {
    number: '147',
    label: 'Pro Juventute helpline',
    text: 'For children and young people who need advice or someone to talk to.',
    source: src.emergencies,
  },
]
