# Privacy

This plugin package is markdown, JSON, and an SVG logo. Installing it does
not collect telemetry by itself.

## What the hosted services see

If you configure an API key, Cursor sends tool calls to:

- `https://mcp.holoscript.net/mcp` (HoloScript plugin)
- `https://absorb.holoscript.net/mcp` (HoloAbsorb plugin)

Those requests can include source you choose to send, prompts, and repository
text you ask Absorb to ingest. Treat that like any other cloud AI request.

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
