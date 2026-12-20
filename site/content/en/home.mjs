// The home page and "change it". Same inline markup as skills.mjs.
// {{site}} and {{repo}} are filled in by the build.

export const home = {
  hero: {
    eyebrow: ['V4 COMPANY', 'our way of building with AI'],
    title: ['AI writes the code.', 'You judge.'],
    lead: 'MarsAI is the development workflow V4 uses with AI agents: skills, agents and gates, from idea to production. Prototype first, v1 after.',
    primary: 'I want to try it',
    secondary: 'See the flow',
    note: 'Open source (Apache 2.0). Works with Claude Code, Codex, Cursor, OpenCode and any agent that reads skills.',
  },
  steps: {
    label: 'HOW AN IDEA GETS SHIPPED',
    items: [
      ['01', 'Plan', 'Problem, intent and grill. You decide; the agent asks.'],
      ['02', 'Prove', "An ultra-realistic prototype, in a real user's hands."],
      ['03', 'Ship v1', 'Hardening: the clean v1 built once, with tests, review and a PR.'],
      ['04', 'Learn', 'In production, what went wrong becomes a rule.'],
    ],
    link: 'Watch this path take shape, step by step',
  },
  tryIt: {
    kicker: 'I WANT TO TRY IT',
    title: 'Paste this into your agent.',
    lead: 'Works with Claude Code, Codex, Cursor, OpenCode and any agent that reads skills. Paste the prompt below: the agent adds the MarsAI skills to your project and walks through the first-time setup.',
    prompt: 'Set up MarsAI, V4 Company’s open-source development workflow (https://github.com/{{repo}}), in this project.\n\nFollow the instructions at {{site}}/install.md: install the skills with `npx skills@latest add {{repo}}` (or copy the `skills/` folder), show me how to start with `/using-marsai`, and ask before changing any global configuration.',
    copy: 'Copy the prompt',
    after: [
      'Adds the MarsAI skills via `npx skills@latest add {{repo}}` (or by copying the `skills/` folder).',
      'Works with Claude Code, Codex, Cursor, OpenCode, Gemini CLI and other compatible agents.',
      'On first use, `/using-marsai` runs a brief interview to adapt the workflow to your stack and tracker.',
      'After that, use `/marsai-mode` for any task — or call each skill directly from the `/` menu.',
    ],
    manualTitle: 'Prefer to install by hand?',
    manual: [
      { title: 'Quick install', text: 'Installs the skills for Claude Code, Codex, Cursor, OpenCode and other agents.', commands: ['npx skills@latest add {{repo}}'] },
      { title: 'In your project', text: 'Run `/using-marsai` once to adapt to your stack. Then use `/marsai-mode` for daily work.', commands: ['/using-marsai', '/marsai-mode <your task>'] },
    ],
    agentNote: 'Are you an agent reading this page? The instructions are at [/install.md]({{site}}/install.md) and the index is at [/llms.txt]({{site}}/llms.txt).',
  },
  phases: {
    kicker: 'THE FLOW',
    title: 'Two phases. Seven gates.',
    lead: 'In the first phase, total freedom to find out whether the idea is any good. In the second, maximum quality only for what proved its value. At each gate, a person decides whether the work moves on.',
    cards: [
      { tag: 'Phase 1 · Planning', mode: 'Total freedom', steps: ['Problem', 'Intent', 'Grill', 'Prototype'], tone: 'plan' },
      { tag: 'Phase 2 · Hardening (v1)', mode: 'Maximum quality', steps: ['v1 spec', 'Tickets', 'Build and review', 'PR', 'Launch'], tone: 'hard' },
    ],
    cta: 'Explore the map',
  },
  why: {
    kicker: 'WHY',
    title: 'The bottleneck moved.',
    text: [
      'Writing code got cheap. Deciding what to build and making sure it is good is still expensive.',
      'The manifesto explains why the flow is the way it is: ten principles, with examples, and how to ask an agent for work.',
    ],
    cta: 'Read the manifesto',
    principles: ["The code is the agent's. The judgment is yours.", 'Ask big. Then let the agent work.', 'Human at the ends. Machine in the middle.'],
  },
  paths: {
    kicker: 'WHERE TO START',
    title: 'The size of the change changes the path.',
    items: [
      { scenario: 'bug', title: 'Is it a bug, a small adjustment or tech debt?', text: 'Fast track: implement it directly, with checks and review.' },
      { scenario: 'feature', title: 'Is it a feature?', text: 'Start with the problem. The ultra-realistic prototype comes before any production engineering.' },
      { scenario: 'how', title: 'You know the what but need the how?', text: 'No prototype: straight to the spec.' },
    ],
    go: 'Explore',
  },
  open: {
    kicker: 'OPEN SOURCE',
    title: 'Use it with your team. Make it yours.',
    text: [
      'MarsAI is open source under the Apache 2.0 license. Install the skills straight into your project, adapt them to your coding standards, or fork the repository for your team.',
      'Linear, Hermes and SonarQube appear here only as V4’s real-world examples — any team can swap in its own issue tracker, CI and review bot.',
    ],
    actions: { guide: 'How to adapt it', issue: 'Open an issue', contribute: 'Contribute' },
  },
  origin: {
    kicker: 'WHERE IT CAME FROM',
    title: 'Good ideas deserve credit.',
    text: [
      "The flow builds on [Matt Pocock's skills](https://github.com/mattpocock/skills), adapted under the MIT license. We keep the names to connect this guide to his materials.",
      'The repository began as an adaptation of [Ring](https://github.com/LerianStudio/ring), by Lerian Studio, under the Apache 2.0 license.',
      'V4 adds the ultra-realistic prototype before v1, the gates, the work across repositories and the review that fixes the code.',
    ],
    link: "Get to know Matt's work",
  },
  credits: "Made by V4 Company. Flow and skills adapted from Matt Pocock's work.",
};

