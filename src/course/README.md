# Writing a Hoi course

A course lives in `src/course/<from>-<subject>/`: `from` is the learner's language and the interface language (`en` for now), `subject` names what is taught, e.g. `en-ch` (living in Switzerland) or `en-de` (Swiss German and German). The app finds every directory with an `index.ts` and a `meta.ts`.

- `meta.ts` exports `meta: CourseMeta` (see [types.ts](types.ts)): `kind`, `from`, `to`, `title`, `subtitle`. The course list reads only this file.
- `index.ts` exports `course: Course`: `{ id, ...meta, sayings, daily, units, talks }`.
- One file per unit, built with the helpers in [author.ts](author.ts), and `talks.ts` with the conversations.
- Optional tests next to the files, e.g. `talks.test.ts`.

There are two kinds of course.

- **Language** (`kind: 'language'`, `to` is the language learned): every `Pair` has a `phrase` in the language being learned and its `meaning` in the learner's language. Tips, titles, prompts, tasks, hints and retry reasons are in the learner's language.
- **Guide** (`kind: 'guide'`, `to` equals `from`): practical knowledge, everything in the learner's language. Local terms (Gemeinde, Halbtax, Franchise) are taught in the unit's glossary (`words`), with their meaning.

## Shape

Eight units of six lessons; the checks require at least six units. A lesson has five to seven exercises. The first lesson of the course starts with a `choice` exercise, has at most six exercises and no speaking or free typing.

| | Language course | Guide course |
| --- | --- | --- |
| Lesson icons | `star, star, headphones, book, talk, trophy` | `star, star, star, book, talk, trophy` |
| Lesson 3 | includes `listen` | three to seven questions like the others |
| Lesson 4 / 5 | includes a story / a dialogue | includes a `situation('story', …)` / a `situation('dialogue', …)` |
| Tips per unit | two or three | three or four, each with a `source` |
| `words` per unit | 18–25 vocabulary entries, each in an exercise phrase or transcript | 8–25 local terms, each mentioned in the unit's exercises or tips |
| Exercise types | all ten | `choice`, `match`, `gap`, `story`, `dialogue` (and `image`) |

The mascot says the eight `sayings` next to the path; `daily` are the words or terms of the day with a pictogram: `coffee`, `ice`, `pizza`, `bread`, `apple`, `water`, `train`, `home`, `book`, `heart`, `flag`, `cup`, `shop`, `fire`, `medal`.

## Language exercises

| Helper | Learner sees | Learner gives | Distractors |
| --- | --- | --- | --- |
| `choice` | phrase | meaning | meanings |
| `image` | pictogram | phrase | phrases |
| `gap` | phrase with `___` | the missing word | words of the language being learned |
| `bank` | meaning | phrase, with word tiles or typing | single words, not part of the answer |
| `listen` | audio of the phrase | phrase, with word tiles or typing | single words, not part of the answer |
| `write` | meaning | typed phrase | — |
| `speak` | phrase | spoken phrase, or typed without a microphone | — |
| `match` | four pairs | matching pairs | — |
| `scene('story')` | a short story | the answer to a question | other answers |
| `scene('dialogue')` | a conversation | the next line | other lines |

- `bank`, `write` and `speak` only use words and phrases the learner has already met earlier in the course (a name given in the prompt is fine). Give `alternatives` for other natural translations; `bank` alternatives must use the same words in a different order. `speak(line, tip, ...alternatives)` takes other natural ways to say the line, used when the learner types instead of speaking.
- Typed and spoken answers ignore case, punctuation and hyphens; a hyphenated word may also be written as one word. Number words up to twenty and the tens equal digits. A missing accent, umlaut or ß, or one slip in a longer word, is accepted with a hint. English contractions always equal their long forms. Don't list any of these as alternatives.

## Guide exercises

Every guide exercise and every tip has a `source: { label, url }`: the page a learner can open to check the fact. Prefer official pages (ch.ch, admin.ch and its offices, cantons and cities, SBB, Swiss Post) and use the English version where there is one. Use another reliable source only where no official one exists, and never a blog or forum.

| Helper | Learner sees | Learner gives |
| --- | --- | --- |
| `quiz(question, answer, wrong, tip, source)` | a question | the answer among two or more wrong ones |
| `fact(statement, isTrue, tip, source)` | a statement | True or False |
| `complete(sentence, answer, wrong, tip, source)` | the sentence with `___` | the missing word or words |
| `terms([4 pairs], tip, source)` | four terms and four explanations | matching pairs |
| `situation('story', lines, question, answer, wrong, tip, source)` | a short situation | what is right |
| `situation('dialogue', lines, question, answer, wrong, tip, source)` | a short exchange | the best next line |

- **Accuracy first.** Teach what is true nationally and say so when cantons or municipalities differ ("in most cantons", "check with your Gemeinde"). Avoid numbers that change every year (prices, premiums, contribution rates); where a number matters, take it from the source and name the year in the tip ("in 2026"). Don't give legal, tax or medical advice beyond what the source says.
- **Wrong answers must be clearly wrong**, but plausible to a newcomer. A true-or-false statement must not be partly true.
- **Tips** explain the answer in two to four friendly sentences and may add one practical hint.
- Never rename or reorder existing lessons or exercises after release: progress uses the lesson ID and the exercise position (`arrival-register:0`). Add new exercises at the end of a lesson instead.

## Conversations

Offer five or six scenarios. A `Scenario` starts at the turn `start`. Every turn needs a `task` and a `hint`, at least two replies leading to different responses, and exactly one `retry`: a plausible reply that doesn't fit, with a friendly `reason`. Every route must take exactly `length` learner turns and end with a closing line (a `Pair` as `next`). Add `variants` for short or alternative typed replies. Greetings and polite words before or after a reply are optional automatically.

In a guide course, conversations are everyday situations in the learner's language (at the Gemeinde, with the neighbour, at the ticket counter); `meaning` repeats or briefly explains the line, and the retry teaches the local custom or rule.

## Check

Run `npx vitest run src/course -t <id>` while writing, then `npm test`. Language courses get a speech pack as described in [audio/README.md](../../audio/README.md); guide courses have no audio.
