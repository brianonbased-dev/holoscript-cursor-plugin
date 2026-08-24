---
name: compile
description: Compile the current HoloScript source to a live export target
---

Compile HoloScript using the **compile** skill and the connected holoscript MCP.

1. If the user did not name a target, call `list_export_targets` (or `tools/list`) and ask them to pick one.
2. Read the active `.holo` / `.hs` / `.hsplus` file (or the source they pasted). Pipeline blocks use `compile_pipeline`.
3. Call the matching `compile_to_*` or `compile_holoscript` tool.
4. Return the artifact or the exact compiler diagnostics.
