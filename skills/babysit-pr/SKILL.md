---
name: babysit-pr
description: "Follows a pull request through CI, automated PR review bots (such as CodeRabbit, Greptile, or a custom review bot) and the comments, until it is ready, blocked or obsolete. Use when someone asks to monitor, follow or look after a PR."
---

# Babysit PR

Follow the PR until it is ready, blocked, obsolete or waiting for a decision from the person.

## Protect the original goal

Before acting, identify the goal of the PR from the title, the description, the ticket and the diff, and keep it. A review suggestion is actionable only when it fixes a real problem inside that goal, or is needed for the change to work safely. Unrelated refactoring, opportunistic clean-up, a new feature and speculative protection go to another PR.

## What you do

- Read the PR, the code, the reviews, the checks and the related changes.
- Fix a valid finding that is in scope, fix a CI failure and push.
- Reply to the comments and resolve them after fixing or after rejecting in writing.
- Merge, close and rebase only with explicit authorisation. A "full send" from the person authorises the rebase and the merge (ADR 0018).

When you start, record: repository, PR number, current commit, goal, ticket, required checks, required approvals, who reads the PR and the state of automated review bots.

## Loop

Use the harness's PR monitoring tool, if there is one. Without it, query the PR at regular intervals.

After each push, the new commit is the new baseline: act only on reviews, comments and checks created after it. What came before is context.

With nothing new, stay quiet.

## Review findings

For each finding, from a bot or from a person:

1. Check it against the current code and against the goal of the PR.
2. Classify it: valid, false positive, already fixed or out of scope.
3. Fix what is valid and in scope.
4. Reject a false positive with a short reason, in writing.
5. Explain what is out of scope and suggest another PR when that makes sense.
6. Wait for the next review after the push.

When replying on the person's behalf:

```text
[MODEL] REPLYING ON BEHALF OF THE USER

[the reply]
```

## A comment from a person calls for a retro

When a human reviewer points out something the automated review should have caught, or repeats a comment that already appeared in another PR, suggest `/retro` for this PR when you report. That is how the same comment stops coming back.

## Automated review bots

Automated PR review bots (such as CodeRabbit, Greptile, or a custom review bot) are advisory unless configured as a required check, not a merge blocker by themselves.

For the latest bot reviews on the latest commit, record the findings and triage each one with the same process as above (valid, false positive, already fixed or out of scope). When a bot posts a numeric score (for example, a 1-to-5 rubric across dimensions like `correctness`, `security`, `tests`, `nil_safety`, `blast_radius` and `maintainability`), record the score and any findings driving it. A top score says that bot found no problem in that review, but it does not override a failing required check, an open valid finding, a missing approval, the human review or a newer push not yet reviewed.

## CI

- Separate required checks from optional and skipped ones.
- Static analysis quality gates in CI (such as SonarQube), when configured, block through the quality gate. Treat them as a required check: read what was flagged in the job log or in the PR comment and fix it within scope.
- A failing required check blocks the PR.
- Separate a failure of the repository from infrastructure instability. Re-run only when it is safe and allowed.

## Changes on `main`

If the branch has fallen behind or may conflict, state the impact and ask before the rebase. After an authorised rebase, start again from the new commit.

## Obsolete PR

If another PR makes this one obsolete, stop, say which one replaces it and why, and ask before closing.

## When to stop

- **Ready**: required checks green on the latest commit, no open valid finding, the required approvals, the PR read by a person (someone from the refinement session, when the delivery had one; ADR 0016), and automated review bots passing with no blocking finding. Say it is ready. The merge is the person's, except under a "full send" on a two-way door, where `full-send` merges once its gate passes (ADR 0018).
- **Blocked**: a failure, a missing approval, an ambiguity or a decision only the person makes.
- **Obsolete** or replaced.
