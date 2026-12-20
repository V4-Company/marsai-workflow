---
status: superseded
date: 2026-10-10
deciders: [Guilherme Lippert]
superseded_by: ADR-0014
---

# Validation uses the smallest safe environment

> Updated: replaced by [ADR 0014](0014-a-demo-prefers-real-use-behind-a-flag.md), which unifies `demo` into `prototype` and makes an **ultra-realistic disposable prototype outside production code** the default, keeping a narrow behind-a-flag production experiment as the explicit exception when the core risk is real production data, latency, or AI/algorithm behavior. The safeguards of a production experiment below remain in force whenever that exception is used. The filename is kept stable for existing links.

Amends the environment restriction of [ADR 0010](0010-a-feature-proves-its-value-in-a-demo.md); retains its two phases and seven gates.

## Decision

Validate value before full technical refinement. When an experiment does need real production exposure (the narrow exception in [ADR 0014](0014-a-demo-prefers-real-use-behind-a-flag.md)), it requires the owner's explicit approval, a feature flag off for other users, a restricted audience, protected data, an agreed rollback and the safety checks required for that exposure. Production writes need explicit approval. A successful experiment still goes through the spec and hardening before general release.

## Context

ADR 0010 originally prohibited every production experiment. Some hypotheses — real data distributions, production latency, or AI/algorithm behavior — can only be tested honestly with real data behind a flag.

## Accepted trade-off

A production experiment requires more preparation than a standalone prototype. Reserve it for cases where real data or runtime exposure is necessary to answer the value question; keep the broader architecture and refinement work after validation.

## How to apply

When the narrow behind-a-flag exception of [ADR 0014](0014-a-demo-prefers-real-use-behind-a-flag.md) applies, `prototype` agrees the environment and boundaries with the owner. The issue records the audience, data safeguards, approval and rollback alongside the feedback and decision. `to-spec` then specifies the clean v1 and plans its general release.
