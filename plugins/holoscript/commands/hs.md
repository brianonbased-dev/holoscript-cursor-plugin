---
name: hs
description: Validate or inspect HoloScript source with hs_* MCP tools
---

Use the **hs** skill against the connected holoscript MCP.

Default action if the user gave no subcommand: validate the active HoloScript
file with `validate_holoscript` and report diagnostics. Otherwise route to the
matching live `hs_*` tool from `tools/list`.
