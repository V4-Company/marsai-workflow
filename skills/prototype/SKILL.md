---
name: prototype
description: "Builds a disposable prototype outside production code to settle a design question during a grill (a rule, screen, or event flow) or to close Phase 1 with an ultra-realistic interactive prototype validated by a real user before building the clean v1 (gate G3). Includes a narrow behind-a-flag exception when the core risk is real production data, latency, or AI behavior."
argument-hint: "[issue identifier, or what to prototype]"
---

# Prototype

A prototype is **disposable code that answers a question before production engineering**. It serves two roles in Phase 1:

1. **Quick design spike (during a grill)**: settles one concrete design question — a business rule or state machine ([LOGIC.md](LOGIC.md)), screen options ([UI.md](UI.md)), or a cross-service event flow ([FLOW.md](FLOW.md)).
2. **Ultra-realistic interactive prototype (closing Phase 1, gate G3)**: validates the whole feature's value, UX, and business rules with a real user outside production code before `to-spec` designs and builds the clean v1 once.

A feature goes through a Phase 1 prototype. These do not:

| The work is | Go to |
| --- | --- |
| A bug, a small adjustment, refactor, or tech debt | `implement` |
| A feature whose only open question is how to build it | `to-spec` |

---

## Mode 1: Quick design spike (inside a grill)

Identify the question from the request, from the surrounding code, or by asking:

- **"Is this rule or this state model right?"** → [LOGIC.md](LOGIC.md). A single HTML file, with free buttons and guided scripts, that pushes the rule through the cases that are hard to imagine on paper and that someone from product can click through alone.
- **"What should this screen look like?"** → [UI.md](UI.md). Several radically different versions on the same route, built with the repository's component library, switchable through a URL parameter.
- **"What happens between the services when an event arrives twice, out of order, or the provider fails?"** → [FLOW.md](FLOW.md). A single HTML file in which each service is an actor and each event is a message that you deliver, repeat, hold or drop.

If the question is ambiguous and the person is not around, choose based on the surrounding code (aggregate or use case → logic; page or component → screen; event handler → flow) and write the assumption at the top of the prototype.

### Rules for quick spikes

1. **Disposable from day one, and it looks disposable.** Keep it in its own folder or with `prototype` in the file or route name, never on `main`.
2. **Trivial to run.** A logic or flow spike is an HTML file that opens with a double click; a screen spike starts with the project's dev command.
3. **No persistence.** State lives in memory. If the question is about a database, use a scratch database named clearly as disposable.
4. **No polish.** No tests, no error handling beyond what it takes to run, no abstraction. The goal is to learn fast.
5. **State in view.** After each action, show the full state that matters, so the person sees what changed.
6. **Keep the answer and the spike.** Record the validated decision in the spec (or in an ADR, if it is hard to undo). Store the spike on a `prototype/<name>` branch or linked artifact outside `main`, and return the answer through `handoff` when it came from a handoff.

---

## Mode 2: Ultra-realistic interactive prototype (closing Phase 1, gate G3)

An ultra-realistic prototype feels real to the user — clickable flows, realistic mock data, real domain copy and edge states — while staying **100% disposable and outside production code**. Built in minutes to hours (and at most a couple of days for larger flows), it lets a real user test value, UX, and business rules before any production architecture is written. Once validated, it becomes a living behavioral reference so Phase 2 (hardening) builds the **clean v1 once** instead of patching dirty code into production (ADR 0014).

### 1. Start from the grill

Read the grill summary and the issue. The prototype needs four things from them:

- the **intent**: the problem, the expected result, how success is measured and what is out of scope;
- the **business rules** that are already settled;
- the **hypotheses** the prototype exists to test;
- **who will use it**, by name or role.

What is missing goes back to `grill-with-docs`, limited to those points.

Done when you can say, in one line each, what the prototype tests, who uses it and what counts as success.

### 2. Size it

An ultra-realistic prototype takes minutes to hours — up to a couple of days for a multi-step flow. If it does not fit, the problem is too big for one round: show the person two or three smaller prototypes that each test one hypothesis, and let them choose.

### 3. Build it outside production code

Build the prototype in a standalone folder or disposable `prototype/<name>` branch outside production code — never on `main`, and never wired to merge into production.

- **Real on the outside, disposable on the inside.** Use realistic mock data, real domain language from `CONTEXT.md`, and complete interactive paths for every hypothesis in step 1 (including realistic empty, loading, and error states where they affect the user's decision).
- **Speed over ceremony.** The Standards, tests, and review belong to hardening when building the clean v1; skip them here unless a quick check makes you faster.

#### Narrow exception: real production data, latency, or AI behavior

When the core risk is **real production data, latency, or AI/algorithm behavior** rather than UX or flow — so mocked data cannot honestly answer the hypothesis — validate with a **narrow behind-a-flag experiment with real data** instead (ADR 0014):

- The owner explicitly approves the deployment, the restricted audience, the data boundaries, and the rollback.
- The feature flag stays off for everyone else, and the safety checks that exposure requires run before deploying.
- Record in the issue why an outside-production prototype could not answer the risk. General release still waits for hardening.

#### Safety rules (both default and exception)

1. Disposable prototype code never merges into `main`.
2. Production writes happen only inside an approved behind-a-flag exception with an agreed rollback.
3. Real customer data never leaves a controlled environment; standalone prototypes use synthetic mock data only.
4. No secret or credential goes into the prototype or its repository.

Done when the prototype runs from end to end and you have clicked through every hypothesis yourself.

### 4. Put it in front of the user

Seeing a prototype is not using it. Give the person what they need to hand it to the user from step 1:

- where it runs and how to open it;
- a short script: what to try, one item per hypothesis;
- a video or GIF of the main path, for whoever was not there.

Then wait. This step is the person's, and the answer comes from real use.

### 5. Record the verdict (gate G3)

Write in the issue: where the prototype runs (and whether it was a disposable prototype or the narrow behind-a-flag exception, with the reason if the exception was used), the link or `prototype/<name>` branch, the video or GIF, what the user did and said, and the verdict. The verdict is the person's, with whoever asked for the feature:

| The prototype | Next |
| --- | --- |
| Fulfills the intent | `/to-spec`, using the prototype as a living behavioral reference to design and build the clean v1 |
| Is close | Another round of `/prototype`, with the feedback as the new hypotheses |
| Raised something the grill did not settle | Back to `/grill-with-docs` with what the user showed, and then another prototype |
| Does not fulfill it | Drop the idea, and record why |

Only the first row moves to hardening.

Done when the issue holds the verdict and the evidence behind it.
