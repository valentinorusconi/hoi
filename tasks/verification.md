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
