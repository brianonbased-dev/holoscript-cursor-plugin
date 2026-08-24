---
name: holomesh
description: Set up or explain HoloMesh orchestration and messaging in this project
---

Use the **holomesh** skill.

Default action if the user gave no subcommand:

1. If they are coordinating agents, use the **room** skill first.
2. Otherwise decide mesh (`@holoscript/mesh`) vs teams/board (`@holoscript/framework`).
3. Check package.json; install only what is missing.
4. Stay local unless they already have their own orchestrator URL and key.
5. If they asked for app-level rooms or agent messages, use the **messaging** skill.
6. If they asked for a software team board in TypeScript, use the **board** skill.

Do not connect a wallet. Do not attach a default remote MCP. Language compile
stays on the **HoloScript** plugin.
