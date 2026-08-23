# Privacy

This plugin package is markdown, JSON, and an SVG logo. Installing it does
not collect telemetry by itself.

## What the hosted services see

If you configure an API key, the **HoloScript** plugin sends tool calls to
`https://mcp.holoscript.net/mcp`. Those requests can include source you
choose to send. Treat that like any other cloud AI request.

**HoloAbsorb** runs on your computer via `npx @holoscript/mcp-server`. It
reads the workspace folder you point it at. It does not send that tree to
Railway unless you separately call the hosted Absorb URL.

## What we do not do

- This repository does not contain API keys.
- Plugin authors will not use Cursor Marketplace plugin data or user content
  to train models.
- The plugin does not sell or rent user content.

## Your controls

- Do not install the plugin if you do not want Cursor talking to those hosts.
- Remove the plugin, or clear the API key, to stop new calls.
- Do not send secrets, wallet keys, or private credentials as tool arguments.

A site-wide privacy page at holoscript.net is not published yet. This file is
the disclosure for the Cursor plugin listing until that page exists.
