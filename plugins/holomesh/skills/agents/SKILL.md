---
name: agents
description: >
  HoloScript framework agents and swarm (@holoscript/framework/agents and
  /swarm): manifests, capability matching, multi-agent coordination. Use when
  building agent apps on the npm framework, not when compiling .hsplus brains.
---

# Framework agents and swarm

Two different “agent” surfaces exist in HoloScript:

| Surface | Package / plugin | File / API |
|---|---|---|
| Language brains | HoloScript language plugin | `.hsplus` (`#brain`, cognitive verbs) |
| App framework / mesh | this **HoloMesh** plugin | `defineAgent` / `@holoscript/framework/agents` |

Do not mix them. Compiling a brain is language MCP. Orchestrating a TypeScript
team is this package.

## Agents module

`@holoscript/framework/agents` — manifests, capability queries, spatial scope
types, trust/verification fields. Validate with the package’s `validateManifest`
(or current equivalent). Match capabilities with `CapabilityMatcher`.

## Swarm

`@holoscript/framework/swarm` — coordination helpers for multiple agents.
Confirm exports from the installed types.

## LLM calls

`callLLM` from `@holoscript/framework` needs the caller’s model provider
config. Do not bake a vendor key into the repo.
