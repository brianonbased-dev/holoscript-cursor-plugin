---
name: hs
description: >
  HoloScript-as-IDE surface for .holo / .hs / .hsplus files: validate,
  diagnose, hover, refactor, explain, fix, review, and scaffold through
  the connected holoscript MCP. Use when editing HoloScript source or
  when the user asks to lint, scan, or explain HoloScript code.
---

# HoloScript as IDE

Use the **holoscript** MCP server this plugin installed. Discover live `hs_*`
tools plus `validate_holoscript` and `validate_composition` via `tools/list`.

The hosted MCP cannot walk the user's filesystem. For "scan this project",
find `.holo` / `.hs` / `.hsplus` files with editor search, then pass source
into diagnostics or validation tools. Do not claim a remote scan of `C:` or
any other local path succeeded.

## Routes

| Intent | Typical tools |
|---|---|
| List capabilities | `tools/list` |
| Syntax check | `validate_holoscript` |
| Composition check | `validate_composition` |
| Diagnostics / lint | `hs_diagnostics` |
| Completions | `hs_autocomplete` |
| Hover / docs | `hs_hover`, `hs_docs` |
| Definition / refs | `hs_go_to_definition`, `hs_find_references` (pass source + symbol, not a host path the server cannot see) |
| Refactor | `hs_refactor` |
| Explain / fix / review / scaffold | `hs_ai_explain_error`, `hs_ai_fix_code`, `hs_ai_review`, `hs_ai_scaffold` |
| Preview / import / convert | matching live tools such as `edit_holo`, `import_gltf`, `convert_format` |

If the user names a subcommand that is also a live tool (`hs_diagnostics`,
etc.), call that tool. If a new `hs_*` tool appears on the server, dispatch
it from its schema instead of waiting for a skill update.

## Rules

- Never hardcode a tool count.
- Never load API keys from `.env` files.
- Show the exact tool name and arguments you used.
- If validation fails, quote the diagnostics and stop claiming the file is clean.
