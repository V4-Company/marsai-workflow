# Contributing

Thank you for contributing to `V4-Company/marsai-workflow`. Pull requests are welcome for bug fixes, clearer instructions, better checks, documentation improvements and new ideas that benefit any team using MarsAI.

If you want to report a bug or propose an idea without implementing it yet, open an issue. For security issues, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Repository layout

- `skills/<name>/SKILL.md` — workflow skills (invoked as `/<name>`, for example `/marsai-mode` or `/to-spec`)
- `agents/*.md` — subagent definitions (for example implementer and code reviewer)
- `hooks/` — optional guard hooks and their tests
- `docs/adr/` — Architecture Decision Records explaining why the workflow works the way it does
- `CONTEXT.md` — bilingual (English / Brazilian Portuguese) glossary of workflow terms
- `site/` — static documentation site and interactive flow map (`https://marsai.v4company.com`)
- `scripts/` — validation scripts run locally and in CI

Read [CONTEXT.md](CONTEXT.md) and the relevant ADRs in [docs/adr/](docs/adr/) before proposing a structural change to the workflow.

## Writing a skill

Follow [ADR 0006](docs/adr/0006-skills-and-agents-without-a-commanding-tone.md) and [ADR 0011](docs/adr/0011-skills-in-english-answers-in-the-persons-language.md):

- Write short, affirmative instructions in English. Avoid commanding boilerplate (`MUST`, `FORBIDDEN`, tables of excuses); turn mechanical rules into deterministic checks.
- Keep one meaning in one place and end each step on something checkable.
- At run time, skills answer in the user's language and write repository artifacts in the target repository's language.

Frontmatter template:

```markdown
---
name: my-skill
description: "What it does. Use when <a concrete situation>, and when <another one>."
---

# My skill

<instructions>
```

Rules enforced by checks and loaders:

- `name` must equal the folder name in kebab-case, with no `:`.
- `description` must be wrapped in double quotes (an unquoted `: ` breaks YAML frontmatter) and state clearly when to trigger the skill.
- Refer to other skills by their plain name (for example `grill-with-docs`, never with an old prefix).
- Keep relative links valid inside this repository, and keep all content free of company-internal URLs, repository names or secrets.

## Checks before opening a pull request

Run the full verification suite locally:

```bash
python3 scripts/check_public.py
python3 hooks/pre-tool-use.test.py
npm ci --prefix site
node site/build.mjs
node --test site/test/map-flow.test.mjs
```

Automated checks validate metadata, hygiene, hooks and the site build, but they do not prove that a skill behaves well in a live coding session. When changing a skill on the main flow, try it on a real task and mention what you tested in the pull request description.

## Pull request checklist

- [ ] The change is broadly useful to teams adopting MarsAI, not tied to one private repo or stack
- [ ] Every skill has `name` matching its directory and a quoted `description` stating when to use it
- [ ] `python3 scripts/check_public.py`, `python3 hooks/pre-tool-use.test.py`, `node site/build.mjs` and `node --test site/test/map-flow.test.mjs` pass
- [ ] The PR description states what was tested in practice
- [ ] Any decision that is hard to undo has an ADR in `docs/adr/`

By contributing you agree that your contribution is licensed under the [Apache License 2.0](LICENSE), like the rest of the repository.
