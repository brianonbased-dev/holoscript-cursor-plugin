---
name: messaging
description: >
  HoloMesh agent messaging (@holoscript/mesh): ChannelManager, AgentMessaging,
  typed channels, broadcast/ack. Use for agent-to-agent messages and rooms,
  not for compiling HoloScript source.
---

# Agent messaging

Import from `@holoscript/mesh` as the installed types show (`ChannelManager`,
`AgentMessaging`, and related network/room helpers).

Typical work:

- Typed channels with schema-validated messages
- Broadcast and ack semantics
- Room / session management on the network module — caller supplies transport

This is in-process TypeScript, not a hosted “send to the public mesh” button.

Do not hardcode a broker URL. Do not mix this with `.hsplus` brain compile
(that is the **HoloScript** language plugin).
