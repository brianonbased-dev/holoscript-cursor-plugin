# HoloScript + HoloMesh plugins for Cursor

Two plugins for **this laptop first**: our agents use them in Cursor.
Outside people seeing them on Marketplace is extra, not the point.

Not one plugin per Holo* product. MIT. Free. No secrets in the repo.

See [CATALOG.md](CATALOG.md) for the Holo* map. See [TEST.md](TEST.md).

**HoloAbsorb is not in this listing.** Wallets are not in this listing.

## Plugins

### 1. HoloScript (language + browser runtime)

Hosted MCP at `https://mcp.holoscript.net/mcp`. Set `HOLOSCRIPT_API_KEY`
in Cursor.

Source: `.holo` compositions, `.hs` programs (and `*.test.hs`), `.hsplus`
brains. Stdlib, dialects, traits, generate, preview, HoloTest, compile.
Browser runtime (`@holoscript/runtime`) is **bundled here**, not a separate
store tile.

Domain packs (medical, robotics, GIS, …) are discovered through the language
MCP. They are not forty Marketplace plugins.

This does **not** install VS Code TextMate highlighting.

### 2. HoloMesh (orchestration + messaging)

Agent-to-agent messaging, rooms, CRDT collaboration, teams, board, swarm.
npm `@holoscript/mesh` and `@holoscript/framework` (v0-preview).

No hosted MCP in the public listing. You bring any remote URL and key, or
stay local. **Not** a wallet. **Not** the laptop orchestrator.

Commands include `/room`, `/holomesh`, `/messaging`, `/board`, `/agents`, `/framework`.
Live team coordination uses `/room` when mesh tools are already in the session.

## Install (this machine — this is the real product)

```bash
node scripts/sync-local.mjs
```

Reload Cursor (**Developer: Reload Window**). Hosted language MCP is optional:
**Customize → Plugins → Configure** → `HOLOSCRIPT_API_KEY` only if you need
the hosted compile server. This laptop already uses the local language MCP
when Cursor has it connected.

Register a client at `https://mcp.holoscript.net/oauth/register`, then
exchange it for a token. Do not paste keys into chat or this repository.

## Optional: Cursor Marketplace (outside exposure)

1. Open **Customize** in Cursor
2. Search **HoloScript** and **HoloMesh**
3. Install those two
4. Language plugin only: set `HOLOSCRIPT_API_KEY`

Until official review, Teams can import this GitHub repo
(**Dashboard → Plugins → Import from Repo**).

## What this is not

- Not a VS Code extension
- Not HoloAbsorb, not wallets, not Studio, not HoloLand as a Cursor plugin
- Not a paid plugin. Hosted language features may still need a key.

## Privacy and support

- [PRIVACY.md](PRIVACY.md)
- [SUPPORT.md](SUPPORT.md)
- License: [MIT](LICENSE)

## Validate packaging

```bash
node scripts/validate.mjs
```
