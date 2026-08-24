---
name: generate
description: >
  Generate HoloScript objects, scenes, meshes, Semantic2D UI, service
  contracts, brains, and related artifacts (.holo, .hs, .hsplus) through
  the connected holoscript MCP. Use when the user asks to generate,
  scaffold, or create HoloScript from a description.
---

# Generate HoloScript

Use the **holoscript** MCP this plugin installed. Discover live
`generate_*` and `holo_generate_*` tools with `tools/list`. Do not
hardcode the family. Do not call laptop-only endpoints.

After generating source, attach live traits via the **traits** skill when
the object is interactive, UI, or a service. Validate with
`validate_holoscript`.

## Routes

| Intent | Typical tool name |
|---|---|
| One object | `generate_object` |
| A scene | `generate_scene` |
| 3D / mesh (AI) | `generate_3d_object` |
| Native mesh from SDF | `holo_generate_mesh` |
| Semantic UI | `generate_semantic_ui` |
| Service contract | `generate_service_contract` |
| Explain a service `.holo` | `explain_service_contract` |
| Schema / CSV → `.holo` | `holoscript_map_schema`, `holoscript_map_csv` if present |
| Python / JS / TS bindings | `holo_generate_bindings` if present |
| Scene graph | `holo_generate_semantic_scene_graph` |
| Training JSONL | `generate_hololand_training` if present |
| Verify Semantic2D / verified view | `verify_verified_view` if present |
| Verify `@cross_perceiver_contract` | `verify_cross_perceiver` if present |

If the named tool is missing, pick the closest live tool or ask which
artifact type they want. Do not pretend a missing tool ran.

`generate_3d_object` may need a hosted Meshy/Tripo key. If it fails for
that reason, say so and offer `holo_generate_mesh` or a `.holo` stub.

Pass at least `{ "description": "<user text>" }`. If they pointed at a
file, read it first. Merge extra JSON only after parsing it as JSON.

## Output

Return the tool you called, the generated source, a validation pass, and a
next step (traits, compile, preview, or save). Do not call a draft mesh
production-ready.
