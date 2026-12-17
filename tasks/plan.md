# Implementation plan

## 0.1 · first version

Start from the engine of Parlino 0.2.0, which already handles courses, progress, practice, conversations, accounts, offline use, reminders, dark mode and self-hosting. Hoi adds a second kind of course and its own identity.

1. Fork the engine without Parlino's courses, audio and art. Rename the app, the storage keys, caches, cookie and database file, and give the mascot a neutral file name so the engine can change mascots.
2. Add **guide courses**: courses that teach facts in the learner's language. Exercises are questions, true-or-false statements, sentences to complete, terms to match and situations to judge, each with a source shown next to the explanation. Guide courses have no audio, no hints that give the answer away and a glossary of Swiss terms instead of vocabulary. Courses describe themselves in `meta.ts`, so lists show a title instead of a language name.
3. Create Murmi, an original marmot, and Swiss landmarks for the path with Higgsfield, without the protected Swiss cross.
4. Write **Living in Switzerland** in two halves in parallel, researching every fact on official sources, then fact-check it independently. Write **Swiss German & German** with Swiss Standard German and Swiss German phrases, then review it and generate its speech.
5. Rewrite the tests that used Parlino's courses, play both courses in a browser, check the interface in light and dark mode, and publish.

## Design

The path, lessons and practice keep Parlino's look so that the engine stays shared. Murmi replaces Pino, Swiss landmarks replace the scenes, and a course is shown with a pictogram (the Alps for the guide, a speech bubble for language) rather than a flag.

## Risks

Practical information changes: rules differ by canton and commune, and numbers such as premiums or prices change every year. Every fact therefore names a source, numbers are avoided or dated, and learners can report outdated information. Swiss German has no standard spelling and varies by region, so it is taught for recognition, never typed, and read by a German voice with pronunciation fixes. Hoi informs and doesn't replace official advice.
