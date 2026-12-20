---
status: accepted
date: 2026-10-06
deciders: [Guilherme Lippert]
---

# The flow starts from Matt Pocock's skills, copied and adapted

## Decision

MarsAI's development flow follows Matt Pocock's design (`grill-with-docs`, `handoff`, `prototype`, `to-spec`, `to-tickets`, `implement-spec`, `implement`, `code-review` adapted as `branch-review`, `retro`). The skills are copied into MarsAI and adapted to this flow: issue-tracker specs, work across several repositories, team standards and the ADR format.

## Accepted trade-off

Improvements he publishes do not arrive on their own: bringing one in is an explicit decision, by pull request.

## Rejected alternative

Ask users to install his skills alongside MarsAI as a separate package. The adaptations do not fit cleanly as an overlay, and the flow works best as a single cohesive set of skills.

## How to apply

- The copied skills keep recognizable names, so people can use his videos and documentation, and they are credited in `THIRD-PARTY-NOTICES.md` (his licence is MIT).
- All skills, agents and documents in this repository are written in English; see [ADR 0011](0011-skills-in-english-answers-in-the-persons-language.md).
- Copying does not mean keeping it unchanged: each skill is read and adjusted to the flow.
