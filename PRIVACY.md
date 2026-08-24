# Privacy

This repository lists two Cursor plugins (HoloScript language and HoloMesh).
Files are markdown, JSON, and SVG. Installing them does not collect telemetry
by itself.

HoloMesh in this listing does **not** attach a hosted orchestrator. It teaches
npm libraries. You only talk to a remote mesh if you add your own URL and key.

## What the hosted services see

If you configure an API key, the **HoloScript** plugin sends tool calls to
`https://mcp.holoscript.net/mcp`. Those requests can include source you
choose to send. Treat that like any other cloud AI request.

## What we do not do

- This repository does not contain API keys.
- Plugin authors will not use Cursor Marketplace plugin data or user content
  to train models.
- The plugin does not sell or rent user content.

## Your controls

- Do not install the plugin if you do not want Cursor talking to that host.
- Remove the plugin, or clear the API key, to stop new calls.
- Do not send secrets, wallet keys, or private credentials as tool arguments.

A site-wide privacy page at holoscript.net is not published yet. This file is
the disclosure for the Cursor plugin listing until that page exists.
