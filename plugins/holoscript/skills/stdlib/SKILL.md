---
name: stdlib
description: >
  HoloScript standard library and imports: @holoscript/std (math, collections,
  string, time, spatial, physics, materials, events, fs), native ABI .hs
  modules, @import / @export, and workspace shared trait packs. Use when
  the user asks to import a library, use std math/collections, write a
  reusable .hs / .hsplus module, or pin a registry package.
---

# HoloScript libraries

Use the **holoscript** MCP this plugin installed. Discover live tools with
`tools/list`. Do not invent import syntax. Do not freeze a module count.

HoloScript is not only scenes. It has a **standard library** (`@holoscript/std`),
**relative modules**, and **registry packages** (`@scope/name`). Tooling also
imports `@holoscript/std` from npm for TypeScript hosts.

## `@import` / `@export` (source)

Live parser forms:

```hsplus
@import "./ui.hs"
@import "./ui.hs" as UI
@import { Button, Menu } from "./ui.hs"
@import * as Kit from "./kit.hsplus"
@import { Assistant } from "@holoscript/std"
@import { Ping } from "@vendor/ping"

@export template "Card"
@export object "Player"
@export "SharedUtil"
```

Rules:

- Only `@export`ed names are visible to importers.
- Relative paths resolve from the file being edited (read it with editor tools).
- `@scope/name` is the **HoloScript registry**, not a random npm guess. If a
  lock pin (`version` + integrity) is required and missing, fail closed.
- Do not `@import` Absorb or laptop secrets.

If parse rejects a form, quote the diagnostic and stop.

## `@holoscript/std`

Native HoloScript surfaces (prefer these in `.hs` / `.hsplus` / `.holo`):

| Module | Typical import | What it is |
|---|---|---|
| math | `@holoscript/std` / math | clamp, lerp, vec/quat, noise — often `@trait std_math` |
| collections | collections | List / map / set / spatial grid — `@trait std_list` and siblings |
| string | string | case, slug, format |
| time | time | timers, sleep, retry |
| spatial / types | std root | Vec3, Quat, Transform, AABB, Ray |
| physics | physics | colliders, rigidbody helpers |
| materials | materials | PBR presets |
| events | events | EventBus |
| fs | fs / path / sandbox / watch | Node-side only; sandbox root required |
| economic / IoT / AR / VRR / sim-lab | `std` trait packs | domain `@trait`s **inside std**, not a plugin folder |
| native ABI | `@holoscript/std/native/abi/…` | executable scalar / vec / list ABIs (`.hs`) |

Std `.hsplus` modules are **trait libraries**. Attach `@trait std_math` (or
the live name from `list_traits` / parse) rather than inventing free-function
APIs.

TypeScript hosts may `import { vec3, lerp } from '@holoscript/std'` — that is
tooling, not a substitute for `@import` in HoloScript source.

Proven ABI vs JS-only helpers: do not claim a std function is executable on
WASM/metal unless the std README / live docs say that ABI is proven. When
unsure, say so.

## Workspace trait packs

If the project has `holoscript.workspace.json`, shared trait packs live in
`settings.sharedTraits` (or the live field name). Use the **workspace**
skill. Hosted MCP cannot see `C:` unless the user passes a `root` the server
can read (usually it cannot).

## Routes

| Intent | What to call |
|---|---|
| Is this `@import` valid? | `parse_hs` / `parse_holo` / `validate_holoscript` |
| What traits does std expose? | `list_traits` + **traits** skill |
| Example of imports | `get_examples` with keyword `import` or `std` |
| Python/JS/TS bindings from `.hsplus` | `holo_generate_bindings` if on `tools/list` |
| Workspace members / shared traits | `get_workspace_info` if present (local stdio; hosted is FS-blind) |

## Rules

- Prefer `@holoscript/std` over copying math/physics by hand.
- Never invent `@holoscript/std/foo` paths. Use the table above or live
  package exports.
- Never hardcode a std function inventory.
- Do not load API keys from `.env`.
