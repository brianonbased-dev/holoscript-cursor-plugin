---
name: traits
description: >
  HoloScript trait catalog: list, explain, and suggest @traits for VR/3D
  objects, Semantic2D UI, and universal/service components. Use when the
  user asks which traits exist, what a trait does, or which traits to put
  on an object, UI, or service.
---

# HoloScript traits

Use the **holoscript** MCP this plugin installed. Traits are live data.
Do not hardcode a trait inventory or category count.

## Routes

| Intent | Typical tools |
|---|---|
| What categories / traits exist? | `list_traits` (`category: "all"` for slugs + full list, or a live category slug) |
| What does `@name` do? | `explain_trait` |
| Traits for a 3D / VR object | `suggest_traits` |
| Traits for 2D / Semantic UI | `suggest_2d_traits` |
| Traits for a service / infra component | `suggest_universal_traits` |
| How traits are written in source | `get_syntax_reference` with topic `traits` |
| Compose `trait C = A + B` | `holoscript_compose_traits` or `compile_trait_composition` if present |
| Std / domain trait packs | **stdlib** and **plugins** skills |

Pass a plain-language description into the suggest tools. Return the
suggested `@trait` names, parameters, and a short reason. Then offer to
insert them on the object the user is editing.

## How to write them

```holo
object "Sword" @grabbable() @throwable() @spatial_audio() {
  geometry: "model/sword.glb"
}
```

If `list_traits` or `explain_trait` says a name is unknown, do not keep
using it. Suggest a live replacement.

## Rules

- Discover category slugs from `list_traits`. Do not memorize them.
- Prefer live docs over training-data trait lists.
- Hosted MCP cannot read local files. Pass names and descriptions as arguments.
- Never print secrets.
