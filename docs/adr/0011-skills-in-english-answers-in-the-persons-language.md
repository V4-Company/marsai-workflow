---
status: accepted
date: 2026-10-08
deciders: [Guilherme Lippert]
---

# Skills are written in English and answer in the person's language

## Decision

Every skill, agent, standard and document in this repository is written in English. At run time the agent talks to the person in the language the person writes in, and writes what stays behind (spec, ticket, pull request, commit, glossary, ADR) in the language the repository already uses.

## Context

MarsAI is open source. A skill written in a single regional language can be used by an agent anywhere, but it cannot be read, reviewed or improved by most of the people who would contribute to it. Keeping all skills, agents and documentation in English avoids splitting the repository across two languages.

## Accepted trade-off

Non-English-speaking teams read the skill source in a second language. The documentation site is published in English and Brazilian Portuguese, and the agent keeps answering in the person's language, so the cost falls only on whoever edits a skill.

## Rejected alternative

Keep two copies of each skill, one per language. Two copies drift apart, and the agent would follow whichever one was loaded, so the same skill would behave differently in two places.

## How to apply

- New and changed files in `skills/`, `agents/`, `docs/` and the repository root are in English.
- `CONTEXT.md` gives each term in English and its Brazilian Portuguese equivalent, so the agent uses the established term when it speaks Portuguese.
- A skill that writes something a person reads says where the language comes from only when the default is not enough. The default is: conversation in the person's language, artifacts in the repository's language.
- The site is published in English and in Brazilian Portuguese. The skill text it shows is the English source.
