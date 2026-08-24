# Optional publish packet — only if we want strangers

Local use does not wait on this file. The plugins are already for Joseph and
agents on this laptop. Marketplace is extra exposure for outside people and
agents.

Do this only if we choose to list publicly, and only after a local pass
([TEST.md](TEST.md)). Agents cannot finish a public listing: GitHub login
may be expired, and Cursor’s official form is a legal agreement.

This repo lists **two** plugins: **HoloScript** (language + runtime) and
**HoloMesh** (orchestration, messaging, board). Absorb, wallets, Studio,
HoloLand, and the VS Code extension stay off this store. See
[CATALOG.md](CATALOG.md).

## Status

- Packaged: yes (`holoscript`, `holomesh`)
- Extra tiles removed: framework and runtime are folded in, not separate
- HoloAbsorb: held
- Local test: `node scripts/sync-local.mjs` then reload Cursor
- Public GitHub: push when login works
- [cursor.directory](https://cursor.directory/plugins/new): needs that GitHub URL
- [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish): you click this

## 1. Refresh GitHub (one browser login)

```text
gh auth login -h github.com
```

Publisher name is **HoloScript**, not a personal brand.

Then tell an agent: "push the cursor plugin repo".

## 2. Community listing (no legal click)

1. Open https://cursor.directory/plugins/new
2. Paste the repository URL
3. Confirm **two** plugins: `holoscript`, `holomesh`

## 3. Official Cursor Marketplace (legal click — you)

1. Open https://cursor.com/marketplace/publish
2. Publisher: **HoloScript**
3. Repository URL: the public GitHub URL from step 1
4. Read [Publisher Terms](https://cursor.com/marketplace-publisher-terms)
5. Click **Submit Application** only if you accept those terms

### Terms that matter in plain language

- The plugin install must stay **free**
- The repo must stay **open source** with a permissive license (MIT)
- You are on the hook for support and for what the plugin does
- Cursor reviews every listing and every later update by hand
- They can reject with no reason and no promised wait time
- Say **Cursor**, not "Cursor AI" or "Cursor Code"

### Copy for the form (if it asks)

**Display name:** HoloScript

**Tagline:** HoloScript language and HoloMesh orchestration in Cursor.

**Description:**

Two free Cursor plugins in one repo:

1. **HoloScript** — language for spatial and simulation work. Author `.holo`
   scenes, `.hs` programs (including pipelines), and `.hsplus` brains;
   stdlib and `@trait`s; compile through live dialect families; generate
   and preview. Browser runtime (`@holoscript/runtime`) is included.
   Hosted MCP needs an API key in Cursor → Plugins → Configure.

2. **HoloMesh** — agent orchestration and messaging. Rooms, channels,
   teams, board, and swarm via `@holoscript/mesh` and
   `@holoscript/framework`. You bring any remote URL; omit it to stay
   local. Not a wallet. Not HoloAbsorb.

Domain packs (medical, robotics, and the rest) stay inside the language
plugin. They are not separate store pages.

Editor highlighting is the VS Code extension, not these plugins. No keys
are stored in the repository.

**Homepage:** https://holoscript.net

**Logo:** `plugins/holoscript/assets/logo.svg`

**License:** MIT

## 4. After submit

Nothing else is required from you. Review is manual. Teams can still import
this repo without public review.
