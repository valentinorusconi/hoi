<img src="public/logo.webp" width="96" alt="Murmi, the Hoi marmot">

# Hoi

A free, open-source app in English and German that helps newcomers feel at home in Switzerland, with Murmi the marmot. A personal checklist tells you what to do after you arrive and by when, a handbook answers questions and links your canton's offices, and short daily lessons explain how things work — registering, permits, insurance, money, work, school, shopping, transport, democracy, customs — and teach the Swiss German and German you hear every day. It runs in the browser, installs on your phone, works offline and can be self-hosted, and the same code makes apps for iPhone, iPad and Android. No account, API key or subscription is needed.

| Course | What you learn |
| --- | --- |
| **Living in Switzerland** (`en-ch`) | 12 units on the country and its languages, arriving and registering, home and neighbours, health and emergencies, money, getting around, democracy and society, food, traditions and leisure, shopping and contracts, working, children and school, and authorities and safety. Every answer shows its source, usually an official page. |
| **Leben in der Schweiz** (`de-ch`) | The same 12 units in German, for people from Germany, Austria and elsewhere who speak German, with German-language sources and the Swiss terms they don't know yet, such as Billett, Hauswart or Franchise. |
| **Swiss German & German** (`en-de`) | 8 units of everyday Swiss Standard German with audio, and the Swiss German phrases people use, in Swiss situations: the bakery, Migros, the train, the laundry room, an Apéro. |

**Please read this:** the courses, the checklist and the canton pages were written with the help of AI, researched on official Swiss sources and checked by an independent AI review; the German versions were adapted from the English ones with AI and reviewed by AI against German-language sources. **People who know Switzerland and native speakers haven't reviewed them yet**. Rules often differ by canton and commune, and numbers and deadlines change every year (Hoi names the year where it gives one). Hoi is not an official service and doesn't replace advice from your commune, canton, insurer or a professional: check deadlines with the office in charge. If something is wrong or out of date, use **Report a problem** in any exercise or [open an issue](CONTRIBUTING.md).

![Hoi on desktop and phone, in light and dark mode](docs/screenshots.png)

## Learn

