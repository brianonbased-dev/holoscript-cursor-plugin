---
name: hs
description: >
  HoloScript-as-IDE surface for .holo scenes, .hs programs, .hsplus brains,
  and pipeline blocks inside .hs: validate, parse, convert, diagnose, hover,
  refactor, explain, fix, review, and scaffold through the connected
  holoscript MCP. Use when editing HoloScript source or when the user asks
  to lint, scan, convert, or explain HoloScript code.
---

# HoloScript as IDE

Use the **holoscript** MCP this plugin installed. Discover live `hs_*`
tools plus `validate_holoscript` via `tools/list`. If a composition
validator is listed, use that too.

The hosted MCP cannot walk the user's filesystem. For "scan this project",
find `.holo` / `.hs` / `.hsplus` files with editor search, then pass source
into diagnostics or validation tools. Do not claim a remote scan of `C:`
succeeded.

## Routes

| Intent | Typical tools |
|---|---|
| List capabilities | `tools/list` |
| Parse `.holo` | `parse_holo` |
| Parse `.hs` / `.hsplus` | `parse_hs` |
| Parse a `pipeline "Name"` block | `parse_pipeline` |
| Convert between formats | `convert_format` |
| Syntax check | `validate_holoscript` |
| Composition-level check | `validate_composition` if present |
| Analyze source | `analyze_code` if present |
| Local preview server | `serve_preview` if present (laptop; hosted cannot serve your files) |
| Diagnostics / lint | `hs_diagnostics` |
| Completions | `hs_autocomplete` |
| Hover / docs | `hs_hover`, `hs_docs` |
| Code actions | `hs_code_action` |
| Definition / refs | `hs_go_to_definition`, `hs_find_references` (pass source + symbol, not a host path) |
| Refactor | `hs_refactor` |
| Explain / fix / review / scaffold | `hs_ai_explain_error`, `hs_ai_fix_code`, `hs_ai_review`, `hs_ai_scaffold` |
| Workspace inventory (local MCP only) | `hs_scan_project` — hosted cannot see the laptop disk |
| Language meaning | **language** skill (`get_syntax_reference`, `get_examples`) |
| Traits | **traits** skill |
| Preview / import | **preview** skill |

If the user names a live tool, call it. New `hs_*` tools: dispatch from
schema, do not wait for a skill update.

## Rules

- Never hardcode a tool count.
- Never load API keys from `.env` files.
- Show the exact tool name and arguments you used.
- If validation fails, quote the diagnostics and stop claiming the file is clean.
