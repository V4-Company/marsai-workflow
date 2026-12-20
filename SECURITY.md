# Security

## Reporting a vulnerability

Report a security issue in private through GitHub: on the `V4-Company/marsai-workflow` repository page, open **Security**, then **Report a vulnerability**. Please do not open a public issue for security reports.

Include what you found, how to reproduce it and its potential impact. The maintainers will review and respond to every report.

## What is in scope

- The optional guard hooks in `hooks/`.
- Any skill in `skills/` or agent definition in `agents/` whose instructions could lead an agent to leak a secret, run a destructive action without confirmation, or execute untrusted text that should be treated as data.
- The documentation site build and scripts in `site/` and `scripts/`.

## Security model

MarsAI consists of Markdown instructions read by your coding agent, plus optional guard hooks that inspect shell commands before execution and can only deny them.

The skills instruct the agent to ask before irreversible actions and never to write secrets into files, commits or handoffs. Instructions are not a sandbox: the permissions, sandboxing and approval rules of your coding agent remain what enforces security on your machine.
