---
name: workspace
description: >
  HoloScript workspaces: holoscript.workspace.json members, shared trait
  packs, default compile target, and build order. Use when the user asks
  about a monorepo, shared traits, or workspace layout.
---

# Workspaces

Use the **holoscript** MCP this plugin installed.

A workspace file is `holoscript.workspace.json` at the repo root (live
field names from the file / `get_workspace_info`). Typical shape:

```json
{
  "name": "my-space",
  "version": "1.0.0",
  "members": ["packages/*"],
  "settings": {
    "defaultTarget": "r3f",
    "sharedTraits": []
  }
}
```

## Routes

| Intent | What to do |
|---|---|
| What is in this workspace? | Read `holoscript.workspace.json` (also seen as `holoscript.workspace.json`) with editor tools. Also call `get_workspace_info` if it is on `tools/list`. |
| Shared trait packs | `settings.sharedTraits` plus **stdlib** / **traits** skills |
| Build / compile members | **compile** skill against each member composition |

`get_workspace_info` **reads a filesystem**. Hosted MCP cannot see the
user's disk. If the tool returns `describes: "nothing"` or
`canSeeYourFilesystem: false`, believe it. Read the JSON locally instead.
Do not claim a remote scan of `C:` succeeded.

## Rules

- Do not invent member packages.
- Do not treat Absorb as part of the language workspace listing.
- Do not load secrets from the workspace file.
