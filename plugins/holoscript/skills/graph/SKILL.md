---
name: graph
description: >
  HoloScript scene-graph tools: parse a .holo into a graph, inspect node
  connections, suggest missing links, design or diff graphs, emit a
  semantic scene graph, or visualize flow. Use when the user asks how
  objects connect, wants a scene graph, or wants wiring suggestions.
---

# Scene graphs

Use the **holoscript** MCP this plugin installed. Discover live `holo_*`
graph tools with `tools/list`. Do not hardcode the family.

## Routes

| Intent | Typical tools |
|---|---|
| Parse `.holo` to a graph | `holo_parse_to_graph` |
| Semantic / JSON-LD scene graph | `holo_semantic_scene_graph` or `holo_generate_semantic_scene_graph` |
| Connections for a node | `holo_get_node_connections` |
| Suggest missing links | `holo_suggest_connections` |
| Design a graph | `holo_design_graph` |
| Diff two graphs | `holo_diff_graphs` |
| Visualize flow | `holo_visualize_flow` |

Read the `.holo` with editor tools, then pass the source string. The
hosted MCP cannot walk `C:`.

This is a structural graph of the composition. It is not HoloAbsorb and
not a proof that Cursor has a 3D graph UI.

## Rules

- Prefer live tool results over guessed object wiring.
- If a graph tool is missing, say so and fall back to `parse_holo`.
- Never print secrets.
