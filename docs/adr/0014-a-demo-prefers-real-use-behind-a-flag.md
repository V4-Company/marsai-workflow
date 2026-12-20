---
status: accepted
date: 2026-10-13
deciders: [Guilherme Lippert]
---

# Phase 1 proves value with an ultra-realistic disposable prototype (with a behind-a-flag exception)

> Updated: replaces the earlier "demo behind a flag first" rule and unifies `demo` into `prototype`. The safeguards of a production experiment ([ADR 0013](0013-demos-use-the-smallest-safe-environment.md)), the two phases and the seven gates stay. The filename is kept stable for existing links.

## Decision

Phase 1 ("Planning — total freedom") ends in an **ultra-realistic interactive prototype outside production code** (`prototype`):

1. **Default — Ultra-realistic disposable prototype outside production code.** Clickable, realistic mock data, real domain copy and edge states, built in minutes to hours so a real user validates value, UX, and business rules before any production engineering. It is 100% disposable and never merged into `main`. Phase 2 (hardening) treats the validated prototype as a living behavioral reference and builds the **clean v1 once** in the real codebase.
2. **Narrow exception — Behind-a-flag experiment with real data.** Use only when the core risk is **real production data, latency, or AI/algorithm behavior** rather than UX or flow, so synthetic mock data cannot honestly answer the hypothesis. It keeps every safeguard of [ADR 0013](0013-demos-use-the-smallest-safe-environment.md): owner's explicit approval, feature flag off for everyone else, restricted audience, protected data, agreed rollback, and the safety checks required for that exposure.

A prototype ends in one of four verdicts at Gate G3, and only one moves the work on: it fulfills the intent and goes to hardening (launching the clean v1). Otherwise another round is built from the feedback, the work goes back to the grill and then to another prototype, or the idea is dropped.

## Context

Building "ugly inside, real outside" demos directly inside production repositories created recurring friction at the Phase 1 → Phase 2 boundary: teams spent energy debating whether to reuse or rewrite dirty demo code, or felt pressure to ship the experimental branch straight to production.

With agents, building an ultra-realistic standalone prototype takes minutes to hours and gives high-fidelity user feedback on value, UX, and business rules with zero production debt. Keeping the clean v1 build as a single intentional pass in hardening eliminates the "two jobs / reuse vs rewrite" dilemma while leaving an explicit, safe escape hatch when real production data, latency, or AI behavior is what actually needs validation.

## Accepted trade-off

Because the default prototype lives outside production code, integration with the existing system is unproven until hardening; `to-spec` names system fit explicitly as a risk and reads the real codebase down to the program design before building v1. The narrow behind-a-flag exception costs more preparation (approval, restricted audience, protected data, rollback, safety checks), so it is reserved for hypotheses that genuinely require real data or runtime behavior. Worth revisiting if behind-a-flag experiments start reaching everyone before hardening or if disposable prototypes routinely skip real-user testing.

## How to apply

- `prototype` covers both quick throwaway design spikes during a grill (rule, screen, event flow) and Phase 1's closing ultra-realistic interactive prototype (gate G3).
- By default, `prototype` builds outside production code with realistic synthetic mock data and never mixes secrets or real customer data outside controlled environments.
- When the narrow behind-a-flag exception is used, `prototype` records on the issue why a standalone prototype could not answer the risk, along with the owner's approval, restricted audience, data safeguards, and rollback plan.
- `to-spec` uses the validated prototype as a living behavioral reference to design and build the clean v1 once, naming integration with the existing system in the risks. Only when the behind-a-flag exception ran inside the codebase does it note what is replaced versus kept.
- Gate G3 records the user's feedback and the verdict on the issue.
