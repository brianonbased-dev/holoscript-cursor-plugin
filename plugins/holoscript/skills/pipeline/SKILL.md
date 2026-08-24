---
name: pipeline
description: >
  HoloScript pipelines: pipeline "Name" { sources, transforms, filters,
  sinks } in .hs files. Parse and compile to a runnable Node ESM module.
  Use when the user asks to write, parse, or compile a pipeline.
---

# Pipelines

Use the **holoscript** MCP this plugin installed.

Pipelines are a **language dialect** usually stored in `.hs`:

```hs
pipeline "Ingest" {
  // sources, transforms, filters, sinks — fetch a live example
}
```

`.holo` is for spatial compositions. `.hsplus` is for brains. Do not put
`pipeline "Name"` in the wrong format; `parse_pipeline` will say so.

## Routes

| Intent | Typical tools |
|---|---|
| Parse | `parse_pipeline` |
| Compile to Node ESM | `compile_pipeline` |
| Example | `get_examples` with keyword `pipeline` |
| Schema → traits / `.holo` | `holoscript_map_schema` / `holoscript_map_csv` if on `tools/list` |
| Universal pipeline traits | `suggest_universal_traits` |

Read the `.hs` file with editor tools, then pass the source string. Hosted
MCP cannot read a `C:` path.

## Rules

- If parse fails, quote diagnostics; do not compile a broken pipeline.
- Discover the exact block fields from `parse_pipeline` / examples, not
  from memory.
- Never print secrets that appear in source/sink URLs.
