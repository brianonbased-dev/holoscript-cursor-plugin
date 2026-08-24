---
name: board
description: >
  HoloScript framework team board (@holoscript/framework/board): task types,
  statuses, slots, artifact receipts, environment profiles. Use when the user
  is wiring a software team board in TypeScript with the framework package.
---

# Framework board

Import from `@holoscript/framework/board` (or the main package if the installed
version re-exports the same names).

This is **in-process TypeScript** for the team board types, not a hosted
“claim a task” MCP and not the live laptop board.

Typical work:

- Model tasks with status / slot role / policy fields from the board module
- Attach artifact receipts when work produces a file or command result
- Keep environment profiles honest (network, package manager, GPU) — do not
  claim a device lab the caller does not have

Read the installed `.d.ts` for exact type names. Do not freeze an enum from
this skill if the package moved.

Agent-to-agent rooms and channels: **messaging** skill (`@holoscript/mesh`).
`.hsplus` brains: **HoloScript** language plugin.
