import { complete, fact, lesson, pair, quiz, situation, terms } from '../author'
import type { Source, Unit } from '../types'
import { gemeinde } from './welcome'

const moving: Source = {
  label: 'ch.ch: Notifying a move',
  url: 'https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/',
}
const checklist: Source = { label: 'ch.ch: Checklist for moving home', url: 'https://www.ch.ch/en/housing/moving/checklist-for-moving-home/' }
const working: Source = {
  label: 'ch.ch: Working as a foreign national',
  url: 'https://www.ch.ch/en/work/working-in-switzerland-as-a-foreign-national/',
}
const permits: Source = {
  label: 'ch.ch: Permits for living here',
  url: 'https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/',
}
const sem: Source = { label: 'SEM: FAQ on free movement', url: 'https://www.sem.admin.ch/en/faq-free-movement-of-persons' }
const zurichCanton: Source = {
  label: 'Canton of Zurich: Your arrival',
  url: 'https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html',
}
const zurichCity: Source = {
  label: 'City of Zurich: Arrival (in German)',
  url: 'https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/zuzug.html',
}
const zurichWelcome: Source = {
  label: 'Canton of Zurich: Welcome (PDF)',
  url: 'https://zh.ch/content/dam/zhweb/bilder-dokumente/organisation/direktion-der-justiz-und-des-innern/fachstelle-integration/publikationen/welcome_to_canton_zurich_a5_en_bf.pdf',
}
const oasi: Source = {
  label: 'ch.ch: Your OASI (AHV) number',
  url: 'https://www.ch.ch/en/retirement/old-age-pension/the-first-pillar/how-to-find-your-oasi-number/',
}
const fee: Source = { label: 'OFCOM: Radio and TV fee FAQ', url: 'https://www.bakom.admin.ch/en/frequently-asked-questions-faq' }
const serafe: Source = { label: 'Serafe', url: 'https://www.serafe.ch/en' }
const payments: Source = {
  label: 'OFCOM: Payment services (in German)',
  url: 'https://www.bakom.admin.ch/de/erfuellung-des-grundversorgungsauftrags',
}
const ombudsman: Source = {
  label: 'Swiss Banking Ombudsman',
  url: 'https://bankingombudsman.ch/en/opening-an-account-for-the-single-owner-company-of-a-person-with-protection-s-status/',
}
const prepaid: Source = { label: 'Swisscom: Prepaid', url: 'https://www.swisscom.ch/en/residential/mobile-subscription/prepaid.html' }

const w = {
  gemeinde,
  meldeamt: pair('Einwohnermeldeamt', 'The commune’s residents’ registration office, also called Einwohnerkontrolle or Personenmeldeamt'),
  anmeldung: pair('Anmeldung', 'Registering your arrival with your new commune'),
  abmeldung: pair('Abmeldung', 'Telling your old commune that you’re leaving'),
  emoving: pair('eMovingCH', 'Online service for reporting a move, available in some cantons'),
  bewilligung: pair('Aufenthaltsbewilligung', 'Residence permit'),
  migrationsamt: pair('Migrationsamt', 'The cantonal migration office, which decides on permits'),
  efta: pair('EU/EFTA', 'The EU countries plus Iceland, Liechtenstein and Norway, whose citizens enjoy free movement in Switzerland'),
  l: pair('L permit', 'Short-term residence permit, for example for a job of less than a year'),
  b: pair('B permit', 'Residence permit, for example for a job of a year or more'),
  c: pair('C permit', 'Settlement permit, usually after five or ten years in Switzerland'),
  g: pair('G permit', 'Cross-border commuter permit, for people who live abroad and work in Switzerland'),
  ahv: pair('AHV number', 'Your social insurance number (AVS in French and Italian): it starts with 756 and never changes'),
  krankenversicherung: pair('Krankenversicherung', 'Health insurance'),
  serafe: pair('Serafe', 'The agency that bills every household for the radio and TV fee'),
  postfinance: pair('PostFinance', 'Swiss Post’s financial institution, which must offer a payment account to people living in Switzerland'),
}

