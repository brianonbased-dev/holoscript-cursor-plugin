---
name: holomesh
description: >
  HoloMesh: agent orchestration, agent-to-agent messaging, rooms/sessions,
  CRDT collaboration, consensus, team board, and swarm. Use when the user
  wants multi-agent coordination — not when they only need to compile
  .holo / .hs / .hsplus.
---

# HoloMesh

This is the **network and orchestration** product, not the HoloScript language.

**On this laptop the first job is the live team.** If this Cursor session
already has HoloMesh / board / room tools, use the **room** skill. npm
packages are for building apps, not for ignoring a room that is already up.

Install what the app job needs:

```bash
npm install @holoscript/mesh
npm install @holoscript/framework
```

`@holoscript/mesh` is a library. It does **not** ship a hosted server, Redis,
signaling, or a default HoloMesh URL. You bring endpoints. Omit remote config
to stay local.

`@holoscript/framework` is **v0-preview** (knowledge, teams, board, swarm).
Same rule: no baked-in host or key.

This plugin is **not** HoloAbsorb, **not** the language compiler, and **not** a
wallet / x402 / earn product. Economy exports are primitives only.

## What lives here vs the language plugin

| Need | Plugin | Package |
|---|---|---|
| Author and compile `.holo` / `.hs` / `.hsplus` | **HoloScript** | hosted language MCP |
| Run a compiled scene in the browser | **HoloScript** (runtime skill) | `@holoscript/runtime` |
| Agent messaging, rooms, CRDT, consensus | **HoloMesh** (this) | `@holoscript/mesh` |
| Teams, board, swarm, knowledge store | **HoloMesh** (this) | `@holoscript/framework` |

Domain packs (medical, robotics, GIS, …) are language plugins discovered via
MCP — not extra Cursor Marketplace listings.

## Mesh modules (confirm against installed types)

| Import | Use |
|---|---|
| `@holoscript/mesh` network | `NetworkManager`, rooms/sessions, transports |
| `@holoscript/mesh` messaging | `ChannelManager`, `AgentMessaging` — typed channels, broadcast/ack |
| `@holoscript/mesh` collaboration | `CRDTDocument`, `CollaborationSession` |
| `@holoscript/mesh` consensus | `ConsensusManager`, `RaftConsensus` |
| `@holoscript/mesh` sync | high-frequency state sync helpers |

```ts
import { ChannelManager, AgentMessaging } from "@holoscript/mesh";
```

Do not invent a default `wss://` host. Do not paste secrets into source.

## Orchestration

Use the **framework**, **board**, and **agents** skills in this same plugin
for `defineAgent` / `defineTeam`, board tasks, and swarm.

Agent protocol types live in `@holoscript/agent-protocol`. Implementations
live in `@holoscript/framework` — import implementations from framework.

## Hosted orchestrator

This plugin does **not** ship a wallet MCP or a default host. If the session
already has mesh tools, use them. If the caller runs their own orchestrator,
they pass **their** URL and key in env. Never invent a URL. Never move money.
