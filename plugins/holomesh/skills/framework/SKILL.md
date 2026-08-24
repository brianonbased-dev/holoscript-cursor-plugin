---
name: framework
description: >
  HoloScript agent/app framework (@holoscript/framework): KnowledgeStore,
  defineAgent, defineTeam, board, swarm, behavior trees, skills, learning.
  Use when the user is building multi-agent apps in TypeScript, not when they
  only need HoloScript language compile (.holo/.hs/.hsplus).
---

# HoloScript Framework

This is the **npm package** `@holoscript/framework`, not the language MCP.

```bash
npm install @holoscript/framework
```

Posture: **v0-preview**. Interfaces may change before v1. MIT.

Remote anything is **caller-owned**. The package ships no default host, key, or
private workspace. Omit remote config to stay local. Do not invent a HoloMesh
URL. Do not paste secrets into source.

This plugin is **not** HoloAbsorb, **not** the language compiler, and **not** a
wallet / earn-on-the-mesh product.

## What to import

| Import | Use |
|---|---|
| `@holoscript/framework` | `KnowledgeStore`, `defineAgent`, `defineTeam`, `Team`, `callLLM`, behavior trees |
| `@holoscript/framework/board` | Team board types and ops |
| `@holoscript/framework/agents` | Agent manifests and capability matching |
| `@holoscript/framework/swarm` | Swarm coordination |
| `@holoscript/framework/bt` | Behavior trees (alias of `./behavior`) |
| `@holoscript/framework/skills` | Skill registry primitives |
| `@holoscript/framework/learning` | Learning helpers |
| `@holoscript/framework/ai` | AI helpers |
| `@holoscript/framework/training` | Training corpus helpers (not a Cursor plugin of its own) |
| `@holoscript/framework/economy` | Knowledge-marketplace **primitives only** — do not treat as a live wallet |
| `@holoscript/framework/negotiation` | Negotiation primitives |

Read the installed package README and TypeScript types. Do not freeze a class
list from memory if the installed version differs.

## Knowledge store (local-first)

```ts
import { KnowledgeStore } from "@holoscript/framework";

const store = new KnowledgeStore({
  persist: false,
  // Optional. Only if the caller already has their own orchestrator.
  // remoteUrl: process.env.HOLOMESH_ORCHESTRATOR_URL,
  // remoteApiKey: process.env.HOLOSCRIPT_API_KEY,
});

store.publish(
  {
    type: "wisdom",
    content: "Always use strict TypeScript",
    domain: "compilation",
    confidence: 0.9,
    source: "agent-a",
  },
  "agent-a",
);
```

- Without a remote URL/key, the store is local. Remote methods no-op or return empty.
- Workspace scope for remote calls: `HOLOMESH_WORKSPACE`, or `'default'` if unset.
- Self-improve / absorb **scanner** (if used) **reports** improvement tasks. It does
  not apply code changes. That is not the HoloAbsorb product listing.

## Agents and teams

Roles for `defineAgent`: `architect`, `coder`, `researcher`, `reviewer`.

Claim-filter slot roles: `coder`, `tester`, `researcher`, `reviewer`, `flex`.

Each agent needs `name`, `role`, `model.provider`, `model.model`, at least one
`capability`, and `claimFilter.roles`.

```ts
import { defineAgent, defineTeam } from "@holoscript/framework";

const coder = defineAgent({
  name: "coder",
  role: "coder",
  model: { provider: "openai", model: "gpt-4o" },
  capabilities: ["edit"],
  claimFilter: { roles: ["coder"] },
});

const team = defineTeam({
  name: "app-team",
  agents: [coder],
});
```

Do not invent extra roles. Confirm against the installed types.

## Related plugins

- Language compile / `.holo` / `.hs` / `.hsplus` / browser runtime: **HoloScript**.
- Agent messaging, rooms, CRDT, board, swarm: this **HoloMesh** plugin.
