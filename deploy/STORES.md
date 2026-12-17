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
- **Description:**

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
- **Beschreibung:**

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

The app needs no login. It has no server: all content is inside the app and works offline. Notifications are local reminders the learner turns on in the settings or with the checklist.

## Google Play

- **Testing first:** a personal developer account has to run a closed test with at least 12 testers who opted in, for at least 14 days, before it can apply for production. The closed track (Alpha) is open in all countries; testers come from an email list or a Google Group.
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
