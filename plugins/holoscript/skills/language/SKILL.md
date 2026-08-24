---
name: language
description: >
  HoloScript language definitions: syntax, parse, convert, explain, and
  examples for .holo scenes, .hs programs (including pipeline blocks), and
  .hsplus brains. Use when the user asks what a construct means, how to
  write composition/template/object/environment/logic/animation/physics/
  events/networking/traits, brains (#brain / #target), services, domain
  keywords, Semantic2D, or wants a canonical example.
---

# HoloScript language

Use the **holoscript** MCP that can see the work. Prefer a **local**
language MCP when it appears on `tools/list` (see the **local** skill).
Do not invent syntax. Do not regex-parse source. Do not hardcode a trait
list, example count, or tool count. If `tools/list` shows a different name
than the table below, use the live name.

## Source formats

| Extension | What it is |
|---|---|
| `.holo` | Scene / composition |
| `.hs` | Program, including `pipeline "Name" { ... }` |
| `.hsplus` | Brain / agent |

Convert with `convert_format`.

## Libraries (stdlib, modules, plugins)

HoloScript has a standard library and module system. Use the **stdlib**
skill for `@import` / `@export` and `@holoscript/std`. Use **plugins** for
domain trait packs. Use **workspace** for `holoscript.workspace.json`.

```hsplus
@import { Assistant } from "@holoscript/std"
@import { Button } from "./ui.hs"
@import "./kit.hsplus" as Kit
@export template "Card"
```

Std modules include math, collections, string, time, spatial types, physics,
materials, events, fs (Node), economic/IoT/AR trait packs, and native ABI
`.hs` files. Discover live names; do not freeze the inventory.

## Syntax topics

Call `get_syntax_reference` with the topic the user needs. Schema topics
include:

`composition`, `template`, `object`, `environment`, `logic`, `animation`,
`physics`, `events`, `networking`, `traits`, `orb`, `spatial_group`

Prefer modern names (`composition` / `template` / `object`) over legacy
(`orb` / `spatial_group`) unless the user is reading old code.

Core shape (fetch the live reference before teaching it as law):

```holo
composition "Scene Name" {
  environment { ... }
  template "TemplateName" { ... }
  spatial_group "GroupName" {
    object "ObjectName" using "TemplateName" @traitName() {
      geometry: "cube"
      position: [0, 1, 0]
    }
  }
  logic {
    on_player_enter() { ... }
  }
}
```

Traits are `@name` or `@name(param: value)` on objects. Look up live docs
with the **traits** skill (`list_traits`, `explain_trait`).

Other constructs in real files: `function`, `async function`, `gate` /
`gate else`, loops, `on <event>`, `animate`, `connect` / `stream`,
`rigidbody`, `collider`, `light`, `camera`, UI / button, `networked_object`,
state machines, materials, particles, portals.

`get_syntax_reference` only covers a **scene** topic list. Brains, services,
domain keywords, HoloTest, and Semantic2D are **not** in that enum — teach
them from parse/examples below, not by inventing extra syntax-tool topics.

## Brains (`.hsplus`)

```hsplus
#brain Scout
#version 1
#target unity, wasm

brain Scout : @behavior_tree {
  identity { ... }
  state idle {
    transition to work @when { ... }
  }
}
```

Cognitive verbs you may see: `llm_call`, `recall`, `rag_query`, `plan`,
`reflect`. Parse with `parse_hs`. Do not treat UAAL as a fourth source
format — it is the cognitive VM / bytecode lane.

## Services (in `.holo`)

```holo
schema "User" @schema @contract { id: string }
endpoint "listUsers" @endpoint @handler { params { page?: number } }
service "UserAPI" @service { @cors_policy @rate_limiter }
```

Generate/explain via **generate** skill tools when present.

## Domain keywords (not `healthcare {}` wrappers)

The compiler has domain *tools*, but source uses **keywords**, for example:

- healthcare-ish: `procedure`, `patient_model`, `vital_monitor`
- robotics: `joint`, `actuator`, `controller`, `end_effector`
- iot: `sensor`, `device`, `binding`, `telemetry_stream`, `digital_twin`
- education: `lesson`, `quiz`, `curriculum`
- music: `instrument`, `track`, `sequence`, `effect_chain`

Also shipped: `dashboard`, `floorplan`, `contract`, `terrain`, `constraint`,
and sim blocks (`material`, `rigidbody`, `emitter`, …). Confirm with
`parse_holo` / `get_examples`. Do not write `healthcare { }` unless parse
accepts it.

## Semantic2D / Native2D

Not a fourth file type. Traits such as `@canvas_2d`, `@semantic_entity`,
`@semantic_layout`, `@panel`, `@text`, `@button`, `@fetch`, `@bind`,
`@view`, `@page`, `@route`. Suggest with `suggest_2d_traits`; generate with
`generate_semantic_ui`; verify with `verify_verified_view` if listed.

## Tests

`*.test.hs` + native `holotest` binary, **and** MCP spatial asserts. See
**holotest**.

## Routes

| Intent | Typical tools |
|---|---|
| What does this keyword mean? | `get_syntax_reference` |
| Show me an example | `get_examples` (omit `query` to browse; pass slug/path/keyword to fetch) |
| Parse `.holo` | `parse_holo` |
| Parse `.hs` / `.hsplus` | `parse_hs` |
| Parse `pipeline "Name"` | `parse_pipeline` |
| Convert formats | `convert_format` |
| Explain this source | `explain_code` |
| Explain a service `.holo` | `explain_service_contract` |
| Analyze source | `analyze_code` if present |
| Language/API docs | `get_api_reference` if present |
| Bindings from `.hsplus` | `holo_generate_bindings` if present |
| Compile dialect families | **dialects** skill |
| Workspace / std / plugins / CLI | **workspace**, **stdlib**, **plugins**, **cli** skills |

The hosted server cannot walk the user's disk. Prefer local MCP for tree
work. If you must use hosted tools, read files with editor tools, then
pass source strings.

## Sibling plugin

Agent orchestration, messaging, rooms, team board, and swarm are **HoloMesh**,
not this language plugin. Browser runtime (`@holoscript/runtime`) is bundled
**here**.

## Rules

- Never invent a construct that `get_syntax_reference` / `parse_*` rejected.
- Never paste a frozen example catalog. Use `get_examples`.
- If parse/validate fails, quote diagnostics and stop calling the file valid.
- Do not load API keys from `.env`.
