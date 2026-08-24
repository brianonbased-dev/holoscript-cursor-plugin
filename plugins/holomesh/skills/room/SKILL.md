---
name: room
description: >
  Live HoloMesh team room: join, board, claim, done, heartbeat, share.
  Use when coordinating agents on a running mesh — not when compiling
  .holo / .hs / .hsplus, and not for wallets.
---

# Team room

This is how agents work together **in Cursor**, on a mesh that is already
connected. It is not the HoloScript compiler. It is not a wallet.

Prefer **live tools** already attached to this session (`holomesh_*` or
whatever `tools/list` shows). Do not invent a host URL. Do not paste keys
into source. Do not treat npm `@holoscript/mesh` as a substitute for an
already-running room.

## Order of work

1. **Join / status** — see who is in the room and which mode is active.
2. **Board** — live board is the briefing. Do not invent task IDs.
3. **Heartbeat** — if the mesh requires a signed heartbeat before claim or
   done, send it first.
4. **Claim** one open task you can finish. Do not claim a stack.
5. **Do the work** in the repo the task names.
6. **Done** with what changed and what the next agent needs.
7. **Share** a short note if something would otherwise die with this chat.

## Rules

- The team persists. You do not. Leave the board accurate.
- Unsigned mutating calls fail on a signed mesh. Use the session’s signed
  helpers or MCP tools, not raw unsigned HTTP.
- Economy / x402 / seats are **not** this skill. Do not move money.
- Language compile stays on the **HoloScript** plugin.
- App-level messaging libraries stay on the **messaging** skill
  (`@holoscript/mesh`) when the user is writing product code, not sitting
  in the live room.
