# Hoi in the App Store and Google Play

The store apps wrap the production build with [Capacitor](https://capacitorjs.com) 8 (`ios/`, `android/`, `capacitor.config.ts`). They have no server: progress stays on the device (mirrored to a file, `src/native.ts`), reminders and deadlines are local notifications (`src/reminders.ts`), files go through the share sheet, and problem reports open an email to the address in `src/config.ts`. Accounts, leaderboards and web push are hidden there.

| | |
| --- | --- |
| App ID | `io.github.valentinorusconi.hoi` (both stores) |
| Apple team | `L52U6YUS4D` |
| Website and support page | https://hoi.valentinorusconi.com/ (`docs/`, GitHub Pages; custom domain via a Netlify DNS CNAME `hoi` → `valentinorusconi.github.io`, HTTPS enforced). The old address https://valentinorusconi.github.io/hoi/ redirects there; builds up to 0.2.0 (1) and the store listings still use it. |
| Privacy policy | https://hoi.valentinorusconi.com/privacy.html, German `de/datenschutz.html` |
| Contact | vfrusconi@gmail.com |

## Build

```sh
npm ci && npm run build && npx cap sync   # web build into both projects
python3 assets/generate.py                # icons, splash screens, notification icon (after changing assets/)
STORE=1 npx playwright test store         # screenshots into store/screenshots/ (DEVICES=iphone,ipad for only those)
```

- **Version:** keep `version` in `package.json`, `versionName` in `android/app/build.gradle` and `MARKETING_VERSION` in the Xcode project equal; raise `versionCode` (Android) and `CURRENT_PROJECT_VERSION` (iOS) for every upload.
- **iOS:** `xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -archivePath build/Hoi.xcarchive archive`, then export with `ios/ExportOptions.plist` (App Store Connect, automatic signing) and upload with Xcode or `xcrun altool`. `PrivacyInfo.xcprivacy` declares no tracking, no collected data and the file timestamp API (C617.1) used by the Filesystem plugin; `ITSAppUsesNonExemptEncryption` is false.
- **Android:** `cd android && ./gradlew bundleRelease` (with the JDK from Android Studio). Release builds are signed with the upload key described in `~/.hoi-keys/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`), which is not in the repository; keep a backup of the key and its passwords. Google Play signs the app itself (Play App Signing). The exact-alarm permission is removed on purpose: reminders don't need exact alarms.

## Listing

Category: Education (iOS secondary: Reference). Age rating: App Store 13+, Google Play PEGI 3 / USK 0 / ESRB Everyone (details below). Free, no ads, no in-app purchases. Data collection: none (App Store "Data Not Collected"; Google Play data safety: no data collected or shared).

### English

- **Name:** Hoi – Living in Switzerland
- **Subtitle (App Store, 30):** Deadlines, guide, Swiss German
- **Short description (Google Play, 80):** Your arrival checklist, canton guide and Swiss German for life in Switzerland
- **Keywords (App Store, 100):** switzerland,expat,swiss german,permit,canton,newcomer,move,zurich,geneva,bern,basel,integration
- **Promotional text:** New in Switzerland? Murmi the marmot tells you what to do after you arrive and by when, explains how things work and teaches the Swiss German you hear every day.
- **Google Play full description:** [store/play-en-GB.txt](../store/play-en-GB.txt)
- **App Store description:**

  Moving to Switzerland? Hoi helps you settle in, with Murmi the marmot.

  YOUR ARRIVAL CHECKLIST
  Enter the day you arrived, your canton and your situation, and Hoi lists what you need to do, with the deadline for each task: registering with your commune, your permit, health insurance, exchanging your driving licence and more. Each task explains what to bring, links the office of your canton and an official source, and reminds you a week and a day before it's due.

  A HANDBOOK FOR EVERYDAY LIFE
  Search explanations, Swiss terms and answers, call the emergency numbers with a tap, and find the offices of your canton and what is different there, from premium reductions to minimum wages.

  SHORT LESSONS
  Twelve units on how Switzerland works: registering and permits, housing and neighbours, health insurance, money and taxes, work, school, shopping and contracts, transport, democracy, customs and safety. After every answer, Murmi explains it and names the source, usually an official page. Plus a course in Swiss German and German with audio for English speakers.

  FREE AND PRIVATE
  No account, no ads, no subscriptions. Your progress stays on your phone, and the app works offline. Hoi is open source.

  Please note: Hoi was researched on official Swiss sources with the help of AI. Rules differ by canton and commune and change over time; check deadlines with the office in charge. Hoi is not an official service.

### Deutsch

