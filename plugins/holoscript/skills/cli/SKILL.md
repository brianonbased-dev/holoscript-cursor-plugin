---
name: cli
description: >
  HoloScript CLI language commands: parse, validate, ast, compile, build,
  run, watch, repl, fmt, traits, generate, templates, pack/unpack, and
  holotest / holoscript-lsp binaries. Use when the user asks how to run
  HoloScript from a terminal. Do not send Absorb/query/graph CLI here.
---

# CLI (language only)

The CLI is `holoscript` from `@holoscript/cli`. Discover flags from
`holoscript --help` / `holoscript <cmd> --help` on the machine. Do not
memorize a flag list.

**Language / authoring commands** (typical): `parse`, `validate`, `ast`,
`compile`, `build`, `run`, `watch`, `repl`, `headless`, `smoke`, `fmt`,
`traits`, `suggest`, `generate`, `templates`, `add`, `remove`, `list`,
`pack`, `unpack`, `inspect`, `diff`, `export`, `import`, `visualize`,
`quickstart` / `init`, `serve`.

**Not this skill (Absorb / ops — do not treat as language):** `absorb`,
`query`, `impact`, `graph-status`, `self-improve`, twin-earth, wallet,
deploy/monitor unless the user explicitly asked for those products.

**Tests:** there is **no** `holoscript test`. Native tests are the
`holotest` binary on `*.test.hs` files (see **holotest** skill).

**LSP:** there is **no** `holoscript lsp` subcommand. The language server
is the `holoscript-lsp` binary (`@holoscript/lsp`).

`--target` help text can be stale. Real compile targets: **dialects**
skill + live MCP `list_export_targets`.

Workspace file name: `holoscript.workspace.json`. Config:
`holoscript.config.json` if present.
