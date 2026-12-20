---
name: home-repo
description: "Sets up and keeps a team's Home Repo: the one repository where every agent session starts, holding the shared steering files, docs and tools, with a pointer to each of the team's other repositories. Use when a team whose work spans several repositories has no Home Repo yet, when the same skills or agent instructions are copied across repositories, when someone asks for a home repo, or to add a repository, an area, a wiki page or a tool to one."
---

# Home repo

A Home Repo is one repository that holds what the team shares (the steering files, the docs, a wiki and the tools) and a navigation pointer to each of the team's other repositories. Every agent session starts there, so every session has the same setup and the whole picture, and one session can change several repositories. The code stays where it is: each repository keeps its history, checks, issues and pull requests.

The pattern and its setup prompt are Matt Pocock's, in [The Home Repo Pattern](https://www.aihero.dev/the-home-repo-pattern) on AI Hero. This skill follows his four steps and adds what a team that uses MarsAI needs: activity measured from merged pull requests, a fifth bucket for what is personal, the team's skills and Standards inside the home, where every session started there loads them with no install, worktrees kept beside the clones, and settings that give every session the same guards. The layout is in [LAYOUT.md](LAYOUT.md).

## How you work

- Look up every fact yourself (the file system, `git`, `gh`), with subagents for the wide searches. Bring the person only decisions.
- Put the decisions in rounds, in the format of `grill-with-docs`: numbered, each with your recommendation, worded so that "yes" accepts it. A question that depends on one still open waits for the next round.
- Until the person approves the plan in step 3, only read.
- Secrets stay where they are: `.env` and other secret files stay unread, and no value that looks like a credential goes into your notes.

## 1. Inventory the repositories

Find every repository the team works in: the clones on disk and, for a team, those of its organisation (`gh repo list <org> --limit 1000`). For each, record its path, remote, visibility, default branch and activity: the pull requests merged in the last 30 days and by how many people (`gh search prs --owner <org> --merged-at <from>..<to>`, in windows small enough to stay under the search's 1,000 results; leave bots out). Activity is a better sign than the last push, which bots and archived repositories distort.

In the first round, ask:

- which repositories the home points at (recommend those with merged pull requests in the last 30 days, and the libraries and infrastructure they depend on);
- where it lives (recommend a new private repository beside the others; an existing repository fits when it already holds the team's shared material, such as the repository its skills come from, and its entry file then becomes about the team's work);
- whether it is one person's or the team's;
- which file the team's harnesses load at session start: AGENTS.md, CLAUDE.md or both (recommend what the repositories already use).

Done when every repository found is marked in or out and the other three questions are answered.

## 2. Inventory the shared material

Across the chosen repositories and the user folders (`~/.claude/skills`, `~/.codex`), list every skill (a folder with a `SKILL.md`), every AGENTS.md and CLAUDE.md, every rules folder (`.claude/rules`, `.cursor/rules`), every settings file that carries hooks or permissions, and every doc written for agents: Standards, glossaries, ADRs. Compare by content, not by name: the GitHub tree API gives each file's blob sha, and two equal shas are the same file.

Sort each item into one bucket:

- **shared**: true across repositories;
- **duplicate**: the same item in several places; compare the copies and mark the newest;
- **repo-specific**: about one repository's code, commands or domain;
- **installed**: from a published plugin marketplace the team does not maintain;
- **personal**: how one person works; it stays in their user folder.

Done when every item sits in exactly one bucket.

## 3. Agree the plan

Show a table of every item, where it is now, its bucket and its destination:

- **shared and duplicate**: one copy, the newest, in the home. A skill, an agent or a hook goes into the home's `.claude/`, a Standard or an implementation guide into its shared docs, so that every session started there has them with no install; a rule a reviewer applies is a Standard (ADR 0001). A steering file, a doc or a tool goes to the home too.
- **repo-specific**: stays in its repository.
- **installed and personal**: stay where they are.

Under the table, show the home's entry file: a short intro, how a session reaches the repositories (the conventions in [LAYOUT.md](LAYOUT.md)), and an "Other repositories" section with one pointer per repository. Past about 20 repositories, group the pointers into one file per area of the business and point at those files instead.

Settle what is still open in further rounds. Done when the person approves the table and the entry file.

## 4. Apply the plan

1. Create the home, or its part inside the repository chosen in step 1, with the layout of [LAYOUT.md](LAYOUT.md): the entry file, the pointer files (written by hand at first), the settings that carry the guards in every session, and a check in CI that every pointer and link resolves.
2. Copy each shared item to its destination, keeping skill folders whole. What lives in the home needs no version: people receive it with `git pull`.
3. In each repository that had a copy, on a new branch, remove the copies that moved, in one pull request per repository linked to the home's. Repo-specific material stays.
4. Commit in the home and open its pull request with `open-pr`. Pushing the branches of the other repositories is the person's call.

Done when every row of the table is applied, or listed as skipped with its reason. Report each row's outcome and the branches you created in each repository.

## Keeping it alive

- **A new repository** gets its pointer in the file of its area: what it is, its path, where to clone it from, and a hint when it needs one ("its ADRs live in `docs/decisions/`").
- **What a session learns** goes where it is true: about one repository, into that repository; across repositories, into the home's wiki; a skill or Standard everyone uses, into the home's `.claude/` or its Standards.
- **What can be measured is refreshed by a tool**, on a schedule: status, activity, which repositories have agent docs. The person decides the rest.
- **A finding that repeats across repositories** becomes a line in the home, a check or a Standard, through `retro`.

## For a team

- Everyone starts sessions in the home: for a team, it is the thing everyone shares. Each person keeps their own preferences in their user folder.
- A session started in the home does not load what the repositories it reaches hold for agents; [LAYOUT.md](LAYOUT.md) says what carries their instructions and guards instead.
- Each area owns its pointer file and its wiki pages, and changes them by pull request, like code.
- The entry file is about the team's work. When the home is also the repository of something the team maintains, such as its development flow, the rules for changing that go into a doc the entry file points at: a session that reads maintenance rules first takes every request for a change to the tool.
- When the team can have a monorepo, it does not need a home. The home is for when it cannot: public and private repositories side by side, or a team that will not move.