export const arrival: Unit = {
  id: 'arrival',
  title: 'Arriving and settling in',
  tips: [
    {
      title: 'Check your registration deadline',
      text: 'Register before your first day of work and usually within 14 days of arriving. Some cantons give you less time. Check “My canton” in the handbook for the deadline and where to register, usually your commune (Gemeinde). Bring a valid passport (EU/EFTA citizens can use their ID card) and, if you come to work, your employment contract. Ask the office what else it needs: the documents and fees vary.',
      source: working,
    },
    {
      title: 'Which permit?',
      text: 'EU/EFTA citizens with a job of more than three months but under a year get an L permit, and those with a contract of a year or more, or an open-ended one, get a B permit, valid for five years. Shorter jobs need no permit, just an online notification by the employer. Cross-border commuters who go home at least once a week get a G permit, and a C permit (settlement) can follow after five or ten years. For EU/EFTA citizens, the residence permit doubles as the work permit.',
      source: sem,
    },
    {
      title: 'Your AHV number',
      text: 'Everyone who lives or works in Switzerland gets an AHV number (AVS in French and Italian, OASI in English). It starts with 756, appears on your health insurance card and stays the same for life. Your employer can also tell you your number.',
      source: oasi,
    },
    {
      title: 'One household, one fee',
      text: 'Apart from a few exemptions, every household pays one radio and TV fee, whether or not it has a TV or radio. You don’t need to register: Serafe gets your address from the residents’ register and sends the bill. All adults in the household are jointly responsible for paying it.',
      source: fee,
    },
  ],
  words: Object.values(w),
  lessons: [
    lesson('arrival-register', 'Register with your commune', 'star', [
      quiz('You’ve just moved to a new commune. How long do you usually have to register there?', '14 days', ['3 months', '1 year'],
        'In general, you’re expected to register with your new commune within 14 days of the move. Check your commune’s website for its exact rules.',
        moving),
      fact('If you move here for a long-term job, you can start work first and register with the commune later.', false,
        'Register before your first working day: you can’t start work until you’ve registered and applied for your permit. Plan the appointment into your first days.',
        working),
      quiz('An EU citizen registers for a new job. What must they show?', 'A valid passport or ID card and written proof of the job', ['A Swiss bank statement and a reference letter', 'A driving licence and an electricity bill'],
        'EU/EFTA citizens show a valid ID or passport and written confirmation of employment, such as the contract, stating how long the job lasts and the working hours. The permit is then issued according to the length of the job.',
        sem),
      quiz('In the canton of Zurich, what if you have no health insurance yet when you register?', 'You show your policy within three months', ['You can’t register until you have one', 'The office signs you up on the spot'],
        'In the canton of Zurich you show proof of health insurance when you register, or a copy of your policy within three months. Other cantons may handle this differently.',
        zurichCanton),
      complete('In the city of Zurich, newcomers from abroad register in person and need an appointment.', 'appointment', ['interview', 'exam'],
        'Book early: if no slot is free within the 14 days, take the earliest one and ask the office for an extension. All family members come along to the appointment.',
        zurichCity),
      terms([
        pair('Anmeldung', 'Registering with your new commune'),
        pair('Abmeldung', 'Telling your old commune you’re leaving'),
        pair('Einwohnermeldeamt', 'The commune’s registration office'),
        pair('eMovingCH', 'Online moving notice in some cantons'),
      ], 'When you move, you deregister from your old commune and register with the new one. In some cantons you can do both online with eMovingCH.', moving),
    ]),
    lesson('arrival-permits', 'Your permit', 'star', [
      quiz('An EU citizen starts a permanent job here. Which permit do they get?', 'B permit', ['L permit', 'G permit'],
        'With a contract of 12 months or more, or an unlimited one, EU/EFTA citizens get a B permit, valid for five years. Shorter contracts lead to an L permit.',
        sem),
      terms([
        pair('L permit', 'Short-term, for jobs under a year'),
        pair('B permit', 'Residence, for jobs of a year or more'),
        pair('C permit', 'Settlement, after five or ten years'),
        pair('G permit', 'Cross-border commuter'),
      ], 'For EU/EFTA citizens, these permits double as work permits. C permit holders may stay indefinitely, but their status is confirmed every five years.', sem),
      fact('A G permit is for people who live abroad, work in Switzerland and go home at least once a week.', true,
        'Cross-border commuters live in an EU/EFTA country and work in Switzerland. They must return to their main home abroad at least once a week.',
        sem),
      quiz('A Swiss company hires a specialist from outside the EU/EFTA. Who applies for the work permit?', 'The future employer', ['The worker’s embassy', 'The worker, after arriving'],
        'For non-EU/EFTA nationals, the employer applies to the cantonal authorities, and the number of permits is limited. Depending on your nationality, you may also need a visa.',
        working),
      fact('Since 2021, UK nationals moving to Switzerland follow the rules for non-EU/EFTA nationals.', true,
        'Since 1 January 2021, UK nationals are treated like other third-country nationals, quotas included. Those who already lived here before 2021 keep their acquired rights.',
        working),
      complete('All foreign nationals who stay in Switzerland for more than three months need a permit.', 'three months', ['two weeks', 'one year'],
        'The permit you need depends on your nationality and the purpose and length of your stay. Your commune or the cantonal migration office (Migrationsamt) can tell you what applies.',
        permits),
    ]),
    lesson('arrival-numbers', 'AHV number and radio fee', 'star', [
      quiz('Where can you find your AHV number?', 'On your Swiss health insurance card', ['In your passport', 'On your rental contract'],
        'Your AHV number is printed on your health insurance card. Employees can also ask their employer for it.',
        oasi),
      complete('Every AHV number starts with 756.', '756', ['041', '100'],
        'After 756 come random digits, so the number reveals nothing about you. Besides social insurance, it’s also used for other administrative purposes.',
        oasi),
      fact('Your AHV number changes when you get married.', false,
        'Your AHV number is valid for life: it stays the same when you marry or divorce. Even if you move abroad, you keep it.',
        oasi),
      quiz('You’ve moved into your first flat. How do you sign up for the radio and TV fee?', 'You don’t: Serafe sends the bill automatically', ['You register with Serafe within 14 days', 'You only sign up if you own a TV'],
        'Every household automatically gets a bill from Serafe, based on the residents’ register. Just make sure your commune has your correct address.',
        fee),
      fact('A household without a TV or radio doesn’t have to pay the radio and TV fee.', false,
        'The fee is charged per household, whatever devices you own. The option to opt out without a device ended on 31 December 2023.',
        fee),
      quiz('Who pays the radio and TV fee in a shared flat?', 'All the adults in the household, jointly', ['Each adult pays a full fee', 'Only the person who signed the lease'],
        'There’s one fee per household, and all adults in it are jointly liable for it. Serafe lists them all on the bill.',
        serafe),
    ]),
    lesson('arrival-moving', 'Moving house', 'book', [
      situation('story', [
        'Priya lives in Winterthur and finds a new flat in Uster, in the same canton.',
        'A week before the move, she tells the Winterthur residents’ office that she’s leaving.',
        'She moves on 1 June and registers in Uster on 10 June.',
      ], 'Did Priya do everything right?', 'Yes: she deregistered and registered within 14 days', ['No: she had to keep her Winterthur address for a year', 'No: moves within a canton need no paperwork'],
      'When you move, deregister from your old commune and register with the new one, generally within 14 days. In some cantons you can do both online with eMovingCH.',
      moving),
      quiz('An EU citizen with a B permit moves to another canton. What happens to the permit?', 'It stays valid, and the new address is entered after registering', ['It expires, so they must apply again', 'They must leave Switzerland and re-enter'],
        'EU/EFTA permits are valid throughout Switzerland. Register with the new commune and show your permit so that the new address can be entered.',
        sem),
      quiz('You move to a new flat in the same commune. What do you do?', 'Tell the residents’ office your new address', ['Nothing: Swiss Post informs the commune', 'Leave the country and register again'],
        'For a move within the same commune, simply notify the residents’ registration office of your change of address. If you move to another commune, deregister from the old one and register with the new one.',
        moving),
      fact('If you move to another canton with your car, you must tell the road traffic office of the new canton.', true,
        'Vehicle owners who move to another canton notify the road traffic office there. Dog owners also update their dog’s registration with both communes.',
        checklist),
      quiz('Who else should you tell about your new address?', 'Your bank, employer, insurers and doctor', ['Nobody: the commune tells everyone', 'Only Serafe'],
        'Tell your bank, employer, insurers, doctor and others yourself. Swiss Post can also forward your mail for a while.',
        checklist),
      fact('You’re generally entitled to a day off work when you move within your canton.', true,
        'You’re generally entitled to a day off for a move within your canton, and you may get more time for a move to another canton. Arrange it with your employer early.',
        checklist),
    ]),
    lesson('arrival-phone', 'Phone, bank and office hours', 'talk', [
      situation('dialogue', [
        'You’re buying a prepaid SIM card in a phone shop.',
        'Shop assistant: Sure! For the legally required registration, I need an official ID.',
      ], 'What’s the best reply?', 'Here’s my passport.', ['Here’s my driving licence.', 'Can’t I just pay cash without ID?'],
      'Prepaid SIM cards must be registered with an official ID: a passport, an ID card or a Swiss L, B, C or G permit. A driving licence isn’t accepted.',
      prepaid),
      quiz('How many major mobile providers run their own network in Switzerland?', 'Three: Salt, Sunrise and Swisscom', ['One, run by the state', 'More than twenty'],
        'There are three major providers with their own networks, plus other operators, and prices vary a lot. Compare offers before you sign a contract.',
        zurichCanton),
      quiz('Which institution must, by law, offer a payment account to people living in Switzerland?', 'PostFinance', ['Every Swiss bank', 'The Swiss National Bank'],
        'PostFinance has a legal duty to offer a payment account to people living in Switzerland, with a few exceptions. This basic service covers payments within Switzerland, not transfers abroad.',
        payments),
      fact('Every Swiss bank must open an account for anyone who lives in Switzerland.', false,
        'Freedom of contract applies, so each bank decides whether to take you on as a client. If several banks say no, try PostFinance, which has a basic service duty.',
        ombudsman),
      quiz('It’s 12.15 on a Tuesday. Will a public office in the canton of Zurich be open?', 'Probably not: offices usually close from noon to 1.30 pm', ['Yes: offices never close at lunchtime', 'Only if you call the day before'],
        'Public offices are usually open Monday to Friday, 8 am to noon and 1.30 pm to 5 pm. Check the exact hours, and book an appointment if the office asks for one.',
        zurichCanton),
      fact('In the canton of Zurich, most shops are closed on Sundays.', true,
        'Most shops are open Monday to Saturday and closed on Sundays and public holidays. Plan your big shop for Saturday.',
        zurichCanton),
    ]),
    lesson('arrival-review', 'All set up', 'trophy', [
      complete('You generally have to register with your new commune within 14 days of moving.', '14 days', ['3 months', '48 hours'],
        'You can register in person or, in some cantons, online with eMovingCH. When you leave a commune, deregister there too.',
        moving),
      quiz('Your job contract runs for eight months. Which permit does an EU citizen get?', 'L permit', ['B permit', 'C permit'],
        'Contracts of less than 12 months lead to a short-term L permit. It’s valid until the contract ends.',
        sem),
      situation('story', [
        'Tom, an American engineer, has a job offer from a company in Basel.',
        'His employer applied for his work permit, and it was approved.',
        'Tom arrives on 1 March and is due to start work on 10 March.',
      ], 'What must Tom do before 10 March?', 'Register with his commune', ['Nothing: his employer has done it all', 'Apply for an EU/EFTA permit at the airport'],
      'Non-EU/EFTA nationals must register with their commune within 14 days of arrival, and they can’t start work before then. An approved permit doesn’t replace the registration.',
      working),
      fact('Your AHV number is on your health insurance card.', true,
        'Look on your health insurance card, or ask your employer. The number starts with 756 and stays the same for life.',
        oasi),
      terms([
        pair('Einwohnermeldeamt', 'Registration office'),
        pair('Aufenthaltsbewilligung', 'Residence permit'),
        pair('Migrationsamt', 'Migration office'),
        pair('Krankenversicherung', 'Health insurance'),
      ], 'You’ll meet these German words on forms and letters. Your registration office tells you which documents and fees apply to you.', zurichWelcome),
      quiz('Who sends the bill for the radio and TV fee?', 'Serafe', ['Your commune', 'Swiss Post'],
        'Serafe collects the household fee and gets your details from the residents’ registers. If your move or household changes, tell your commune, not Serafe.',
        fee),
    ]),
  ],
}
