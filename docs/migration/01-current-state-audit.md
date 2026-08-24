# 01 — Current State Audit (RAGE:MP codebase)

All numbers below were measured directly in this repository (`grep` counts over `src/`, build config from `package.json`, runtime config from `conf.json`). They drive the effort estimates in `04-migration-plan.md`.

## 1. Scale

| Metric | Value |
|---|---|
| TypeScript/TSX source files | **1,104** |
| Total lines (TS/TSX) | **~327,600** |
| Server modules (`src/server/modules/`) | **146** |
| Client modules (`src/client/modules/`) | **128** |
| CEF components (`src/cef/components/`) | 100+ React components (React 17, Material-UI v4, MobX) |
| Node version pinned by RAGE:MP runtime | `.nvmrc` = `v12.22.12` (FiveM server embeds Node 16.x, optionally 22 — see §7) |

## 2. API surface usage (what the bridge must support)

| API | Occurrences | Where | Bridge status |
|---|---|---|---|
| `mp.events.add` | 143 server / 298 client | everywhere | ✅ core bridge feature |
| `mp.events.callRemote` / remote calls | 21 | client↔server | ✅ core bridge feature |
| `mp.game.*` natives (client) | **1,274 refs** | all client modules | ⚠️ hybrid native fallback — needs per-module verification |
| `mp.game.wait()` | **30 refs** | client | 🔴 bridge docs: blocks client render on FiveM — must refactor |
| `mp.gui.*` | 60 refs | client | ⚠️ partial (chat/input focus paths) — verify |
| `mp.joaat` | 30 refs | server+client | ✅ hash util, bridge implements |
| `mp.markers/colshapes/objects .new` | 29 refs (server) | houses, jobs, events | ✅ bridge feature |
| `mp.peds.new` (server) | 3 refs | advancedNpc etc. | ⚠️ peds not listed in bridge README coverage — verify |
| `mp.browsers.new` | 3 refs | client GUI bootstrap | ✅ bridge maps to NUI (needs `ui/host.html`) |
| `mp.storage` (client) | small (alerts settings in `src/client/index.ts`) | client | 🔴 no direct FiveM equivalent — shim (KVP or NUI localStorage) |
| `mp.console` | client boot | `src/client/index.ts` | ⚠️ shim `logWarning` etc. to `console` |
| `mp.discord` | 1 ref | client rich presence | 🔴 replace with FiveM `SetRichPresence` or no-op |
| `mp.events.delayInitialization` | 1 ref | `src/server/index.ts` (holds connections until modules load) | ⚠️ map to FiveM `playerConnecting` deferrals — verify bridge behavior |
| `takeScreenshot`, remote `eval` | 0 | — | ✅ none of the bridge's "dangerous" features needed |

## 3. Eventing architecture

- A homegrown RPC layer `CustomEvent` (`src/shared/custom.event.ts`, reimplemented per context in `src/server/modules/custom.event.ts`, `src/client/modules/custom.event.ts`, `src/cef/modules/custom.event.ts`) wraps `mp.events`, adds binary serialization (`system.fromBinary`), request/response and `registerCef`/`registerClient`/`triggerCef` semantics.
  - **Good news:** it rides entirely on `mp.events` + `player.call` + CEF `mp.trigger`, all of which the bridge provides. The protocol itself needs no change; only argument-size and ordering behavior must be verified.
- CEF → client uses `mp.trigger` (bridge CEF runtime supports `mp.events` and `mp.trigger`).
- Server chat (`src/server/modules/chat.ts`) is a dialog/ticket system on top of `CustomEvent`; the visible chat UI is a CEF component (`src/cef/components/Chat`). No `mp.events.addCommand` usage (0 hits) — commands are parsed in client/CEF code, so no bridge command layer dependency.

## 4. Persistence

| Layer | Details | Migration impact |
|---|---|---|
| TypeORM 0.2.45 + `mysql2`/`mariadb` | `src/server/modules/typeorm/`, entities in `src/server/modules/typeorm/entities/`; two connections (main DB + logs DB) | Runs on fxserver's embedded Node; **libuv thread gotcha** — see §7 |
| JSON "NoSQL" store | `nosql/` (boomboxes, ip cache, helper), `NoSQLbase` class; also runtime writes to `client_packages/dress.json.js` | File I/O via `fs` — bridge `fs-compat` plugin redirects cwd to the resource path; files must live inside the resource |
| Config files | `mysql.json`, `conf.json` | Move secrets to resource `.env` (bridge `env-loader`) or sidecar config |

