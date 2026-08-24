---
name: runtime
description: Set up or explain @holoscript/runtime in this project
---

Use the **runtime** skill.

Default action if the user gave no subcommand:

1. Check whether `@holoscript/runtime` is in package.json.
2. If missing, install it with the repo's package manager.
3. If they need a scene in the browser, start from `initRuntime` plus the
   `browser` entry when the README says to.

Language compile is this same **HoloScript** plugin. Agent teams, messaging,
and board stay on the **HoloMesh** plugin.
