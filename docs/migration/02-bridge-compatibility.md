# 02 — Bridge Compatibility Assessment

Source: [`adriantandara/ragemp-fivem-bridge`](https://github.com/adriantandara/ragemp-fivem-bridge) — README, docs site <https://ragemp-fivem-bridge.vercel.app/> (getting-started, migration, architecture, plugins, configuration, NUI/CEF pages), commit history (196 commits, active as of Jul 2026), and its own production notes.

> Project status per its own banner: **"Bridge is in a state of development and is not stable."**
> JavaScript gamemodes only; TypeScript declarations included for IDE support (we compile with Parcel, so this is fine).

## 1. How the bridge works

- Installed as a **shared FiveM resource**; loaded first via `@` imports:

```lua
-- resources/ggrp-gamemode/fxmanifest.lua
fx_version 'cerulean'
game 'gta5'

server_scripts {
  '@ragemp-fivem-bridge/server.js',
  'server/index.js'          -- our parcel bundle from packages/server
}

client_scripts {
  '@ragemp-fivem-bridge/client.js',
  'client/index.js'          -- our parcel bundle from client_packages
}
```

- Bridge initializes `globalThis.mp`, then maps `mp.*` onto FiveM primitives: `emitNet` events, natives, state bags (for `setVariable`), NUI callbacks (for `mp.browsers`).
- Migration guide's rule: *"If files depend on each other at import-time, bundle."* → we already bundle (single `index.js` per side), so we use the bundled mode.
- NUI: create `ui/host.html` containing `<script src="https://cfx-nui-ragemp-fivem-bridge/ui/_bridge.js"></script>`; `mp.browsers.new(...)` then works through FiveM NUI.
- `server.cfg`: `ensure ragemp-fivem-bridge` **before** `ensure ggrp-gamemode`.

## 2. Coverage vs. this codebase

| Our usage | Bridge support | Assessment |
|---|---|---|
| `mp.events.add/call/callRemote`, `player.call` | Core | ✅ Works; verify arg size/serialization of our binary `CustomEvent` payloads |
| `player.setVariable` / `mp.players.forEach` etc. | Core (state bags) | ✅ |
| Pools & entities: players, vehicles | Core | ✅ (+ `vehicle-sync` plugin for cosmetic state / late joiners) |
| `mp.markers`, `mp.colshapes`, `mp.checkpoints`, `mp.blips`, `mp.pickups`, `mp.objects`, dummies | Core | ✅ (29 server-side refs) |
| `mp.vehicles.new` with **no players nearby** | `world-vehicles` plugin — **opt-in**: `bridge_world_vehicles 'yes'` | 🔧 Required: `Vehicle.spawnPlayersVehicles()` spawns all owned vehicles at boot |
| `mp.peds.new` (server, 3 refs) | **Not listed** in README coverage | ❓ Open question Q3 — verify; fallback is porting those to client-side peds or bridge plugin |
| Client natives `mp.game.*` (1,274 refs) | **Hybrid native fallback**: unimplemented RAGE natives resolve to FiveM PascalCase globals at runtime, with return reshaping (multi-output & Vector3) via a generated NATIVE_SHAPES map; thenable guard for awaited natives | ⚠️ Biggest verification surface; expect a long tail of edge cases (camera, audio, draw calls, interiors, weapon components). Test per module (Phase 3) |
| `mp.game.wait()` (30 refs) | Bridge production note: **blocks the client in render on FiveM** | 🔴 Refactor to `while`+`wait` in a `setInterval`/tick pattern or async/await — 30 sites, known list |
| CEF: `mp.trigger`, `mp.events.call` in browser | CEF runtime (`mp.events`, `mp.trigger`) via `ui/host.html` | ✅ Protocol compatible; page/path layout must be adapted (Q4: multi-page, `sound.html`) |
| `mp.browsers.new` (3 refs) | NUI mapping | ✅ with `ui/host.html`; check `browser.url`/path assumptions (`client_packages/cef/...` → resource `ui/`) |
| `mp.joaat` (30) | Implemented | ✅ |
| `mp.gui.*` (60) | Partial | ⚠️ chat focus (`mp.gui.execute`, `chat:push`, cursor toggles) — verify against bridge chat docs/examples |
| Voice: `enableVoiceTo/disableVoiceTo` | **Not covered** (no voice in bridge README/docs) | 🔴 Build pma-voice adapter plugin (see `03` §5) |
| `player.socialClub/rgscId/serial` | Unlikely to be meaningful on FiveM | 🔴 Identity shim (`05` §1) |
| `mp.storage` (client) | Not covered | 🔴 Small shim: KVP (`SetResourceKvp`) or NUI localStorage |
| `mp.console` | Not covered | 🔴 Trivial shim |
| `mp.discord` (1 ref) | Not covered | 🔴 `SetRichPresence` or no-op |
| `mp.events.delayInitialization` | Unknown | ❓ Q1 — map to `playerConnecting` deferrals if unsupported |
| `fs` / `process.cwd()` file access (nosql, dress.json.js) | `fs-compat` plugin redirects cwd to resource path | ✅ Keep files inside the resource |
| `.env` secrets | `env-loader` plugin | ✅ Move `mysql.json` creds to resource `.env` |

## 3. Bridge plugins we will use

| Plugin | Default | Our decision |
|---|---|---|
| `fs-compat` | on | **Keep** — nosql JSON store & runtime file writes |
| `env-loader` | on | **Keep** — DB credentials, API keys |
| `spawnmanager` | on | **Verify** — our spawn flow is fully custom (`user.ts`); if it fights our flow, disable and reuse our own |
| `vehicle-sync` | on | **Keep** — cosmetic vehicle state to late-streaming clients (applies to our persistent spawned vehicles) |
| `world-vehicles` | off | **Enable** (`bridge_world_vehicles 'yes'`) — boot-time vehicle spawn needs it |

## 4. Bridge production notes that apply to us

From the bridge docs "Important Production Notes":
- Treat client-side events and arguments as **untrusted input** — matches our anti-cheat posture; keep server authority (we already are server-authoritative via `CustomEvent` handlers).
- Remote `eval` and raw native `invoke` are **disabled by default** — we use neither (0 refs) → keep them disabled.
- `mp.gui.takeScreenshot` requires `screenshot-basic` — we don't use it (0 refs).
- `mp.game.wait()` — see above, must refactor.

## 5. Bridge maturity risk & mitigation

- Self-declared unstable; ~20 stars; active development (196 commits, recent native/ped/object fixes). Breaking changes are possible.
- Mitigations:
  1. **Pin/vendor the bridge**: commit the built bridge resource into our repo (or a fork) at a known-good release instead of tracking `main`.
  2. Wrap the bridge boundary: keep all our code behind our own `CustomEvent`/helper layers so bridge swaps stay localized.
  3. Subscribe to the bridge Discord/releases; budget a small "bridge churn" allowance per sprint in Phases 2–4.
  4. Phase 0 spike (see `06` §2) validates the riskiest unknowns *before* the team commits.
