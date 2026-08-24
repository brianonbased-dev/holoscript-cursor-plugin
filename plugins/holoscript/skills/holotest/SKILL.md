---
name: holotest
description: >
  HoloTest and eval: spatial assertions on a HoloScript scene (no_intersect,
  intersects, within_volume, poly_count) and eval companions. Use when the
  user asks to test a scene, assert no clipping, or run HoloTest.
---

# HoloTest

HoloTest is **two** surfaces. Do not mix them up.

### 1. Native source tests (`*.test.hs`)

Shipped contract: a file ending in `.test.hs`. Pass when typed
`main(): i32` returns `0`, or when `test_*(): bool` / `test_*(): i32`
harness functions pass. There is **no** `test {}` keyword in v0.

Runner: native `holotest` binary (not `holoscript test` — that CLI command
does not exist). See **cli**.

```hs
export function test_adds(): bool {
  return add(2, 3) == 5
}
```

### 2. MCP spatial asserts on a scene

Discover `execute_holotest` and `execute_eval` with `tools/list`. If they
are missing, say the connected server does not expose scene asserts.

Typical MCP assertions (confirm from live schema): `no_intersect`,
`intersects`, `within_volume`, `poly_count`.

Read scene source with editor tools, then pass it into the tool. Hosted MCP
cannot walk the project tree.

This is **not** Vitest/tsc (`holo_validate_quality` is TypeScript repo
health, not HoloScript tests).

## Rules

- Quote the assertion results. Do not call a failing scene "passing."
- Do not invent assertion types absent from the schema.
- Never print secrets.
