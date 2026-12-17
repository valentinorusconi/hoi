# Implementation plan

## 0.1 · first version

Start from the engine of Parlino 0.2.0, which already handles courses, progress, practice, conversations, accounts, offline use, reminders, dark mode and self-hosting. Hoi adds a second kind of course and its own identity.

1. Fork the engine without Parlino's courses, audio and art. Rename the app, the storage keys, caches, cookie and database file, and give the mascot a neutral file name so the engine can change mascots.
2. Add **guide courses**: courses that teach facts in the learner's language. Exercises are questions, true-or-false statements, sentences to complete, terms to match and situations to judge, each with a source shown next to the explanation. Guide courses have no audio, no hints that give the answer away and a glossary of Swiss terms instead of vocabulary. Courses describe themselves in `meta.ts`, so lists show a title instead of a language name.
3. Create Murmi, an original marmot, and Swiss landmarks for the path with Higgsfield, without the protected Swiss cross.
4. Write **Living in Switzerland** in two halves in parallel, researching every fact on official sources, then fact-check it independently. Write **Swiss German & German** with Swiss Standard German and Swiss German phrases, then review it and generate its speech.
5. Rewrite the tests that used Parlino's courses, play both courses in a browser, check the interface in light and dark mode, and publish.

## 0.2 · arrival checklist, handbook, cantons and four more units

Hoi 0.1 teaches how things work; 0.2 helps newcomers act on it. The new data doesn't belong to a course, so it lives in `src/guide/` and the screens read it whichever course is open.

1. Contracts first: `src/guide/types.ts` (task, deadline, situation, canton, office kinds, emergency number) and checks in `src/guide/guide.test.ts`, then the deadline rules in `src/guide/plan.ts` with their own tests (months ending on the last day, a canton's shorter registration deadline, calendar export with reminders).
2. Research in parallel, each researcher in their own file: the checklist and emergency numbers; the 26 cantons in two halves, with official pages for newcomers, migration, road traffic, taxes, premium reductions and schools, then the differences that matter (shorter registration deadlines, where to register, premium reductions, minimum wages, kindergarten, dogs).
3. Write four more units of the guide course in two halves (`shopping` and `safety`, `work` and `school`), each with a conversation, then fact-check them and the checklist independently.
4. Save the newcomer's settings in the progress (optional field, merged per field between devices), and build the handbook page with the checklist, the search and the canton, a card next to the path, the navigation dot and the reminder text.
5. Four more landmarks for the path, browser tests for the new journeys, documentation and screenshots.

## 0.2 · German, and apps for the App Store and Google Play

Many newcomers speak German, not English, and many people look for an app in the stores rather than a website.

1. **German:** a German version of the guide course (`de-ch`) adapted for Germans and Austrians, with German-language sources and the Swiss terms they don't know, written in four parts in parallel; the checklist, emergency numbers and cantons in German as overlays on the English data (`src/guide/de/`), so deadlines and rules stay shared; the handbook loads the data and the guide course of the interface language, each in its own chunk. Swiss spelling throughout (ss, «»). Then an independent review of language and facts.
2. **Apps:** Capacitor 8 shells (`ios/`, `android/`) around the production build. Without a server: no accounts, leaderboards, push or service worker; progress mirrored to the app's files and restored before the first render; local notifications for the daily reminder and checklist deadlines; the share sheet for backups and calendar files; reports by email; Android's back button; safe areas, status bars, icons, launch screens and the notification icon generated from the art (`assets/generate.py`).
3. **Stores:** help and privacy pages on GitHub Pages (`docs/`), listing texts and screenshots in English and German (`deploy/STORES.md`, `e2e/store.spec.ts`), the store declarations (no data collected, no ads, rating for all ages), then a closed test on Google Play and App Store review.

## Design

The path, lessons and practice keep Parlino's look so that the engine stays shared. Murmi replaces Pino, Swiss landmarks replace the scenes, and a course is shown with a pictogram (the Alps for the guide, a speech bubble for language) rather than a flag.

The handbook keeps the app's panels, segmented controls and colours. Tasks that are due are open, the others fold away under their title, so the list stays short on a phone; deadlines are written as dates in the interface language.

## Risks

Practical information changes: rules differ by canton and commune, and numbers such as premiums or prices change every year. Every fact therefore names a source, numbers are avoided or dated, and learners can report outdated information. Swiss German has no standard spelling and varies by region, so it is taught for recognition, never typed, and read by a German voice with pronunciation fixes. Deadlines are the riskiest content: they are only given where a rule sets them, a canton's own rule replaces the general one only when it is shorter, and the texts tell learners to check with the office in charge. Canton pages move; a link check and a yearly review keep them current. Hoi informs and doesn't replace official advice.
