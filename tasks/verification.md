# Hoi 0.2.0 · verification

Tested on 17 December 2026 on macOS 26.3.1 with Node 22.22.3, Google Chrome 159, Playwright 1.66, Xcode 26.0.1 with the iOS 26 simulator and the Android 16 emulator (API 36).

| Course | Kind | Units | Lessons | Exercises | Glossary / words | Conversations | Sources / audio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `en-ch` Living in Switzerland | guide | 12 | 72 | 453 | 213 Swiss terms | 8 | 200 distinct pages |
| `de-ch` Leben in der Schweiz | guide | 12 | 72 | 453 | 234 Swiss terms | 8 | 202 distinct pages |
| `en-de` Swiss German & German | language | 8 | 48 | 331 | 192 words | 6 | 412 clips |

The arrival checklist (30 tasks), the 8 emergency numbers and the 26 cantons with 50 notes exist in English and in German, each with 246 distinct source pages.

## Reproducible checks

- `npm run build`: strict TypeScript, the production build, licence notices and service worker.
- `npm test`: 185 Vitest tests in 16 files (6 more apply only to language courses and are skipped for the guide courses), among them both guide courses, the German guide data (every task, number and canton translated, a source for each, no «ß») and the reminder planning of the apps. The speech check finds all 412 phrases; 66 Node tests cover the server.
- `CHROME_CHANNEL=chrome npm run test:e2e` and the same with Playwright's Chromium: 20 journeys pass in each (3 more make screenshots only with `STORE=1` or `SCREENSHOTS=1`). New in 0.2: all three courses are finished from an empty profile at 360 × 740 with their own answers, `de-ch` included; a German browser gets the German welcome, offers «Leben in der Schweiz» first and teaches the first lesson in German; the German handbook sets up the checklist for Zurich, ticks off a task, finds an emergency number and a Swiss term and shows the canton's offices.
- `STORE=1 npx playwright test store`: the store screenshots in English and German for iPhone, iPad and Android.

## Apps

- **Android** (emulator, Android 16, app language German): the debug build, driven through its web view with Playwright. The German course comes first on the welcome screen; a wrong answer shows the explanation and its source and comes back at the end of the lesson; the checklist for Zurich schedules 29 notifications; the canton page, and the back button returns to the path. After a restart the progress is still there. About Hoi shows no install or account text and the licences in place; the privacy policy opens in Chrome and a problem report opens Gmail. No console errors. The release bundle (10.9 MB, version 0.2.0, code 1) is signed with the upload key and verified.
- **iOS** (simulator, German): the launch screen, the German welcome, progress restored from the app's own files when the web view had none, safe areas and dark mode. The release archive (0.2.0, build 1) builds. Taps on links and the report email were not automated on iOS; they rely on Capacitor's standard handling, checked on Android.

## Reviews

- **Leben in der Schweiz:** written in four parts from the fact-checked English course, then two independent reviewers opened the cited pages (about 115 in the second half alone) and compared every unit with its English original. They corrected the B permit's validity (five years for EU/EFTA citizens), what to tell the commune about the Serafe bill, a greeting, the Federal Council (not a chamber of the cantons as in Germany or Austria), the fondue, the Labour Act's 45- and 50-hour groups, Schulpflege (Zurich's name for the school authority), Busse and Geldstrafe, and two moved work.swiss pages.
- **German checklist and cantons:** every source opened and its German version used where one exists; pages only in French, Italian or English say so in their label.
- **Fixes to the English data in this round:** who gets premium reductions automatically in Glarus; a working source for the driving licence exchange (FEDRO's blog post stopped answering over HTTPS; the canton of Zurich's page has the same federal rules and list of countries); the bread goes into the fondue pot.

## Not verified

- Review by people: Swiss residents who know the administration, and native speakers of German and Swiss German.
- Facts change: recheck every January, especially amounts tied to 2026 and 2027 such as minimum wages and family allowances.
- Physical phones, notifications delivered over several days, the App Store review and Google Play's closed test (12 testers for 14 days).

# Hoi 0.1.0 · verification

Tested on macOS 26.3 with Node 22.22.3, Google Chrome 159 and Playwright 1.66. The screenshots show the guide course after three lessons on [desktop](desktop.png) and an explained answer in dark mode at [phone width](phone.png); [docs/screenshots.png](../docs/screenshots.png) adds a conversation in the language course.

| Course | Kind | Units | Lessons | Exercises | Glossary / words | Conversations | Sources / audio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `en-ch` Living in Switzerland | guide | 8 | 48 | 294 | 128 Swiss terms | 6 | 118 distinct pages, no audio |
| `en-de` Swiss German & German | language | 8 | 48 | 331 | 192 words | 6 | 412 clips; 75 Swiss German lines text-only |

## Reproducible checks

- `npm run build`: strict TypeScript, Vite production output, licence notices and service worker.
- `npm test`: 124 Vitest tests in 12 files (4 more apply only to language courses and are skipped for the guide). They cover both courses with the shared checks and the guide rules (every exercise and tip has an https source, glossary terms come up in their unit, only quiz-type exercises, text-only lines never used for listening or speaking), grading including Swiss spellings, progress, sync, practice, the report outbox and push. The speech check found all 412 German phrases in the pack (5.9 MB). 66 Node tests cover the server.
- `CHROME_CHANNEL=chrome npm run test:e2e`: 15 Playwright journeys passed in Chrome and in Playwright's Chromium (as on CI), against the production build and its content security policy, with a disposable database:
  1. For each course, start from an empty profile at 360 × 740 and finish all 48 lessons with the course's own answers; reload, check 48 replay buttons and that the browser logged no error.
  2. Choose a course on the welcome screen (also with a German browser, which keeps English because only English courses exist), take the placement test, switch courses, and open saved progress that names a course this version doesn't have.
  3. Get a fact wrong in the guide course: the explanation and its source link appear at once, there is no hint or audio, the question comes back, and the learner continues offline.
  4. Type a German answer with one slip, keep all hearts and report the exercise.
  5. On a phone in dark mode, search and favourite a Swiss term in the glossary, open flashcards, leave a lesson, switch to the light theme.
  6. Accounts across browsers: registration with guest progress, following, cheering, invitations, offline edits; password change and account deletion.
  7. A German conversation with a reply that doesn't fit, a typed answer and practice XP; timed practice.
  8. Play a German clip offline at both speeds without a system voice.
  9. Install a new version, offer the reload, and show the reminder notification.

## Reviews

- **Living in Switzerland:** two authors researched the units on official sources in parallel; two independent fact checkers then opened every cited page and corrected 41 factual errors (for example the Romansh greeting, the L permit, who collects taxes, the colour of alpine route signs, when Basel's Fasnacht starts), softened claims that hold only in some cantons and replaced weak sources with federal ones. Rules that differ by canton are labelled as such; numbers are dated 2026.
- **Swiss German & German:** an independent reviewer checked Swiss Standard German and Zurich German, settled open spellings (Gärn gscheh, Hochdütsch, Exgüsi, Händ Sie Cumulus?), fixed a grammar error and American English, and marked every Swiss German line as text-only with a pronunciation hint.
- **Engine:** Hoi inherits Parlino 0.2.0's reviewed client and server, including the security fixes.

## Not verified

- Review by people: Swiss residents who know the administration, and native speakers of Swiss German.
- Facts change: the course should be rechecked every year, especially amounts tied to 2026 and 2027.
- Physical phones: live speech recognition, installation, push notifications and updates on iOS and Android.
- The Docker image of Hoi: the kit is Parlino's, renamed; CI builds and smoke-tests the image.
