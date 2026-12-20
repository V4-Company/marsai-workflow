---
status: accepted
date: 2026-10-06
deciders: [Guilherme Lippert]
---

# Skills and agents are written without a commanding tone

## Decision

Skills and agents are written with short, affirmative instructions. Every agent answers three questions: what it does, when it stops and asks, and what it returns. The discipline that used to be in the text moves to the Brakes: Checks and the Reviewer.

## Context

An earlier version required every agent to have five sections in a commanding tone (MUST and FORBIDDEN, blocking criteria, severity calibration, resistance to pressure and a table of forbidden excuses).

- In practice, that tone added noise with no measurable improvement in compliance.
- An early version of `using-marsai` contradicted itself in the same file — saying to always delegate to an agent and, at the top, saying to delegate in three cases only.
- That same skill had a broken header and loaded with no description, yet nobody noticed a difference.
- Early skills equivalent to Matt Pocock's had close to 500 lines; his have close to 40.

## Rejected alternative

Rewrite only the files on the main path and leave the rest in the old tone. Contributors would be left with two styles and no clear rule for the next file.

## How to apply

- Follow the writing rules in `CONTRIBUTING.md` and the `writing-for-agents` skill.
- Whoever wants to restore a MUST or a table of excuses to an agent first shows that the affirmative instruction failed.
