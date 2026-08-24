---
name: framework
description: Set up or explain @holoscript/framework in this project
---

Use the **framework** skill.

Default action if the user gave no subcommand:

1. Check whether `@holoscript/framework` is in the project package.json.
2. If missing, install it with npm/pnpm/yarn as the repo already uses.
3. Summarize local-first KnowledgeStore vs optional remote (caller URL/key only).
4. If they asked for a team, scaffold `defineAgent` / `defineTeam` against the
   installed types (roles: architect, coder, researcher, reviewer).

Do not connect a wallet. Do not claim HoloAbsorb. Do not point at a default
remote host.
