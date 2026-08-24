---
name: plugins
description: >
  HoloScript domain libraries (packages/plugins): discover, list, and
  install trait packs for robotics, healthcare, energy, film, finance,
  and other verticals. Use when the user asks for a domain plugin, a
  trait pack, or to install/list HoloScript libraries beyond @holoscript/std.
---

# Domain libraries (plugins)

Use the **holoscript** MCP this plugin installed. Discover live
`discover_plugins` / `list_plugins` / `install_domain_plugin` /
`install_plugin` / `manage_plugin` tools with `tools/list`. If they are
missing, say the connected MCP does not expose plugin management and stop.
Do not invent a plugin catalog.

HoloScript domain plugins are **trait libraries + handlers**, not VS Code
extensions. Folders under `packages/plugins` are mixed: real, scaffolded,
stub, and a **template**. Only treat a plugin as loadable if
`discover_plugins` / `list_plugins` / `install_domain_plugin` says so.

## Routes

| Intent | Typical tools |
|---|---|
| What plugins exist? | `discover_plugins` |
| What is already installed? | `list_plugins` |
| Load a builtin vertical | `install_domain_plugin` with the live package name or alias |
| Sandbox-install custom plugin code | `install_plugin` |
| Enable / disable / uninstall | `manage_plugin` |

After a plugin is live, look up its traits with the **traits** skill
(`list_traits`, `explain_trait`). Compile domain blocks with the **compile**
skill (`holoscript_compile_healthcare`, `holoscript_compile_robotics`,
`holoscript_compile_iot`, `holoscript_compile_education`,
`holoscript_compile_music` — only if `tools/list` shows them).

## Honesty

- A directory named `*-plugin` is not proof it is wired into MCP.
- Stubs and the domain-plugin template are not production libraries.
- Hosted MCP cannot scan the user's plugin tree. Discovery reflects
  **the server's** tree or its builtin list.
- Do not install plugins that need network/filesystem permissions unless
  the user asked and the live schema lists those permissions.

## Rules

- Never paste a frozen plugin list.
- Never claim every vertical is loadable.
- Never print secrets from plugin code.
