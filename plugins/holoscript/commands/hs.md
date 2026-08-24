---
name: hs
description: Validate or inspect HoloScript source with hs_* MCP tools
---

Use the **hs** skill against the connected holoscript MCP.

Default action if the user gave no subcommand: validate the active HoloScript
file (`.holo`, `.hs`, or `.hsplus`) with `validate_holoscript` and report
diagnostics. Pipeline blocks: `parse_pipeline`. Format conversion:
`convert_format`. Language lookup: `get_syntax_reference`. Traits:
`list_traits` / `explain_trait`. Otherwise route to the matching live
`hs_*` / `parse_*` tool from `tools/list`.
