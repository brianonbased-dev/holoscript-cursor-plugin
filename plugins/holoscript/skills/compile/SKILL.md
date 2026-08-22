---
name: compile
description: >
  Compile HoloScript compositions through the connected holoscript MCP.
  Use when the user asks to compile, export, or list HoloScript targets,
  or mentions Unity, Unreal, glTF, WebGPU, visionOS, URDF, or other
  compile_to_* destinations.
---

# Compile HoloScript

Use the **holoscript** MCP server this plugin installed. Do not curl localhost,
do not read API keys from disk, and do not hardcode a target list or tool count.

## First step

Call `tools/list` (or `list_export_targets` if present). Only claim a target
exists if it appears in that response.

The hosted server cannot see the user's disk. If the user names a file, read it
with editor tools, then pass the source string into the compile tool.

## Routes

| User intent | Tool family |
|---|---|
| What can I compile to? | `list_export_targets` |
| Compile this `.holo` | matching `compile_to_*` tool for the named target |
| Job / circuit status | live `compile_*` status tools from `tools/list` |

If the user says `/compile list` or gives no target, list live targets grouped
the way the server returns them.

If the user says `/compile <target> <code-or-file>`:

1. Resolve `<target>` against the live catalog (aliases like `unity` → `compile_to_unity` if that tool exists).
2. Load source from the argument or from the named file.
3. Call the matching `compile_to_*` tool with the source as the tool schema requires.
4. Return the artifact, errors, and a next step (preview, write a file, or fix diagnostics). Do not describe a failed compile as success.

## Rules

- Prefer MCP tools over guessed compiler flags.
- Never invent targets that `tools/list` did not return.
- Never print secrets or put keys in command arguments.
- If the MCP call fails, report the server error and stop. Do not retry around a 401 by scraping local env files.
