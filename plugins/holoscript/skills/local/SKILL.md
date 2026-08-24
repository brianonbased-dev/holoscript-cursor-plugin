---
name: local
description: >
  Route HoloScript language work to the MCP that can see this machine.
  Use when compiling, parsing, or asking about files in the working tree,
  or when choosing between holoscript-local and hosted HoloScript MCP.
---

# Local vs hosted language MCP

This plugin may install a **hosted** language MCP. This Cursor session may
also already have a **local** HoloScript MCP (often named `holoscript-local`).

**Prefer the local language MCP when it is on `tools/list`.** It can see the
working tree. The hosted server cannot. Do not type loopback addresses or
absolute machine paths into plugin files or chat as if they were the API.

| Job | Where |
|---|---|
| Parse / compile / ask about files already on disk | Local language MCP first |
| Hosted compile/preview when local MCP is missing | Hosted MCP from this plugin (needs API key) |
| Agent room, board, messaging | **HoloMesh** plugin |
| Absorb as a product listing | Out of scope for this plugin |

## How to choose

1. Call `tools/list`.
2. If you see local graph/file tools (`holo_read_file`, `holo_ask_codebase`,
   `holo_absorb_repo`, or the live names that replaced them), use that server
   for tree-backed work.
3. If only the hosted language server is present, read the file with editor
   tools and pass **source text** into parse/compile tools. Never claim the
   hosted server opened a laptop path.
4. The `holoscript` CLI on PATH is also local. Use the **cli** skill. Do not
   pretend CLI flags are MCP tools.

Do not read API keys from `.env`. Do not freeze a tool list.
