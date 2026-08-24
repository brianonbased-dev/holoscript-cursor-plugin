---
name: parse
description: Parse the current HoloScript file to an AST
---

Use the **language** skill.

- `.holo` → `parse_holo`
- `.hs` / `.hsplus` → `parse_hs`
- `pipeline "Name"` blocks → `parse_pipeline`

Read the file with editor tools, pass the source string, and show
structure plus any parse errors.
