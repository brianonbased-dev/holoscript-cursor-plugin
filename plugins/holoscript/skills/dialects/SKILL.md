---
name: dialects
description: >
  HoloScript compile dialects and export families: game engines (unity,
  unreal, godot, pcg-graph), XR (openxr, vrchat, visionos, android-xr),
  mobile (ios, android), web/runtime (wasm, webgpu, nextjs-api, node-service,
  sdk), robotics (urdf, sdf, mjcf, mjx, embodied-dataset, dtdl), agents
  (mcp-server, llama-server, a2a-agent-card, agent-inference, daimon-seed,
  omnigent-agent-yaml), plus live compile_to_* extras. Use when the user
  asks what HoloScript can compile to, names Unity/Unreal/Godot/USD/URDF/
  WebGPU, or wants a multi-target compile.
---

# Compile dialects

Use the **holoscript** MCP this plugin installed. **Existence check is
always `tools/list` + `list_export_targets`.** The names below are
*families the language registry ships*. Hosted MCP may expose a smaller
set, and extra `compile_to_*` tools can exist outside the registry.

Do not freeze a compiler count. Do not invent a target that `tools/list`
did not return.

## Registry families (source of names)

From the language dialect registry:

| Family | Dialect names |
|---|---|
| Game engines | `unity`, `unreal`, `godot`, `pcg-graph` |
| XR | `openxr`, `vrchat`, `visionos`, `android-xr` |
| Mobile | `ios`, `android` |
| Web / runtime | `wasm`, `webgpu`, `nextjs-api`, `node-service`, `sdk` |
| Robotics / IoT | `urdf`, `sdf`, `mjcf`, `mjx`, `embodied-dataset`, `dtdl` |
| Agents / infra | `mcp-server`, `llama-server`, `a2a-agent-card`, `agent-inference`, `daimon-seed`, `omnigent-agent-yaml`, `state`, `nir` |

MCP may also list export tools the registry does not name (examples that
*might* appear: `r3f`, `usd`/`usdz`, `gltf`, `qasm`, `flutter`, `3dgs`).
Only use them if they are on `tools/list`.

## In-source targets

`.hsplus` brains can declare:

```hsplus
#brain Scout
#version 1
#target unity, wasm
```

`.holo` compositions may list required compile targets in composition
policy. Fetch live syntax; do not invent a `target {}` block.

## Routes

| Intent | Tools |
|---|---|
| What exists *here*? | `list_export_targets` + `tools/list` |
| Compile one target | matching `compile_to_*` / `compile_holoscript` |
| One source → many targets | `compile_fanout` if present |
| Device → embodiment | `holoscript_select_modality` if present |

Then follow the **compile** skill.

## Rules

- Name families to help the user pick. Confirm with the live catalog.
- Never say “we compile to everything in this table” unless every name
  appeared in `tools/list` for this session.
- Hosted ≠ laptop catalog.
