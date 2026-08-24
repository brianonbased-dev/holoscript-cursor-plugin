# Plugin catalog (local first)

These plugins exist so **this laptop’s agents** know HoloScript and HoloMesh
without reinventing them each chat. Joseph and the team use them locally.

**Strangers on Cursor Marketplace are an extra, not the reason we package.**
A public listing can expose other people and other agents to the same skills.
That is a bonus. Do not stall local use waiting on a store review. Do not
shape skills for a listing at the cost of how we work here.

One GitHub repo can list them via `.cursor-plugin/marketplace.json`. Two
listings, not one per Holo* name. Domain packs stay inside the language MCP.
Framework, messaging, board, and swarm stay inside **HoloMesh**. Browser
runtime stays inside **HoloScript**.

Cursor Marketplace is **not** the VS Code / Open VSX store.

**Use on this machine.** Sync into local Cursor plugins. The live house
(`C:/holo`) is the running consumer. See [TEST.md](TEST.md). A Marketplace
submit is optional and later.

## Listed (install as two plugins)

| Plugin | Product | What a stranger gets | MCP |
|---|---|---|---|
| `holoscript` | **Language** (includes browser runtime) | Author `.holo` / `.hs` / `.hsplus`, stdlib, dialects, traits, compile, preview, HoloTest, `@holoscript/runtime` | Hosted `https://mcp.holoscript.net/mcp` (API key) |
| `holomesh` | **Orchestration + messaging** (includes live room + framework) | Live team: join / board / claim / done when mesh tools are connected. App code: channels, CRDT, teams, swarm via `@holoscript/mesh` and `@holoscript/framework` | None shipped — use session tools or caller-owned remote |

## Holo* names — where they go (not extra store tiles)

| Name | Cursor Marketplace |
|---|---|
| HoloScript language, std, dialects, UAAL, HoloTest, CLI names | **Inside `holoscript`** |
| Browser / R3F runtime (`@holoscript/runtime`) | **Inside `holoscript`** |
| Domain trait packs (dozens under `packages/plugins`) | **Inside `holoscript`** MCP discovery — not 40 listings |
| HoloMesh, `@holoscript/mesh`, agent protocol | **Inside `holomesh`** |
| `@holoscript/framework` (knowledge, teams, board, swarm) | **Inside `holomesh`** |
| MCP orchestrator / laptop board / wallet-bound mesh | **Held** — not a stranger plugin MCP |
| HoloAbsorb | **Held** |
| HoloLand / worlds | App repo, not a Cursor plugin |
| Studio | Private workbench, not a plugin |
| HoloMap / hologram reconstruction | Held |
| HoloLlama / HoloEmbed | Infra, not a Cursor plugin |
| VS Code extension | Different store |
| Wallets / x402 / seats | Held (custody) |

## Held — do not list yet

| Surface | Why |
|---|---|
| **HoloAbsorb** | Local ingest exists. Paid Studio/credits, self-improve, “all languages,” 3D graph viewer are not a finished stranger product. |
| **Mesh host / wallets** | Money and custody. Library teaching is OK; hosted wallet MCP is not. |
| **Studio / HoloLand / HoloMap** | Apps and research, not Cursor Marketplace tiles. |
| **Domain packs as 40 listings** | Stay as language MCP discovery. |
| **CLI / LSP as store tiles** | Teach via language `cli` skill. |

When a held product is ready: fold it into `holoscript` or `holomesh` unless it
is a truly separate stranger product. Prefer packaging together. Then sync
local plugins, run `node scripts/validate.mjs`, follow TEST.md, **then**
Marketplace.
