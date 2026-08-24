---
name: runtime
description: >
  HoloScript browser runtime (@holoscript/runtime): event bus, storage, device
  detection, timing, math, navigation, and React Three Fiber / Three.js scene
  loading. Use when the user is wiring a web app that runs HoloScript output
  in the browser, not when they only need to compile .holo/.hs/.hsplus.
---

# HoloScript Runtime

This is the **npm package** `@holoscript/runtime`, not the language MCP.

```bash
npm install @holoscript/runtime
```

The runtime is what brings compiled HoloScript to life in a browser: scene
rendering, physics/input hooks, trait execution utilities, events, storage,
timing, math, and navigation.

## Entry points

| Import | Use |
|---|---|
| `@holoscript/runtime` | Unified APIs (`runtime`, `initRuntime`, events, storage, device, …) |
| `@holoscript/runtime/events` | Event bus only |
| `@holoscript/runtime/storage` | Storage adapters |
| `@holoscript/runtime/device` | Device detection |
| `@holoscript/runtime/timing` | Timing |
| `@holoscript/runtime/math` | Math helpers |
| `@holoscript/runtime/navigation` | Client-side routing |
| `@holoscript/runtime/browser` | Scene loader + Three.js runtime |
| `@holoscript/runtime/global` | IIFE bundle for `<script>` tags |

Confirm names against the installed types. Do not freeze a method list.

## Typical start

```ts
import { runtime, initRuntime, emit, storage } from "@holoscript/runtime";

initRuntime(); // registers on globalThis.HoloScriptRuntime

emit("player:move", { x: 10, y: 0, z: 5 });
await storage.set("user:settings", { volume: 0.8 });
runtime.emit("game:start");
```

For Three.js / React Three Fiber scene loading, use `@holoscript/runtime/browser`
as documented in the installed README.

Runtime is bundled in this same **HoloScript** language plugin.

- Authoring and compile: hosted language MCP in this plugin.
- Orchestration, messaging, board, swarm: **HoloMesh** (`@holoscript/mesh` + `@holoscript/framework`).

Do not treat this package as a server, a wallet, or HoloAbsorb.
