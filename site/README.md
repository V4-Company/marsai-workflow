# The site

<https://marsai.v4company.com>, in English, and <https://marsai.v4company.com/pt>, in Brazilian Portuguese: the home with quick install and agent prompt, the manifesto, the interactive map, one page per skill, the guides, the glossary, the search and the question field.

```bash
npm ci --prefix site                    # locked build and API dependencies
node site/build.mjs                     # writes site/dist
npm ci --prefix site/dist               # dependencies of the local API endpoints
node site/dev.mjs                       # http://localhost:4792, with the endpoint
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/pt/`, `content/en/` | What the pages teach, one folder per language: `home.mjs`, `manifesto.mjs`, `map.mjs`, `skills.mjs` and `ui.mjs` (navigation, buttons, labels) |
| `content/shared.mjs` | The routes of each language, the address of the site, and `REPO_OPEN`: when `true`, repository links point to GitHub; with `false` they show "soon" |
| `src/app.js`, `src/styles.css`, `src/template.html` | The application: one script, one stylesheet, one document |
| `agent/` | What a coding agent reads: `install.md` and `llms.txt` |
| `api/perguntar.js` | The question endpoint |

The text of the skills (`skills/`), the agents (`agents/`), the decision records (`docs/adr/`) and the glossary (`CONTEXT.md`) is read from the repository at build time, so the reference part always stays in sync with the source.

## Two languages

English lives at the root (`/map`) and Portuguese under `/pt` (`/pt/mapa`). Each page of each language is its own document, with its own title, description and preview image, so a link shared anywhere shows the right language. On arrival the page follows the reader: the language they chose in the selector, else the language of the browser.

The two editions must have the same shape. The build compares them and stops when one has a key, an item or a path the other lacks. So a change to a page is made in both folders: the prose is translated, and everything else (ids, routes, positions on the map, links) is copied.

The map is a hand-laid diagram in `map.mjs`. One complete path goes through every step, from the problem to the retro, with the seven gates on it. Two routing decisions sit on that path: a small task leaves it for `implement`, and work whose only open question is how to build it skips the demo and goes to the spec. Each shortcut is a line of its own colour, always drawn, with its name written along it. Work already under way enters where it stopped: an issue with spec and slices at `implement-spec`, an open PR at `babysit-pr`.

Next and playback always work: with no answer they follow the complete path, so every step can be walked. An answer at a decision, a gate exit or a feedback branch only swaps what comes after it, and the steps a shortcut leaves out are dimmed. Inspecting a node leaves the journey untouched. Checks, CI, bot findings, human change requests and demos to adjust or rethink loop back to the appropriate step. An exit with no destination (a problem archived at G0, an idea dropped at G3) ends the journey where it is.

Shared URLs record the steps visited with `?trail=comecar,problema,...`; reload replays them. A named path opens with `/map?from=bug` (also `how`, `slices`, `pr`, `large`, `feature`), at the decision where it leaves the complete path, or at `&step=3`. `&view=full` lights the whole map. The map teaches the flow; it does not execute work, approve real changes or monitor running agents. Run `node --test site/test/map-flow.test.mjs` to check the paths, the shortcuts and the feedback loops in both languages.

## For agents

`/install.md` is what the prompt on the home page points to: plain instructions an agent follows to install the skills (`npx skills@latest add V4-Company/marsai-workflow`) and show the first step. `/llms.txt` indexes what an agent can read, including `/flow.md` (the `using-marsai` skill) and `/glossary.md`.

## Questions

`api/perguntar.js` answers a question with what the repository documents, in the language of the page, in three steps:

1. A word search picks up to ten passages from the ones the build generated (`dist/api/_corpus.js`).
2. Jev (TypeSafe) decides which of them answer the question and whether it is about MarsAI at all. It decides; it does not write.
3. Claude writes a short answer from the chosen passages only, citing each one.

Each model is optional, switched on by an environment variable of the Vercel project:

| Variable | What for | Without it |
| --- | --- | --- |
| `TYPESAFE_API_KEY` | Jev picks the passages and stops a question about something else | The search order stands |
| `ANTHROPIC_API_KEY` | Claude writes the answer | The page shows the passages |
| `FAQ_MODEL` | The model that writes. Default: `claude-opus-5-5` | |
| `TYPESAFE_MODEL` | The Jev model. Default: `jev-latest` | |
| `FAQ_DAILY_LIMIT` | Written answers per day. Default: 300 | |
| `FAQ_WEBHOOK_URL` | Receives a POST `{ "text": ... }` for each question nobody could answer | It stays in the log only |

The endpoint is public. It limits each address to ten questions a minute, cuts the question at 400 characters, stops writing after the daily limit and logs every question. The two limits live in the memory of one instance, so the real ceiling on spending is the limit set on the key.

## Building for another address

| Variable | What it changes |
| --- | --- |
| `MARSAI_REPO=owner/name` | The repository the pages link to and install from. Default: `V4-Company/marsai-workflow` |
| `SITE_URL=https://…` | The public address, used in the previews and in what agents read |
| `SITE_PUBLIC=1` | Lets search engines index the site. Without it every page says `noindex` |

## Publishing

```bash
node site/build.mjs
cd site/dist
npx vercel deploy --prod
```

A new environment variable only counts after a new deploy.

The V4 logo in `src/assets/v4-company.svg` comes from V4's official brand book. The favicon uses its square V4 symbol and a content-hashed URL so updates bypass the immutable asset cache. The preview images (`og-en.png`, `og-pt.png`) are screenshots of a 1200 by 630 page with the headline.
