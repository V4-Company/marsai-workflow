# The layout of a Home Repo

What a Home Repo holds and the conventions that let every session, on every machine, reach the same repositories the same way. Use the names the team prefers; keep the conventions.

## What it holds

| Path | What it holds |
| --- | --- |
| `AGENTS.md`, and `CLAUDE.md` holding `@AGENTS.md` | The entry file: what the home is, how a piece of work goes, how a session reaches a repository, where what is learned goes, and the "Other repositories" section. Both are real files: a symbolic link checks out on Windows as a plain file holding the target's name |
| `repos/<area>.md` | One pointer per repository of an area, once the home points at more than about 20 |
| `catalog/repos.json` | The facts behind the pointers, one entry per repository: area, what it is, status, activity, agent docs. The pointer files are rendered from it |
| `wiki/` | What the team learned about its systems: one page per area and per service, the pages that cross them (events, front ends, delivery) and a log |
| `tools/` | The command line the agent and the people use: where a repository is, clone it, open a worktree, search the wiki, list open pull requests, refresh the catalog, check |
| `.claude/skills/`, `.claude/agents/`, `.claude/commands/`, `.claude/hooks/` | The team's skills, agents, commands and hooks. Every session started here loads them, with no install and no version. Codex and OpenCode read `.agents/skills`: link it to `.claude/skills` on each machine |
| `standards/` | The team's Standards and reference code, which its review skill reads |
| `.claude/settings.json` | The guards and permissions every session started here gets |
| `.codex/`, `.mcp.json` | What Codex reads besides the skills (agents, guards, MCP servers), and the MCP servers for Claude Code |

When the home is also the repository of something the team maintains, such as its development flow, the entry file stays about the team's work and points at a separate doc for changing it.

## A pointer

One line per repository, naming it, saying what it is, where it lives and where to clone it from, with a hint when it needs one:

```md
- **payments-api** (payments: links, webhooks, refunds): `<root>/payments-api`. If it is missing, clone `acme/payments-api` there. Read its AGENTS.md before changing it. Its ADRs live in `docs/decisions/`.
```

Past about 20 repositories the entry file points at one file per area of the business, and each area file lists its repositories. Past a few hundred, the shared skills may have so many consumers that a published plugin marketplace carries them better than one home.

## Where the clones and worktrees live

- **`<root>`** is the folder that holds the home's main checkout. Every pointer path starts there, so the pointers read the same on every machine. Compute it from `git rev-parse --git-common-dir`, not from the current folder, so it is right from any worktree of the home, including the ones a harness creates per thread.
- **One clone per repository**, at `<root>/<name>`. When the path exists, the session works there; when it is missing, it clones it there, with that path as the target. A clone that already exists elsewhere is linked into `<root>` instead of cloned again.
- **One worktree per piece of work**, a worktree of that clone at `<root>/.worktrees/<name>/<branch>`, created from the up-to-date default branch. It sits beside the clone, not inside its folder, so the clone's status stays clean; several agents can work in one repository at once, and the main clone stays on its default branch.

## What a session started here loads

The harness loads the home's own files and settings, not those of the repositories the session reaches:

- **Instructions**: the entry file tells the agent to read a repository's AGENTS.md or CLAUDE.md before changing it.
- **Guards**: a permission or a hook a repository's settings hold does not run from the home. The ones everyone needs go into the home's settings and `.claude/hooks/`, which run in every session started there, in whatever repository it works.
- **Access**: the clones sit outside the home's folder. In Claude Code, `permissions.additionalDirectories` in each person's `.claude/settings.local.json` (not versioned) lets the session read and edit them; in Codex, `--add-dir`.

## Settings that give everyone the same setup

The skills, agents and commands in `.claude/` load with no entry in the settings. The home's `.claude/settings.json` wires the guards and the permissions for every session started there:

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash", "hooks": [{ "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/.claude/hooks/pre-tool-use.py\"" }] }
    ]
  },
  "permissions": { "deny": ["Bash(terraform apply:*)"] }
}
```

Codex reads the skills from `.agents/skills`, a link to `.claude/skills` made on each machine; the agents from `.codex/agents/`; and the same guards from `.codex/hooks.json`, once the person trusts the folder and approves them with `/hooks`. MCP servers go in `.mcp.json` for Claude Code and `.codex/config.toml` for Codex.

## The catalog and the wiki

- **Start with pointer files written by hand.** When they outgrow that, keep the facts in a catalog and let a small tool render the pointer files and the generated block at the top of each wiki page from it, with a check in CI that fails when they drift. Facts a machine can measure (status, activity, which agent docs exist) are refreshed by the tool; the curated fields (area, what it is, the hint) are edited by hand.
- **A wiki page has two parts**: the generated block, and the notes below it, where the team writes what an agent would trip on. Each claim says where it came from: read in the code, seen in production, or inferred.
- **A log** keeps one line per change, newest first.

## In CI

- On every pull request to the home: the catalog is valid, the rendered files match it and every link resolves.
- In a software factory, the home goes into the sandbox, and the agent clones the repositories it needs from the pointers.
