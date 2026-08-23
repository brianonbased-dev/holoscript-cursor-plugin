---
name: absorb
description: >
  Absorb the local workspace into HoloAbsorb and ask GraphRAG questions
  with citations. Use when the user wants to ingest this repo, query code
  semantically, or ask what a symbol does.
---

# HoloAbsorb

Use the **holoabsorb** MCP server this plugin installed. That server runs on
**this computer** (stdio via `npx @holoscript/mcp-server`). Discover live
`holo_*` / `absorb_*` tools with `tools/list`.

Absorb only sees the disk of the process that started it. This plugin starts
it locally, so it can scan the Cursor workspace. Do **not** send a laptop
path to `https://absorb.holoscript.net` — Railway cannot read this machine.

## Routes

| Intent | What to do |
|---|---|
| Is the graph ready? | `holo_graph_status` |
| Ingest this project | `holo_absorb_repo` with `rootDir` (or `rootDirs`) set to the workspace folder Cursor has open |
| Semantic search | `holo_semantic_search` / `holo_query_codebase` |
| Question with citations | `holo_ask_codebase` |
| Drift / diff | `holo_detect_drift` / `holo_detect_changes` |

## Ingest

Prefer `rootDir` / `rootDirs` pointing at the real project root. That is the
full scan (tens of thousands of files).

`sourceFiles` (inline upload) is only a remote fallback: max 500 files / 5 MB.
Do not use it for a normal local workspace.

Needs Node.js. First run may download `@holoscript/mcp-server`.

## Rules

- Check graph status before asking questions. If nothing is ingested, absorb first.
- Return citations when the tool provides them.
- If a tool says `cache_root_mismatch` or the graph is empty, you are on the
  wrong host or the wrong folder — re-absorb the workspace root on this local server.
- Never print API keys.
- Do not treat a failed ingest as a successful index.
