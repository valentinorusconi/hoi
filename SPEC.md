# Hoi · product specification

Help a newcomer feel at home in Switzerland: know what to do in the first weeks and by when, understand how things work, find the right office, and speak a little Swiss German and German. Hoi is a free, self-hostable, installable web app with short daily lessons and Murmi, an original marmot mascot. It is built on the engine of [Parlino](https://github.com/valentinorusconi/parlino).

Version 0.2 offers three courses with an English and a German interface, an arrival checklist and a handbook, on the web and as apps for iPhone, iPad and Android:

- **Living in Switzerland** (`en-ch`, a guide course): twelve units on the country and its languages, arriving and registering, home and neighbours, health and emergencies, money, getting around, democracy and society, food, traditions and leisure, shopping and contracts, working, children and school, and authorities and safety. Every fact names its source, usually an official page.
- **Leben in der Schweiz** (`de-ch`, a guide course): the same twelve units in Swiss Standard German for German speakers, with German-language sources and the Swiss terms that Germans and Austrians don't know.
- **Swiss German & German** (`en-de`, a language course): eight units of everyday Swiss Standard German with the Swiss German phrases people hear, in Swiss situations.

## Capability map and acceptance

1. **course** — Independent, versionable data per course in `src/course/<from>-<subject>/`, either a language course or a guide course. A guide exercise always shows where its fact comes from; facts that differ by canton say so. A new course needs no code changes.
2. **study** → course. A learner can start from the illustrated map, answer questions, match terms, complete sentences, judge situations, read an explanation with its source, correct a mistake and finish. Language lessons add listening, speaking and typing with tolerant answer checking. A learner with prior knowledge can take a placement test. Every exercise can be reported as wrong or out of date.
3. **progress** → course. Completed activities advance the path, grant XP and track review, hearts, daily streak, goals, quests and currency. Progress is kept per course; XP, streak, gems and hearts are shared. A free practice route must always remain. No real-money purchases.
4. **community** → progress. Optional self-hosted accounts, device sync, invitations, friends, weekly rankings, password change and account deletion. A guest can use every course without registering.
5. **newcomer** → course, progress. From the welcome screen a newcomer can open the checklist, look up a topic or call an emergency number without setting up lessons. The emergency directory ships with the welcome screen in both languages. The date and canton preview the registration deadline. The saved checklist uses the day of arrival, canton and situation (EU/EFTA or other citizenship, work, car, children, dog), and counts deadlines only where a rule sets one. Each task links relevant local offices, an official source and the unit that explains it. A canton's shorter registration deadline applies in the app, calendar and reminders. People can filter tasks, undo completion, export open deadlines with sources and reminders, and print the full list on the web. The path, navigation and daily reminder flag upcoming or missed deadlines. The handbook searches the guide's explanations, terms, answers, numbers, local rules and offices without changing the saved canton. The data lives in `src/guide/`, independent of any course, and the settings sync with the rest of the progress. Texts and sources are translated per language (`src/guide/de/`) over shared deadlines, situations and rules.
6. **web** → all. Phone and desktop navigation in light and dark mode, accessible controls, original illustrations of Murmi and Swiss landmarks, local fonts, offline use, update notices and optional reminders. The interface follows the browser's language where a course exists in it. No mandatory external service or paid key.
7. **apps** → all. The same build runs in Capacitor shells for iOS and Android without a server: no accounts, leaderboards or push; progress stays on the device and survives the web view's storage being cleared; reminders and checklist deadlines are local notifications; reports go by email or GitHub; files go through the share sheet; Android's back button closes dialogs and asks before leaving a lesson. The apps collect no data.

## Implementation rules

Use React, TypeScript strict mode, Vite and Node 22.13+. Course content lives in `src/course/`, interface text in `src/i18n/`, state and reusable logic in `src/`, views next to their CSS and the optional API in `server/`. Keep the engine close to Parlino's so fixes can flow both ways.

Content must be accurate before it is clever: research facts on official sources, avoid numbers that change every year or date them, and mark anything that varies locally. Deadlines are counted only where a rule sets them. Hoi informs; it does not give legal, tax or medical advice.

Run `npm install`, `npm run dev`, `npm test`, `npm run build`, `npm start`. Test pure rules and course integrity with deterministic tests and the production interface in a real browser. Hosting a public instance is the operator's decision; [deploy/README.md](deploy/README.md) describes one way.
