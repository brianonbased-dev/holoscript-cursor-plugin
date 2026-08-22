---
name: generate
description: Generate HoloScript from a natural-language description
---

Generate HoloScript using the **generate** skill and the connected holoscript MCP.

1. Identify the artifact type (object, scene, mesh, UI, contract, scene graph).
2. Call the matching live `generate_*` or `holo_generate_*` tool with the user's description.
3. Validate the result when `validate_holoscript` exists.
4. Offer to compile or save the source.
