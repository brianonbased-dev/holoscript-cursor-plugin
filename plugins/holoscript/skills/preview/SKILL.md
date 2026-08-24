---
name: preview
description: >
  Preview, import, and share HoloScript scenes: render a preview, import
  glTF/GLB into .holo, compile to glTF, edit a .holo composition, or create
  a share link. Use when the user asks to preview, import a model, or see
  the scene.
---

# Preview, import, share

Use the **holoscript** MCP this plugin installed. Discover live tools with
`tools/list`. Do not treat laptop-only filesystem editors as the hosted
server.

## Routes

| Intent | Typical tools |
|---|---|
| Render / screenshot a scene | `render_preview` |
| Local preview server | `serve_preview` if present |
| Structured edit of a `.holo` | `edit_holo` |
| Import glTF / GLB → `.holo` | `import_gltf` |
| Compile `.holo` → glTF / GLB | `compile_to_gltf` |
| Share a composition | `create_share_link` |
| Pick output for a device | live modality tool from `tools/list` if present |

The hosted server cannot see local absolute paths. For an import, pass
source the way the live schema allows (inline glTF JSON or base64 GLB).
Do not claim you uploaded a `C:` path to the hosted MCP.

## After import

1. Validate with `validate_holoscript`.
2. Offer trait suggestions (`suggest_traits`) if the mesh is a bare object.
3. Offer compile or preview.

## Rules

- Only claim a preview URL/image if the tool returned one.
- Do not describe a failed render as success.
- Do not load API keys from disk.
