---
name: generate
description: Generate HoloScript from a natural-language description
---

Generate HoloScript using the **generate** skill and the connected holoscript MCP.

1. Identify the artifact type (object, scene, mesh, Semantic UI, contract, scene graph).
2. Call the matching live `generate_*` or `holo_generate_*` tool with the user's description.
3. Suggest traits when the object is interactive (`suggest_traits` / `suggest_2d_traits` / `suggest_universal_traits`).
4. Validate with `validate_holoscript`.
5. Offer to compile, preview, or save.
