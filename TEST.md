# Use locally (Marketplace is optional)

The plugins are for **us**: Joseph and agents on this laptop. If they help
language or mesh work in Cursor, they are doing their job.

A public Marketplace listing can also show the same skills to outside people
and agents. That is a bonus. It is not the pass/fail. Do not wait on a store
review to use or improve these plugins.

1. **Local Cursor plugins** — `%USERPROFILE%\.cursor\plugins\local\`
2. **Live house** — `C:/holo` is the running consumer. A store page is not
   proof that language or mesh works.

## Sync (required after every plugin edit)

From the repo root:

```bash
node scripts/sync-local.mjs
```

That copies only the listed plugins (`holoscript`, `holomesh`) into local
Cursor plugins and removes leftover split listings (`holoscript-framework`,
`holoscript-runtime`).

Then **Developer: Reload Window**.

## What to exercise

**HoloScript (language)**

- Open a `.holo` / `.hs` / `.hsplus` file
- `/local` should prefer the language MCP that can see the working tree
- Hosted key (`HOLOSCRIPT_API_KEY`) is optional; only needed if using hosted compile
- Confirm `/syntax` or language MCP tools appear
- If the job is a browser scene, `/runtime` should teach `@holoscript/runtime`
  **inside this plugin**, not a third listing

**HoloMesh**

- `/room` is the live team (board, claim, done) when mesh tools are connected
- `/holomesh` explains live room vs npm libraries vs language
- `/messaging` is app-level channels (`@holoscript/mesh`)
- `/board` and `/agents` are the TypeScript team layer
- No wallet prompts. No invented host.

## Pass / fail

Pass: both plugins load after reload, skills match CATALOG.md, `node scripts/validate.mjs` is OK.

Fail: missing commands, claims about wallets/Absorb, or a third plugin
(`holoscript-framework` / `holoscript-runtime`) still showing as its own install.

Local pass is enough to keep using the plugins. GitHub / Marketplace is
optional exposure (Joseph’s legal click if we ever list). Never submit a
copy that was never reloaded locally.
