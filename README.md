# HoloScript plugin for Cursor

Install this plugin so Cursor can write, check, and compile HoloScript.

This repository is a Cursor plugin marketplace. The plugin is free. It talks
to the hosted HoloScript language MCP. You set an API key in Cursor. This
repo does not contain secrets.

**HoloAbsorb is not in this listing.** Local ingest and cited questions
exist, but paid Studio jobs, self-improve, “all languages,” and a 3D graph
viewer are not a finished stranger-facing product yet. Absorb returns here
only after those claims match the code and the plugin is Absorb-only (not
the full HoloScript MCP).

## Plugin

### HoloScript

What it adds:

- Hosted MCP at `https://mcp.holoscript.net/mcp`
- Skills: compile, generate, hs
- Slash commands: `/compile`, `/generate`, `/hs`
- A rule that applies to `.holo`, `.hs`, and `.hsplus` files

Use it when you want Cursor to author a `.holo` file, validate it, or compile
it to a live export target. Discover targets from the server. Do not assume a
fixed compiler list.

## Install (this machine, while developing)

1. Copy `plugins/holoscript` to `%USERPROFILE%\.cursor\plugins\local\holoscript`
2. Reload Cursor (**Developer: Reload Window**)
3. Open **Customize → Plugins → Configure** and set `HOLOSCRIPT_API_KEY`

Create a token by registering a client at
`https://mcp.holoscript.net/oauth/register`, then exchanging it for an access
token. Do not paste keys into chat or into this repository.

## Install (Cursor Marketplace, after listing)

1. Open **Customize** in Cursor
2. Search **HoloScript**
3. Install and set `HOLOSCRIPT_API_KEY` under **Configure**

Until the official listing is approved, you can also import this GitHub
repository as a Team marketplace (**Dashboard → Plugins → Import from Repo**).

## What this is not

- Not a VS Code extension (that is a different store)
- Not HoloAbsorb, HoloMesh, or internal laptop-only skills
- Not a paid plugin. The install is free. Hosted language features may still need a key.

## Privacy and support

- [PRIVACY.md](PRIVACY.md)
- [SUPPORT.md](SUPPORT.md)
- License: [MIT](LICENSE)

## Validate packaging

```bash
node scripts/validate.mjs
```