## 5. Platform-specific seams (the actual migration work)

### 5.1 Identity & login
`src/server/modules/user.ts` (~L3856–4073):
```ts
let name  = player.socialClub;   // display name
let rgscid = player.rgscId;      // persistent account key
let hash  = player.serial;       // hardware id → acc.hash / hash_register
acc.social_id   = player.rgscId;
acc.social_name = player.socialClub;
```
Accounts are keyed on RAGE Social Club ID + HWID serial. FiveM has **no** `rgscId`; stable identifiers are `license`/`license2` (+ optional `steam`, `discord`, `xbl`, `live`, `fivem` tokens). → identity shim + account re-linking flow (see `05-api-mapping-reference.md`).

### 5.2 Voice
- `conf.json`: `"voice-chat": true`, `"voice-chat-sample-rate": 48000`.
- `src/server/modules/voice.ts`: `player.enableVoiceTo(target)` / `disableVoiceTo(target)`, `worldVoiceAdd/Remove/ChangeScope` remote events, talking indicators via `playerStartTalkingEvent`/`playerStopTalkingEvent`.
- `src/server/modules/radio.ts`, `phone.ts`: voice scopes/channels for radio & phone calls.
- FiveM has no built-in voice; standard solution is **pma-voice**. RAGE's per-listener routing model (`enableVoiceTo`) needs an adapter layer — see `03-target-architecture.md` §5.

### 5.3 Listening services (must move out of fxserver)
- `src/server/modules/web.ts` — **express** app: `express.json()`, `express-session`, `cors`, serves admin/stats/character-creator data, external IP discovery (`api.ipify.org`).
- `socket.io` server (dependency in `package.json`); CEF connects with `io('ws://<ip>:3402')` (`src/cef/modules/socket.io.ts`) for live-sync UI data.
- `discord.js` v12 bot (`src/server/modules/discord.stats.ts`).
- `nodemailer`, `resend` (mail), `node-fetch` (outbound HTTP — fine via fxserver Node).

fxserver resources are not a hosting platform for listening TCP services. → extract express + socket.io + discord bot into a **sidecar Node.js service** (`03-target-architecture.md` §4).

### 5.4 Custom content
- `client_packages/dlcpack.md` references the external **Onyx DLCPack** (addon vehicles/clothes) — not in this repo. On FiveM, addon content ships as resource `stream/` files; the pack must be converted/repacked.
- No `maps/` folder in the repo (server-side `SyncShape.ts` and object modules create world objects at runtime — those go through the bridge's object layer).

## 6. Build & delivery (today)

- `npm run build:server` → `packages/server/index.js` (single Parcel bundle, node target)
- `npm run build:client` → `client_packages/index.js` (single bundle)
- `npm run build:cef` / `build:sound` → `client_packages/cef/` (browser bundle + separate `sound.html` page)
- Per-language builds (`build:lang:*`) rewrite strings then rebuild (de/es/en/kr/pl/rs).
- ⚠️ **Two browser pages** (`index.html` + `sound.html` for the audio/boombox player) — confirm the bridge's NUI host supports multiple pages (open question Q4).

## 7. Runtime differences that will bite (fxserver Node)

Verified from FiveM docs (<https://docs.fivem.net/docs/scripting-manual/runtimes/javascript/>):

1. **Node 16.x embedded (default), Node 22 optional** via `node_version '22'` in `fxmanifest.lua`. Codebase is built for Node 12 — audit for Node 16+ deprecations (mostly harmless; `parcel 1.x` builds fine on external Node 18+).
2. **npm modules resolve from the resource's `node_modules/`** — ship `typeorm`, `mysql2`, `chalk`, etc. inside the resource (or use `dependencies` in a resource `package.json`).
3. **Thread affinity gotcha:** *"callbacks triggered by Node.js run on a separate libuv thread; CitizenFX natives can only be called on the main game thread"* → any TypeORM query continuation that touches `player.call`, `setVariable`, spawns, etc. must be wrapped in `setImmediate(...)`. This affects **every** DB-backed module (inventory, business, houses, market…). Expect a shared helper (`onMain(fn)`) + a sweep across modules. This is the single sneakiest source of "No current resource manager" crashes.

## 8. Boot sequence dependencies

`src/server/index.ts` sets `mp.events.delayInitialization = true` and only releases it after DB init, houses/vehicles/factions/market load, etc. On FiveM the equivalent is deferring `playerConnecting` until ready. Must be verified/ported early — it gates every other test.
