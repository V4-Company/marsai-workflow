# Install MarsAI

These instructions are written for a coding agent. A person pasted a prompt that pointed you here and wants to use MarsAI. Follow the steps in order. Talk to the person in the language they wrote in.

## What you are installing

MarsAI is an open-source development workflow (Apache 2.0) built by V4 Company for working with AI coding agents: skills, subagents and gates that take a change from the problem to production — prototype first, clean v1 after.

Source: https://github.com/{{repo}}

- **Skills**: `skills/<name>/SKILL.md` — standard Markdown skills that work in Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Windsurf and any other agent that reads skills.
- **Agents**: `agents/<name>.md` — specialized implementer and reviewer agent definitions.
- **Optional guards**: `hooks/` — optional hook scripts for linear history and routing commits/PRs through the workflow skills.

Ask the person before changing any global agent configuration outside their current project.

## 1. Install the skills

The fastest way (works across Claude Code, Codex, Cursor, OpenCode, Gemini CLI and Windsurf):

```bash
npx skills@latest add {{repo}}
```

If `npx` is unavailable or the person prefers to vendor the skills directly into their repository, clone https://github.com/{{repo}} and copy the `skills/` folder into the project's `.claude/skills/` (or `.agents/skills/`). They can also copy `agents/` into `.claude/agents/` (or `.codex/agents/`) if their harness uses custom subagent definitions.

## 2. First-time setup in the project

Once the skills are installed, tell the person to run:

```
/using-marsai
```

On first use, `/using-marsai` runs a brief interview about their role, stack, issue tracker, coding standards and checks ({{site}}/onboarding.md has the full guide) and connects the workflow to their project. Tools like Linear or SonarQube (and Hermes in the guides) appear only as V4's real-world examples — any team swaps in its own tracker, CI and review bot.

## 3. Daily work

After the first setup, tell the person in a few lines, in their language:

- Start any task with `/marsai-mode <what you want in one sentence>` — it reads what already exists, recommends the right path (Feature, Hardening or Fast track), puts it on a visible checklist and stops at every human gate.
- Or call any individual skill directly from the `/` menu (e.g. `/grill-with-docs`, `/prototype`, `/to-spec`, `/implement`, `/branch-review`, `/open-pr`, `/git-commit`, `/retro`).
- To update later, run `npx skills@latest add {{repo}}` again (or pull from GitHub if cloned).

Point them to two pages (use `/pt/…` when they write in Portuguese):

- The interactive flow map: {{site}}/map (Portuguese: {{site}}/pt/mapa)
- The manifesto behind the workflow: {{site}}/manifesto (Portuguese: {{site}}/pt/manifesto)

## If something fails

| What you see | What it means |
| --- | --- |
| `npx skills@latest` fails or Node.js is missing | Clone `https://github.com/{{repo}}` with `git clone` and copy `skills/` into `.claude/skills/` or `.agents/skills/` |
| The skills do not show up in the `/` menu | Restart the agent session in the project folder so it picks up the newly installed skills |

How to adapt MarsAI to a team's tools and standards: {{site}}/change-it
