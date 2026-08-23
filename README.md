# HoloScript plugins for Cursor

Install these plugins so Cursor can write, check, and compile HoloScript,
and ask questions about a codebase with HoloAbsorb.

This repository is a Cursor plugin marketplace (two plugins, one repo).
The plugins are free. HoloScript talks to the hosted language MCP (you set
an API key in Cursor). HoloAbsorb runs on your computer and scans the
folder you have open. This repo does not contain secrets.

## Plugins

### HoloScript

What it adds:

- Hosted MCP at `https://mcp.holoscript.net/mcp`
- Skills: compile, generate, hs
- Slash commands: `/compile`, `/generate`, `/hs`
- A rule that applies to `.holo`, `.hs`, and `.hsplus` files

Use it when you want Cursor to author a `.holo` file, validate it, or compile
it to a live export target. Discover targets from the server. Do not assume a
fixed compiler list.

### HoloAbsorb

What it adds:

- **Local** MCP: `npx -y @holoscript/mcp-server` (runs on your computer)
- Skill + command: absorb

Use it when you want Cursor to ingest **the folder you have open** and answer
questions with citations. Absorb only sees the disk of the process that
started it. Railway (`absorb.holoscript.net`) cannot scan your laptop; that
host is for shared/cloud graphs, not this plugin.

Needs Node.js. First run may download the MCP package.

## Install (this machine, while developing)

1. Copy `plugins/holoscript` to `%USERPROFILE%\.cursor\plugins\local\holoscript`
2. Copy `plugins/holoabsorb` to `%USERPROFILE%\.cursor\plugins\local\holoabsorb`
3. Reload Cursor (**Developer: Reload Window**)
4. Open **Customize → Plugins → Configure** and set `HOLOSCRIPT_API_KEY`
   for the HoloScript plugin. HoloAbsorb runs locally and does not need
   that hosted key.

Create a HoloScript token by registering a client at
`https://mcp.holoscript.net/oauth/register`, then exchanging it for an access
token (see [public access](https://holoscript.net) / MCP docs). Do not paste
keys into chat or into this repository.

## Install (Cursor Marketplace, after listing)

1. Open **Customize** in Cursor
2. Search **HoloScript** or **HoloAbsorb**
3. Install. For HoloScript, set `HOLOSCRIPT_API_KEY` under **Configure**.
   HoloAbsorb does not need a hosted key.

Until the official listing is approved, you can also import this GitHub
repository as a Team marketplace (**Dashboard → Plugins → Import from Repo**).

## What this is not

- Not a VS Code extension (that is a different store)
- Not internal laptop-only HoloMesh / founder skills
- Not a paid plugin. The install is free. Hosted HoloScript features may still need a key.

## Privacy and support

- [PRIVACY.md](PRIVACY.md)
- [SUPPORT.md](SUPPORT.md)
- License: [MIT](LICENSE)

## Validate packaging

```bash
node scripts/validate.mjs
```
