---
name: generate
description: >
  Generate HoloScript objects, scenes, meshes, UI, and related artifacts
  through the connected holoscript MCP. Use when the user asks to generate,
  scaffold, or create .holo content from a description.
---

# Generate HoloScript

Use the **holoscript** MCP server this plugin installed. Discover live
`generate_*` and `holo_generate_*` tools with `tools/list`. Do not hardcode
the family. Do not call laptop-only endpoints.

## Routes

Match the user's artifact type to a live tool:

| Intent | Typical tool name |
|---|---|
| One object | `generate_object` |
| A scene | `generate_scene` |
| 3D / mesh | `generate_3d_object` or `holo_generate_mesh` |
| World / environment | `generate_world` |
| Semantic UI | `generate_semantic_ui` |
| Service contract | `generate_service_contract` |
| Scene graph | `holo_generate_semantic_scene_graph` |

If the named tool is missing, pick the closest live tool or ask which artifact
type they want. Do not pretend a missing tool ran.

Pass at least `{ "description": "<user text>" }`. If they pointed at a file,
read it first and use that text as the description. Merge extra JSON options
only after parsing them as JSON.

## Output

Return:

- the tool you called
- the generated source or artifact
- a short validation pass (`validate_holoscript` when that tool exists)
- a next step (compile, edit, or save)

Do not call a draft mesh or unvalidated spec production-ready.
