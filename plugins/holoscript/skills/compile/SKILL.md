---
name: compile
description: >
  Compile HoloScript (.holo, .hs, .hsplus, pipelines, domain blocks, schema
  maps) through the connected holoscript MCP. Use when the user asks to
  compile, export, map a schema/CSV onto traits, compile healthcare/robotics/
  iot/education/music blocks, or list HoloScript targets.
---

# Compile HoloScript

Use the **holoscript** MCP that can actually do the job. If a **local**
language MCP is on `tools/list`, prefer it for files in the working tree
(see the **local** skill). Do not curl loopback, do not read API keys from
disk, and do not hardcode a target list or tool count.

## First step

Call `tools/list`. Also call `list_export_targets` if that tool exists.
Only claim a target exists if it appears in those responses. Dedicated
`compile_to_*` tools can exist beyond the export-target list (glTF is a
common example).

The hosted server cannot see the user's disk. If the user names a file,
read it with editor tools, then pass the source string.

## Routes

| User intent | Tool family |
|---|---|
| What can I compile to? | `list_export_targets` plus every `compile_to_*` / `compile_pipeline` / `compile_holoscript` name on `tools/list` |
| Compile this `.holo` / `.hs` / `.hsplus` | matching `compile_to_*` or `compile_holoscript` |
| Compile a `pipeline "Name" { ... }` block | `compile_pipeline` (see **pipeline** skill) |
| glTF / GLB | `compile_to_gltf` |
| Schema or CSV → traits / `.holo` | `holoscript_map_schema`, `holoscript_map_csv` if present |
| Dialect families (engines, XR, robotics, agents, …) | **dialects** skill; confirm with live catalog |
| One source → many targets | `compile_fanout` if present |
| Domain *source* keywords (`procedure`, `joint`, `sensor`, `lesson`, `instrument`, …) | **language** skill; then `holoscript_compile_healthcare` / `_robotics` / `_iot` / `_education` / `_music` if present — those tools compile domain IR, they are **not** `healthcare {}` wrappers |
| Pick embodiment for a device | `holoscript_select_modality` if present |
| Trait algebra `trait C = A + B` | `holoscript_compose_traits` or `compile_trait_composition` if present |
| Service `.holo` → Node / OpenAPI / SDK | live `compile_to_node_service` / `compile_to_openapi` / `compile_to_sdk` if present |
| Job / circuit status | live `compile_*` status tools from `tools/list` |

If the user says `/compile list` or gives no target, list live targets
grouped the way the server returns them.

If the user says `/compile <target> <code-or-file>`:

1. Resolve `<target>` against the live catalog.
2. Load source from the argument or named file.
3. Call the matching compile tool as the schema requires.
4. Return the artifact, errors, and a next step. Do not describe a failed compile as success.

## Rules

- Prefer MCP tools over guessed compiler flags.
- Never invent targets that `tools/list` did not return.
- Never print secrets or put keys in command arguments.
- If the MCP call fails, report the server error and stop. Do not retry a 401 by scraping local env files.