- **Name:** Hoi – Leben in der Schweiz
- **Untertitel (App Store, 30):** Checkliste, Fristen, Ratgeber
- **Kurzbeschreibung (Google Play, 80):** Deine Checkliste mit Fristen und ein Ratgeber für das Leben in der Schweiz
- **Stichwörter (App Store, 100):** schweiz,umzug,auswandern,bewilligung,kanton,checkliste,gemeinde,krankenkasse,zürich,bern,basel
- **Werbetext:** Neu in der Schweiz? Murmi, das Murmeltier, sagt dir, was du nach dem Umzug bis wann erledigen musst, erklärt die Schweiz und zeigt dir die richtigen Ämter.
- **Vollständige Beschreibung bei Google Play:** [store/play-de-DE.txt](../store/play-de-DE.txt)
- **Beschreibung im App Store:**

  Du ziehst in die Schweiz? Hoi hilft dir beim Ankommen, mit Murmi, dem Murmeltier.

  DEINE CHECKLISTE MIT FRISTEN
  Gib deinen Ankunftstag, deinen Kanton und deine Situation ein, und Hoi zeigt dir, was du erledigen musst und bis wann: dich bei der Gemeinde anmelden, die Bewilligung, die Krankenkasse, den Führerausweis umtauschen und mehr. Zu jeder Aufgabe erfährst du, was du mitbringen musst, findest das Amt deines Kantons und eine offizielle Quelle, und Hoi erinnert dich eine Woche und einen Tag vor der Frist.

  EIN RATGEBER FÜR DEN ALLTAG
  Durchsuche Erklärungen, Schweizer Begriffe und Antworten, ruf die Notrufnummern mit einem Tipp an und finde die Ämter deines Kantons und was dort anders ist, von der Prämienverbilligung bis zum Mindestlohn.

  KURZE LEKTIONEN
  Zwölf Einheiten darüber, wie die Schweiz funktioniert: Anmeldung und Bewilligungen, Wohnen und Nachbarschaft, Krankenkasse, Geld und Steuern, Arbeit, Schule, Einkaufen und Verträge, Verkehr, Demokratie, Bräuche und Sicherheit. Nach jeder Antwort erklärt Murmi sie und nennt die Quelle, meist eine offizielle Seite. Mit den Schweizer Begriffen, die Deutsche und Österreicher noch nicht kennen.

  KOSTENLOS UND PRIVAT
  Kein Konto, keine Werbung, keine Abos. Dein Fortschritt bleibt auf deinem Handy, und die App funktioniert offline. Hoi ist Open Source.

  Bitte beachte: Hoi wurde mit Hilfe von KI auf offiziellen Schweizer Quellen recherchiert. Regeln unterscheiden sich nach Kanton und Gemeinde und ändern sich; prüfe Fristen bei der zuständigen Stelle. Hoi ist kein offizielles Angebot.

## Review notes

In App Store Connect (App Review Information › Notes) since 2026-12-18, after App Review asked for more information (see below):

> Hoi is a free app for people moving to Switzerland. No login, account or setup is needed: open the app and tap the highlighted lesson on the Learn path.
>
> Main features:
> - Learn (first tab): short lessons on how Switzerland works and on Swiss German. After each answer, Murmi explains it and names the source, usually an official Swiss page.
> - Handbook (second tab) > Checklist: enter an arrival date, a canton and the situation, then tap "Show my checklist" to see the tasks with their deadlines. "Add deadlines to my calendar" exports a calendar file. Look up: explanations and Swiss terms (try "Halbtax") and the emergency numbers. My canton: the offices of each of the 26 cantons.
> - More (last tab) > Settings: daily reminder. With a checklist, Hoi also reminds a week and a day before each deadline (local notifications). More > About Hoi: privacy policy and licences.
> - English and German, following the device language.
>
> External services: none. No server, account system, analytics, ads or third-party SDKs; the content and its audio are inside the app and work offline. Links open official websites in the browser, calendar export and backups use the share sheet, and "Report a problem" opens the email app with a prepared message.
>
> Regions: the app works the same everywhere; its content is about living in Switzerland, and the checklist adapts to the chosen canton.
> Regulated industries or third-party material: not applicable. Hoi is an independent project, not an official service, and says so in the app.
> In-App Purchase: none. No ads or subscriptions.

### App Review request for 0.2.0 (2026-12-17)

Guideline 2.1, Information Needed: App Review wants, as a reply in App Store Connect and in the notes above, (1) a screen recording on a physical device with the latest iOS that starts with launching the app and shows the typical flow, (2) purpose and audience, (3) how to reach the main features, (4) external services, (5) regional differences, (6) documentation for regulated or third-party material, (7) in-app purchases. Points 2–7 are answered in the notes. Still missing: the screen recording (iPhone with the TestFlight build): launch, a lesson with one wrong answer and its explanation, the checklist set up and one task opened, Look up "Halbtax", My canton, More › Settings (reminder), More › About Hoi › privacy policy.

Reply to send with the recording, then resubmit the version:

