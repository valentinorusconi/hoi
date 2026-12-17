# Hoi · product specification

Help a newcomer feel at home in Switzerland: know what to do in the first weeks, understand how things work, and speak a little Swiss German and German. Hoi is a free, self-hostable, installable web app with short daily lessons and Murmi, an original marmot mascot. It is built on the engine of [Parlino](https://github.com/valentinorusconi/parlino).

Version 0.1 offers two courses with an English interface:

- **Living in Switzerland** (`en-ch`, a guide course): eight units on the country and its languages, arriving and registering, home and neighbours, health and emergencies, money and work, getting around, democracy and society, food, traditions and leisure. Every fact names its source, usually an official page.
- **Swiss German & German** (`en-de`, a language course): eight units of everyday Swiss Standard German with the Swiss German phrases people hear, in Swiss situations.

## Capability map and acceptance

1. **course** — Independent, versionable data per course in `src/course/<from>-<subject>/`, either a language course or a guide course. A guide exercise always shows where its fact comes from; facts that differ by canton say so. A new course needs no code changes.
2. **study** → course. A learner can start from the illustrated map, answer questions, match terms, complete sentences, judge situations, read an explanation with its source, correct a mistake and finish. Language lessons add listening, speaking and typing with tolerant answer checking. A learner with prior knowledge can take a placement test. Every exercise can be reported as wrong or out of date.
3. **progress** → course. Completed activities advance the path, grant XP and track review, hearts, daily streak, goals, quests and currency. Progress is kept per course; XP, streak, gems and hearts are shared. A free practice route must always remain. No real-money purchases.
4. **community** → progress. Optional self-hosted accounts, device sync, invitations, friends, weekly rankings, password change and account deletion. A guest can use every course without registering.
5. **web** → all. Phone and desktop navigation in light and dark mode, accessible controls, original illustrations of Murmi and Swiss landmarks, local fonts, offline use, update notices and optional reminders. No mandatory external service or paid key.

## Implementation rules

Use React, TypeScript strict mode, Vite and Node 22.13+. Course content lives in `src/course/`, interface text in `src/i18n/`, state and reusable logic in `src/`, views next to their CSS and the optional API in `server/`. Keep the engine close to Parlino's so fixes can flow both ways.

Content must be accurate before it is clever: research facts on official sources, avoid numbers that change every year, and mark anything that varies locally. Hoi informs; it does not give legal, tax or medical advice.

Run `npm install`, `npm run dev`, `npm test`, `npm run build`, `npm start`. Test pure rules and course integrity with deterministic tests and the production interface in a real browser. Hosting a public instance is the operator's decision; [deploy/README.md](deploy/README.md) describes one way.
