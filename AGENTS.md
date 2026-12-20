# MarsAI Workflow (`V4-Company/marsai-workflow`)

This repository contains **MarsAI**, an open-source AI development workflow (**Prototype first, clean v1 after**): skills, subagent definitions, optional guard hooks, Architecture Decision Records, a bilingual glossary, and the documentation site.

## Repository layout

| Path | What lives here |
| --- | --- |
| `skills/<name>/SKILL.md` | Workflow skills invoked as `/<name>` (start with `marsai-mode` and `using-marsai`) |
| `agents/*.md` | Subagent role definitions (e.g. implementer, code reviewer) |
| `hooks/` | Optional pre-tool-use guard hooks and their tests (`pre-tool-use.test.py`) |
| `docs/adr/` | Architecture Decision Records explaining the workflow's design trade-offs |
| `CONTEXT.md` | Bilingual (English / Brazilian Portuguese) glossary of workflow terms |
| `site/` | Static documentation site and interactive flow map (`https://marsai.v4company.com`) |
| `scripts/check_public.py` | Metadata and public-repo hygiene checker run locally and in CI |

## Helping a user adopt MarsAI in their repository

When a user points you at this repository to adopt MarsAI in another project:

1. **Install the skills** — recommend `npx skills@latest add V4-Company/marsai-workflow`, or copy the selected folders from `skills/` into the user's project (`.claude/skills/` or `.agents/skills/`). Copy `agents/` and `hooks/` only if the user's harness supports them and the user wants them.
2. **Adapt once with `using-marsai`** — run the short setup interview in `skills/using-marsai/SKILL.md` to capture the target project's stack, single Check Command, issue tracker, branch/PR conventions, and any team Standards.
3. **Start work with `marsai-mode`** — route every feature, bug, refactor, or PR follow-up through `skills/marsai-mode/SKILL.md`, which sizes the task (Feature, Hardening, or Fast track), builds a visible checklist with gates `G0`–`G6`, and stops for human judgement at each gate.

## Language and style

- All files in this repository are written in **English** ([ADR 0011](docs/adr/0011-skills-in-english-answers-in-the-persons-language.md)).
- When talking to a user, answer in **the user's language**. Use the terms in `CONTEXT.md` (including Brazilian Portuguese equivalents when speaking Portuguese).
- Keep instructions short, affirmative, and checkable ([ADR 0006](docs/adr/0006-skills-and-agents-without-a-commanding-tone.md)).

## Verifying changes to this repository

Before opening a pull request here, run:

```bash
python3 scripts/check_public.py
python3 hooks/pre-tool-use.test.py
npm ci --prefix site
node site/build.mjs
node --test site/test/map-flow.test.mjs
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for skill frontmatter rules and the PR checklist.
