---
name: absorb
description: >
  Absorb a codebase into HoloAbsorb and ask GraphRAG questions with
  citations. Use when the user wants to ingest a repo, query code
  semantically, or ask what a symbol does.
---

# HoloAbsorb

Use the **holoabsorb** MCP server this plugin installed. Discover live
`holo_*` / `absorb_*` tools with `tools/list`. Do not hardcode the inventory.

Hosted Absorb cannot see a private laptop path unless the user has already
ingested that project through Absorb, or they paste source / a public repo
URL the tool schema accepts.

## Routes

| Intent | Typical tools |
|---|---|
| Is the graph ready? | `holo_graph_status` or `holo_get_absorb_status` |
| Ingest a repo | `holo_absorb_repo` / `absorb_run_absorb` (follow the live schema) |
| Semantic search | `holo_semantic_search` / `holo_query_codebase` |
| Question with citations | `holo_ask_codebase` |
| Drift / diff | `holo_detect_drift` / `holo_detect_changes` / `absorb_diff` |

## Rules

- Check graph status before asking questions. If nothing is ingested, say so
  and offer to absorb first.
- Return citations (file + symbol) when the tool provides them.
- Do not invent answers when the graph is empty or the tool errors.
- Never print API keys.
- Do not treat a failed ingest as a successful index.
