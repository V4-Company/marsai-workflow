---
status: superseded
date: 2026-10-08
deciders: [Guilherme Lippert]
superseded_by: ADR-0014
---

# A feature proves its value in a prototype before any hardening

> Updated: `demo` has been unified into `prototype` ([ADR 0014](0014-a-demo-prefers-real-use-behind-a-flag.md)). Phase 1 now proves value with an **ultra-realistic disposable prototype outside production code** (with a narrow behind-a-flag real-data experiment only when the core risk is production data, latency, or AI/algorithm behavior), and Phase 2 (hardening) uses the validated prototype as a living behavioral reference to build the **clean v1 once**. The filename is kept stable for existing links.

## Decision

A feature goes through two phases. In the first, planning, it proves its value with a real user before any production engineering. Only what the prototype proved moves to the second phase, hardening, where the clean v1 is specified, built with tests, reviewed and shipped.

Seven gates mark the path, each with an owner and a definition of done: problem accepted (G0), intent approved (G1), ready for the prototype (G2), the prototype fulfills the intent (G3), technical plan approved (G4), pull request ready (G5), delivered for real (G6).

## Context

Previously the flow went from the grill straight to the spec, and `prototype` was an optional detour for a single design question. That put the engineering effort before the proof: the team found out at the end whether the user wanted what was built.

With agents, building an interactive prototype takes minutes to hours. What stays expensive is deciding what to build and keeping production code clean and maintainable. So the cheap, disposable artifact answers the expensive product question first.

## Accepted trade-off

The Phase 1 prototype is disposable rather than merged directly into production. Building the clean v1 once from a validated behavioral reference avoids the friction and debt of patching dirty experimental code into production.

## Rejected alternative

Keep Phase 1 validation optional and let each team decide. The path that skips the proof is the one people take under pressure, which is when the proof matters most.

## How to apply

- `prototype` covers both quick throwaway design spikes during a grill and the ultra-realistic interactive prototype that closes Phase 1 (gate G3). See [ADR 0014](0014-a-demo-prefers-real-use-behind-a-flag.md) for the environment rule and narrow behind-a-flag exception.
- `to-spec` treats the validated prototype as a living behavioral reference and specifies the clean v1 for hardening.
- The Standards and the review run in hardening, not in the disposable prototype. Safety boundaries hold in both: disposable prototype code never merges into `main`, production writes happen only in an approved behind-a-flag exception with an agreed rollback, real customer data stays inside controlled environments, and no secret goes into code.
- A bug, a small adjustment and tech debt skip the first phase and enter at `implement`. A feature whose only open question is how to build it skips Phase 1 validation and enters at `to-spec`.
- A gate is a person's decision. The automatic checks inside G5 are the Brakes.