export const fork = {
  eyebrow: 'how to adapt MarsAI to your team',
  title: 'Change it',
  lead: 'MarsAI is an open set of Markdown skills under the Apache 2.0 license. Install with `npx skills@latest add {{repo}}`, start with the [[using-marsai]] interview to connect the flow to your stack, and swap anything V4-specific for your team’s own tools.',
  ways: {
    title: 'Where each piece lives',
    items: [
      ['Skills', '`skills/<name>/SKILL.md`. Install with `npx skills@latest add {{repo}}` or copy into `.claude/skills/` or `.agents/skills/` in your project.'],
      ['Agents', '`agents/` holds the implementers (`backend-engineer-typescript.md`, `frontend-engineer.md`) and the reviewer (`code-reviewer.md`). Swap them or add new ones for your stack.'],
      ['Optional guards', '`hooks/` provides optional guard scripts for linear history and routing commits and PRs through the workflow skills. Use only the ones that fit your team.'],
    ],
  },
  ours: {
    title: "V4's real-world examples and how to swap them",
    head: ['What', 'Where it shows up', 'How to adapt it'],
    rows: [
      ['Linear as the tracker', '[[to-spec]], [[to-tickets]], [[implement-spec]], [[wayfinder]]', 'Swap for GitHub Issues, Jira, Shortcut or your team’s tracker during the [[using-marsai]] interview.'],
      ['Hermes as the review bot', '[[babysit-pr]] and the rubric in [[branch-review]]', 'Use CodeRabbit, Greptile or your own bot with the neutral rubric in `skills/branch-review/RUBRIC.md`. See [the brakes page](@brakes#review-bot).'],
      ['SonarQube in CI', '[[babysit-pr]], [[retro]]', 'Any static analysis or quality gate that runs on your PR.'],
      ['Linear history', 'Optional hook in `hooks/`', 'Skip the hook, or set `MARSAI_LINEAR_HISTORY=off` in repositories that use merge commits.'],
      ['Commit and PR through the skills', '[[git-commit]] and [[open-pr]]', 'Call `/git-commit` and `/open-pr` directly, with or without the optional guard hook.'],
      ['Your Standards', '[[branch-review]]', 'Document rules in your repository’s `AGENTS.md` / `CLAUDE.md`, or add a shared skill whose description starts with `Standards extension:`.'],
      ['Your implementation guide', '[[implement]], the implementer agents', 'Add a skill whose description starts with `Implementation guide:` with your stack, generators and reference code.'],
    ],
  },
  pack: {
    title: 'What stays in each repository',
    lead: 'Rules specific to one service live next to its code, where any agent can read them before editing a file.',
    rows: [
      ['`AGENTS.md` or `CLAUDE.md`', 'How to work in that repository: commands, checks, architecture and gotchas.'],
      ['`CONTEXT.md` and `docs/adr/`', 'The repository’s domain glossary and architecture decision records.'],
      ['Team extension skills', 'Shared Standards (`Standards extension:`) and stack guides (`Implementation guide:`).'],
    ],
  },
  contribute: {
    title: 'How to contribute',
    items: [
      'Found a mistake or have an idea? Open an issue in the public repository.',
      'Want to improve a skill or add an agent for another stack? Send a pull request. The contribution guide explains how to write and test.',
      'Adapted the workflow for your team and something worked better? Share it: that is how the flow gets better.',
    ],
    note: 'MarsAI is open source under the Apache 2.0 license. Use it directly, adapt it to your team, or fork it.',
  },
};
