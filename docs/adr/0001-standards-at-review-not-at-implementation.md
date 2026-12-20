---
status: accepted
date: 2026-10-06
deciders: [Guilherme Lippert]
---

# Standards are applied at review, not at implementation

## Decision

The Implementer only makes the code work: it explores, writes and debugs. The Reviewer, which receives a finished diff and has context to spare, reads the Standards in full and fixes the diff.

## Context

Earlier setups loaded a 3,000-line language standard file into the Implementer before writing code, while the Reviewer did not read that file. Whoever explores, writes and debugs already has a crowded context window, and too many rules there make the result worse.

There was also a reliability defect when Standards were fetched over the network from a private URL that unauthenticated agent fetch tools could not read. The most emphasised step of the old design could silently fail.

## Accepted trade-off

The code that comes out of the Implementer may violate a Standard. That is expected and is fixed at review, so implementing without reviewing is no longer a valid path.

## Rejected alternative

Keep the Standards in both places. When each new rule goes into the Standards, into the Implementer's list of prohibitions and into an automated PR review bot, there are three copies to keep in sync.

## How to apply

- A rule about how code should be written goes into the Standards, never into an Implementer's prompt.
- A mechanical rule (a syntax pattern, a forbidden API, an import format) does not go into the Standards: it becomes a Check.
- The Reviewer reads the Standards from disk, from the repository or an optional team pack.
- In backend services, the shape of the code can come from a project generator and reference code in the repository or team pack. That lets the Implementer get the structure right without reading the Standards: it comes out right because it was generated, not because a rule was read.
