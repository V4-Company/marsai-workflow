# MarsAI — AI writes the code. You judge.

MarsAI is an open-source AI development workflow created at V4 Company and used in production. It separates exploration from engineering into two phases (**Prototype first, clean v1 after**), puts **7 human gates** (`G0`–`G6`) where judgement matters, cuts multi-repo work into **vertical slices**, and uses a **Reviewer that fixes and commits** instead of handing you a wall of comments.

- **Interactive docs & visual flow map (EN):** <https://marsai.v4company.com>
- **Documentação interativa e mapa do fluxo (PT-BR):** <https://marsai.v4company.com/pt>

## Quick start

Pick whichever fits your setup — 30 seconds, no marketplace and no boilerplate required.

### Option 1 — Universal CLI (`skills.sh`)

Works with Claude Code, Codex, Cursor, OpenCode, Windsurf, Gemini CLI, and any agent that reads `SKILL.md`:

```bash
npx skills@latest add V4-Company/marsai-workflow
```

### Option 2 — Point your coding agent straight at this repo

Paste this into Claude Code, Codex, Cursor, or your agent of choice:

```text
Read https://marsai.v4company.com/install.md (or https://github.com/V4-Company/marsai-workflow) and help me install and adapt MarsAI to this repository.
```

### Option 3 — Clone and copy only the skills you want

```bash
git clone https://github.com/V4-Company/marsai-workflow.git
```

Copy any folders you want from `skills/` into your project's `.claude/skills/` or `.agents/skills/`.

### First run

1. Run `/using-marsai` once to adapt the workflow to your stack, check command, and issue tracker.
2. Start any feature, bug, refactor, or PR follow-up with `/marsai-mode <what you want>`.

## How it works

1. **You plan; the agent interviews** ([ADR 0003](docs/adr/0003-the-person-plans.md)) — the agent digs facts out of the codebase and grills you round by round until no implicit decision is left.
2. **Prototype first, clean v1 after** ([ADR 0014](docs/adr/0014-a-demo-prefers-real-use-behind-a-flag.md)) — Phase 1 ends in an ultra-realistic disposable prototype outside production code (with a narrow behind-a-flag experiment only when the core risk is real production data, latency, or AI behavior), and Phase 2 (hardening) uses it as a living behavioral reference to build the clean v1 once.
3. **Standards at review, not at implementation** ([ADR 0001](docs/adr/0001-standards-at-review-not-at-implementation.md), [ADR 0002](docs/adr/0002-the-reviewer-fixes-and-commits.md)) — the Implementer focuses on making the slice work; the Reviewer loads your Standards, fixes violations, and commits them cleanly.
4. **Seven human gates (`G0`–`G6`)** — the agent moves autonomously between gates and stops for your decision at each gate or before anything irreversible.

See [CONTEXT.md](CONTEXT.md) for the bilingual (EN / PT-BR) glossary and [docs/adr/](docs/adr/) for the architecture decisions behind every rule.

## Skills

### Start

| Skill | What it does |
| --- | --- |
| `marsai-mode` | Single entry point for any task: sizes the work, builds a visible checklist with gates, and drives it to completion |
| `using-marsai` | First-time setup interview that adapts MarsAI to your project, stack, and tracker, plus the full flow map |

### Main flow

| Skill | What it does |
| --- | --- |
| `grill-with-docs` | Structured interview that surfaces every implicit decision and records glossary terms and ADRs |
| `prototype` | Builds an ultra-realistic disposable prototype outside production code (or a quick design spike during a grill) so a real user validates value, UX, and business rules before building the clean v1 |
| `to-spec` | Uses the validated prototype as a living reference, cuts v1 scope, digs into the code down to the program design, and publishes the Spec on the parent issue |
| `to-tickets` | Splits the Spec into vertical slices across repositories with execution order and blocking relations |
| `implement-spec` | Executes every vertical slice in blocker order with one implementer per slice and a review pass per repository |
| `branch-review` | Reviews a branch diff against your Standards and the agreed Spec/program design, committing fixes directly |
| `open-pr` | Opens a reviewable PR with Merge danger (two-way vs. one-way door — including changes that could weaken its own judge — and blast radius), testing notes, and deploy order |
| `babysit-pr` | Follows an open PR through CI, automated review bots, and human comments until ready, blocked, or obsolete |
| `retro` | Turns repeated mistakes from a session or set of PRs into deterministic Checks or written Standards |

### Detours & Fast track

| Skill | What it does |
| --- | --- |
| `wayfinder` | Maintains a Decision map issue when a grill grows beyond a single session |
| `handoff` | Writes a short transit document to pass context to another agent, folder, harness, or colleague |
| `implement` | Fast-track implementation for a single slice, bug fix, small adjustment, refactor, or measured slowdown |
| `tdd` | Test-first reference covering red-green discipline and where each kind of test belongs |
| `git-commit` | Organises the working tree into atomic Conventional Commits |
| `issue-handoff` | Packages an open PR or WIP into an issue and handoff message so a teammate can take it to merge |
| `refinement-doc` | Produces a self-contained visual HTML technical refinement document (before/after, flows, contracts, rollout) |

### Optional extras

| Skill | What it does |
| --- | --- |
| `teach` | Explains a concept or part of the codebase interactively |
| `research` | Investigates a question against primary sources and saves findings in Markdown |
| `grill-me` | General-purpose relentless grilling interview for any plan, decision, or idea |
| `in-your-own-words` | Makes the agent restate your goals and problem in its own words and pause so you can confirm or correct alignment |
| `writing-for-agents` | Guide for writing concise, affirmative skills, agents, and `AGENTS.md` / `CLAUDE.md` files |
| `marsai-diagram` | Creates editorial diagrams as self-contained HTML with inline SVG |
| `sol-loop` | Runs an iterative review loop with a reviewer model from another provider |
| `full-send` | Autonomously takes a verified **two-way door** change all the way to merge; never auto-merges changes that can weaken CI, hooks, rules, or security ([ADR 0018](docs/adr/0018-full-send-merges-a-two-way-door-alone.md)) |
| `full-stop` | Runs the full autonomous loop and stops with the PR ready for you to merge |
| `home-repo` | Sets up an optional shared Home Repo when a team works across many repositories |

## Agents & optional hooks

- **`agents/`** — Subagent role definitions (such as the Implementer and the Reviewer) designed to keep context windows clean and enforce separation between writing code and applying Standards.
- **`hooks/`** — Optional pre-tool-use guard hooks (with tests in `hooks/pre-tool-use.test.py`) that intercept shell commands before execution and block unsafe or bypassed steps.

## Credits

MarsAI builds on generous open-source work from the community — see [NOTICE](NOTICE) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for full attributions and licences:

- **Matt Pocock's skills** (`mattpocock/skills`, MIT) — foundation of the development flow and core skills
- **Ring** (`LerianStudio/ring`, Apache 2.0) — original starting point adapted into MarsAI
- **pstack** by Lauren Tan (MIT) — inspiration for `marsai-mode` and source of `in-your-own-words`
- **tstack** by Theo Browne (MIT) — source of `sol-loop`, `full-send`, and `full-stop`
- **Diagram Design** by Cathryn Lavery (MIT) — source of `marsai-diagram`

## License

Licensed under the [MIT License](LICENSE). Copyright (c) 2026 V4 Company. See [NOTICE](NOTICE) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for upstream credits and licenses.