- **Welcome:** pick a course, a daily goal and a reminder. Newcomers start with the first lesson; people who know some basics take a short placement test. A German browser shows the German interface and course first.
- **In English and German:** the interface, the guide course, the checklist, the emergency numbers and the canton pages exist in both languages, with sources in the reader's language where the office offers one. The deadlines and rules behind them are shared, so both languages give the same dates.
- **Arrival checklist:** enter the day you arrived (or will arrive), your canton and your situation — EU/EFTA citizen or not, employed, self-employed or not working, car, children, dog — and Hoi lists what applies to you: registering, permits, health and accident insurance, the driving licence, school, taxes and more. Each task shows its deadline, counted from your arrival (a canton's shorter registration deadline included), what to bring, an official source, your canton's office and the lesson that explains it. Tick tasks off, add the deadlines with reminders to your calendar, and see what's due next to the path; the navigation and the daily reminder point out a deadline that is close or past.
- **Handbook:** search every explanation, Swiss term and answer of the guide course, with its source, and call the emergency numbers with a tap. **My canton** links the canton's website and its offices for newcomers, migration, road traffic, taxes, premium reductions and schools, and says what is different there, such as minimum wages, premium reduction deadlines or kindergarten years.
- **Path:** guides, six lessons per unit and a treasure chest, along twelve Swiss landmarks.
- **Living in Switzerland:** questions, true-or-false statements, sentences to complete, terms to match and everyday situations. After each answer Murmi explains it and links the source. A glossary explains Swiss terms such as Gemeinde, Halbtax, Franchise and Waschküche.
- **Swiss German & German:** translation choices, word tiles, typing, gaps, matching pairs, listening, speaking, stories and conversations. Answers ignore case and punctuation; a missing umlaut or one slip in a longer word is accepted with a hint, and Swiss spelling (ss) always counts. Swiss German lines are shown as text with pronunciation tips, because no available voice reads them correctly.
- **Practice:** review with spaced repetition, fix earlier mistakes, browse the glossary or vocabulary, flashcards, stories, timed pairs and conversations (eight in the guide course, six in the language course).
- **Progress:** XP, daily goals, streaks, gems, hearts that refill, daily quests, monthly badges and a shop that only takes earned gems. Practice is always free.
- **Settings:** light, dark or system appearance, sound, audio, microphone, a daily reminder (also as a notification with the optional server), backup and restore.
- **Optional accounts:** sync between devices, weekly leaderboards, invitations, following and cheering, password change and account deletion.

## Try it

Use **Node.js 22.13+**:

```sh
npm ci
npm run build
npm start
```

Open **[http://127.0.0.1:4317](http://127.0.0.1:4317)**. Node 22 may print an experimental SQLite warning. `npm run dev` starts a development server with hot reload.

To use Hoi on your phone, install it from an HTTPS address: [deploy/README.md](deploy/README.md) walks you through a small server with Docker and automatic HTTPS. You can also serve `dist/` from any static host; everything except accounts, leaderboards, reports and push reminders then works too.

## Install and use offline

Choose **Install app**, or **Share → Add to Home Screen** on iPhone. The app and its illustrations are stored on the first visit, and the audio of the language course in the background. **More → About Hoi** shows when everything is ready offline. When a new version is deployed, the app offers to reload.

## Apps for iPhone, iPad and Android

[Capacitor](https://capacitorjs.com) packages the same build as an app for the App Store and Google Play (`ios/`, `android/`). The apps need no server, so they leave out accounts, leaderboards and push: progress stays on the device and is also copied to the app's own files, reminders and checklist deadlines are local notifications, a problem report opens an email or a GitHub issue, and speaking exercises are typed. Android's back button closes dialogs and asks before leaving a lesson. [deploy/STORES.md](deploy/STORES.md) describes how to build, sign and release them, with the store texts; the [help](https://valentinorusconi.github.io/hoi/) and [privacy](https://valentinorusconi.github.io/hoi/privacy.html) pages are published from `docs/`.

## Data and privacy

Guest progress stays in the browser; export a backup before clearing site data. Creating an account transfers it. Your checklist — arrival date, canton, situation and ticked tasks — is part of your progress: it stays on the device, or is synced like the rest. The calendar file is created in the browser. The optional server stores, in SQLite:

- **accounts:** username, password hash, synced progress (including the checklist), follows and cheers. Names and weekly XP are visible to other signed-in learners.
- **problem reports:** the exercise, the expected and given answer and an optional comment.
- **reminder subscriptions:** the browser's push address, the reminder time and time zone. Reminders carry no content.

See [server/README.md](server/README.md). Deleting an account removes it, its reports and its reminders from the server and keeps the progress on the device as a guest.

The apps for iPhone, iPad and Android collect no data and send nothing anywhere; see their [privacy policy](https://valentinorusconi.github.io/hoi/privacy.html).

## Develop

```sh
npm test                    # unit, course, speech-pack and server tests
npx playwright install chromium
npm run test:e2e            # builds the app and plays through every course in a browser
npx cap sync                # copies the build into the iOS and Android projects
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout and the [course guide](src/course/README.md) to correct a course or write a new one. Guide courses teach facts with a source for each; language courses teach phrases with audio, see [audio/README.md](audio/README.md). The checklist, the emergency numbers and the cantons live in [src/guide/](src/guide/).

## License and credits

[MIT](LICENSE). Hoi is built on [Parlino](https://github.com/valentinorusconi/parlino), an open-source language-learning app by the same author. Murmi and the illustrations were generated for this project with the AI image service Higgsfield; the pictograms are drawn in [Art.tsx](src/Art.tsx). The German audio was synthesised with the open Piper voice Thorsten (CC0). The production build lists all licenses at `/licenses.txt`.

Hoi is an independent project. It is not affiliated with the Swiss Confederation, any canton or commune, SBB, Swiss Post or any other organisation it links to; their names are used only to point learners to their information.
