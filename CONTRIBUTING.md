# Contributing to Hoi

Thank you for helping! Hoi is a free, self-hostable app that helps newcomers settle in Switzerland. You can help even if you don't write code:

- **Report a mistake or outdated information.** In a lesson, check an answer and select **Report a problem**. On a self-hosted server, reports are stored for the maintainers. You can also [open an issue](../../issues/new/choose) with the course, the lesson and what should change, ideally with an official source.
- **Review a course.** If you know Swiss rules and everyday life well, or speak Swiss German or German natively, your corrections, regional variants and better explanations are very welcome. Facts that differ by canton are especially valuable.
- **Translate the interface** into another language, or **write a new course** (see below).
- **Fix bugs and improve the app.**

Please be kind and constructive. We follow the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/); report unacceptable behaviour privately through the repository's security contact (see [SECURITY.md](SECURITY.md)).

## Set up

Use Node.js 22.13 or newer.

```sh
npm install
npm run dev        # http://localhost:5173 with the optional accounts API
npm test           # unit, course and server tests
npx playwright install chromium
npm run test:e2e   # builds the app and plays through every course in a browser
```

`npm run test:e2e` uses a disposable in-memory database. If you already have Google Chrome, `CHROME_CHANNEL=chrome npm run test:e2e` avoids the Chromium download.

## Project layout

| Path | What lives there |
| --- | --- |
| `src/course/<from>-<subject>/` | Course content: units, lessons, exercises, glossary or vocabulary, conversations. See the [course guide](src/course/README.md). |
| `src/guide/` | Course-independent data for newcomers: the arrival checklist and emergency numbers (`checklist.ts`), the 26 cantons (`cantons-a.ts`, `cantons-b.ts`) and the deadline rules (`plan.ts`). `src/guide/de/` holds the German texts and sources over the same data. |
| `src/i18n/` | Interface text in German (`de.ts`), English (`en.ts`) and Italian (`it.ts`). |
| `src/progress.ts`, `src/study.ts`, `src/lang.ts` | Learning rules: rewards, review scheduling, answer checking per language. |
| `src/*.tsx`, `src/practice/`, `src/conversation/` | The React interface and its CSS. |
| `src/account/` | Guest storage, optional accounts and synchronisation. |
| `server/` | The optional Node server (accounts, leaderboards, reports, reminders). See [server/README.md](server/README.md). |
| `audio/`, `public/voice/` | Offline speech packs per course. See [audio/README.md](audio/README.md). |
| `e2e/` | Browser tests with Playwright. |
| `deploy/` | Docker Compose and Caddy configuration for a small server; `STORES.md` for the store apps. |
| `src/native.ts`, `ios/`, `android/`, `assets/` | The apps for iPhone, iPad and Android (Capacitor), and the art their icons and launch screens are made from (`python3 assets/generate.py`). |
| `docs/` | The help and privacy pages of the store apps, published with GitHub Pages. |

## Courses

Each course lives in its own directory and is picked up automatically. Read the [course guide](src/course/README.md) first. In short:

1. Copy the structure of an existing course and write the content with the helpers in `src/course/author.ts`. In a guide course, give every exercise and tip a source, preferably an official page.
2. Run `npx vitest run src/course -t <course-id>` until every check passes.
3. For a language course, generate the speech pack as described in [audio/README.md](audio/README.md).
4. Play through the course with `npm run test:e2e`.

When you correct an existing course, never rename lessons or change the order of exercises: saved progress refers to them. Add new exercises at the end of a lesson instead.

## Checklist and cantons

Every task, emergency number, canton page and canton note in `src/guide/` names an official source, and `npx vitest run src/guide` checks the shape. Count a task's deadline from the day of arrival and only where a rule sets one; otherwise use `before`, `soon` or `ongoing`. Never rename a task's `id`: ticked tasks are saved by it. A canton's `register` is only for a registration deadline shorter than the federal 14 days, and `residents` only where newcomers don't register with their commune. Date anything that changes every year, and recheck canton pages and notes each January. When you change a text or a source, change its German version in `src/guide/de/` too, and the guide course in both languages (`en-ch`, `de-ch`).

## Interface languages

`src/i18n/de.ts` defines every interface text; `en.ts` and `it.ts` must provide the same keys, which TypeScript checks. To add an interface language, add a file with all keys, register it in `src/i18n/index.ts` and `src/lang.ts`, and add server messages in `server/i18n.mjs`.

## Pull requests

- Keep each pull request focused on one change and describe what you changed and why.
- Run `npm test` and `npm run build`. For interface changes, also run `npm run test:e2e` and include before/after screenshots in light and dark mode. `SCREENSHOTS=1 npx playwright test screenshots` refreshes the pictures in the README after `npm run build`.
- Use TypeScript in strict mode, keep components small and prefer plain CSS with the colour tokens from `src/base.css`.
- Don't add services that require an account or an API key. Hoi must keep working offline and without a server.

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).