> Hello,
>
> Thank you for reviewing Hoi. Here is the information you asked for; I've also added it to the Notes field of the App Review Information.
>
> 1. Screen recording: attached, recorded on iPhone 13 mini with iOS 26.5, starting with launching the app. It shows a lesson with an explained answer and its source, setting up the arrival checklist, the handbook (Look up and My canton), the daily reminder in Settings, and About Hoi with the privacy policy. Hoi has no account registration or login, no user-generated content and no paid content, so there are no such flows to show.
> 2. Purpose and audience: Hoi is a free app for people moving to Switzerland: new residents, international employees, students and their families. Moving here comes with deadlines and rules that differ by canton, such as registering with the commune, taking out health insurance within three months or exchanging a foreign driving licence. Hoi turns these into a personal checklist with deadlines and reminders, answers everyday questions in a handbook that links the offices of all 26 cantons, and explains in short lessons how Switzerland works and the Swiss German people hear every day. Every answer names its source, usually an official Swiss page.
> 3. Setup and access: no login or setup is needed. Learn (first tab): tap the highlighted lesson on the path. Handbook (second tab) > Checklist: enter an arrival date, a canton and the situation, then tap "Show my checklist"; "Add deadlines to my calendar" exports a calendar file. Handbook > Look up: explanations, Swiss terms and the emergency numbers; Handbook > My canton: the offices of the chosen canton. More (last tab) > Settings: a daily reminder; with a checklist, Hoi also reminds a week and a day before each deadline (local notifications). More > About Hoi: privacy policy and licences. The app is in English and German and follows the device language.
> 4. External services: none. Hoi has no server, no account system, no analytics, no ads and no third-party SDKs. The course content and its audio are inside the app and work offline. Links open official websites in the browser, calendar export and backups use the iOS share sheet, and "Report a problem" opens the user's email app with a prepared message. No AI service is used in the app.
> 5. Regional differences: none. The app works the same in all regions; its content is about living in Switzerland, and the checklist adapts to the canton the user chooses.
> 6. Regulated industries or protected third-party material: not applicable. Hoi is an independent project, not an official service, and says so in the app; it links to official sources. The fonts are under the SIL Open Font License, the German audio was generated in advance with the openly licensed Piper voice Thorsten, and the illustrations were made for Hoi.
> 7. In-App Purchase: none. Hoi is free, with no ads, subscriptions or in-app purchases.
>
> Best regards,
> Valentino Rusconi

## Google Play

- **Official information:** the full descriptions linked above include an explicit statement that Hoi represents no government agency, and direct URLs to the official sources. Keep both in each translation and check the URLs before submitting. In the app, the handbook and About Hoi link to ch.ch, with topic-specific sources next to the content.
- **Testing first:** before applying for production, at least 12 testers must stay opted in for 14 consecutive days. Adding an email to the list does not count as an opt-in. See [Google’s testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).
- **Invitations:** requests come from the [English](https://hoi.valentinorusconi.com/#android) and [German](https://hoi.valentinorusconi.com/de/#android) pages. Add volunteers’ Google Play addresses under Closed testing → Alpha → Testers → Hoi – Closed test. Once the release is available, send them the opt-in link from that tab. Keep addresses out of the repository. Record feedback and the changes it led to for the production application.
- **App content:** privacy policy URL; no ads; no login; no advertising ID; not a government app; no financial or health features; IARC rating (PEGI 3, USK 0, ESRB Everyone); target audience 18 and over; data safety: no data collected or shared.
- **Listing:** default language English (UK) with a German (de-DE) translation and German screenshots. Murmi and the landmarks were made with AI (Higgsfield), so the icon, the feature graphic and the screenshots that show them (path, explained answer) are labelled as made with AI.
- Store settings: category Education, contact email and website.

## App Store

- **App record:** name above, primary language English (U.K.) with German, bundle ID `io.github.valentinorusconi.hoi`, SKU `hoi-ios`.
- **App privacy:** Data Not Collected. **Age rating:** 13+ (alcohol references and contests, both infrequent; 12+ in Brazil and Vietnam; App Store Connect lists Afghanistan and Morocco as not available with this rating). **Category:** Education, secondary Reference. **Price:** free, base country USA.
- **Availability:** 174 countries and regions, new ones automatically; China mainland excluded (it would need a security assessment and an AIGC filing). Released automatically after approval.
- **IDs:** Apple ID `6848755920`, team `L52U6YUS4D`. **TestFlight:** internal group «Hoi · Valentino» with automatic distribution, so every uploaded build reaches the testers in it.
- **Screenshots:** iPhone with Dynamic Island, medium display (1206 × 2622; App Store Connect scales it down for smaller iPhones) and iPad 13" (2064 × 2752) from `store/screenshots/`: `STORE=1 DEVICES=iphone,ipad npx playwright test store`.
- **Review:** the review notes above, and a contact name, email and phone number.
