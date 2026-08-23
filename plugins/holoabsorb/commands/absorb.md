---
name: absorb
description: Ingest the open workspace into HoloAbsorb or ask a cited question
---

Use the **absorb** skill and the local holoabsorb MCP (this machine, not Railway).

1. Check `holo_graph_status`.
2. If nothing is ingested, call `holo_absorb_repo` with `rootDir` set to the
   workspace folder Cursor has open.
3. If they asked a question, call `holo_ask_codebase` and return citations.
