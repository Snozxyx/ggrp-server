# 04 — Migration Plan (Phases, Workstreams, Estimates)

Rough order-of-magnitude effort for **1–2 developers already familiar with this codebase**. Calendar durations assume part-time hobby-team pace; halve them for full-time. Re-estimate after Phase 0 — the spike result can swing totals by ±40%.

## Strategy options considered

| Option | Description | Verdict |
|---|---|---|
| **A. Bridge-assisted port** | Run existing JS gamemode on FiveM via `ragemp-fivem-bridge`; write adapters for voice/identity/web; refactor edge cases | ✅ **Recommended.** Preserves 327k LOC, ~85–90% of code untouched. Risk concentrated in bridge maturity — mitigated by pinning + Phase 0 spike |
| B. Full rewrite on a FiveM framework (QBox/ESX/ox_core) | Reimplement systems natively in Lua/TS using framework ecosystems | ❌ Cost-prohibitive for 146 server systems + 128 client systems + 100 CEF components; 6–18 months; effectively a new product |
| C. Hybrid: bridge now, incremental native rewrite later | A, then progressively replace hot modules with native FiveM resources | 🟡 Valid as a *follow-up* strategy after cutover, not as the initial plan |

## Phase overview

| Phase | Name | Exit criteria | Est. effort |
|---|---|---|---|
| 0 | Spike / feasibility | Go/no-go checklist (see `06` §2) all green or consciously accepted | 1–2 wks |
| 1 | Infrastructure skeleton | Gamemode resource boots on fxserver; DB connected; deferrals work; bridge pinned | 2–3 wks |
| 2 | Login & core loop | Character select/create, spawn, chat, HUD/CEF over NUI, inventory basics | 3–4 wks |
| 3 | Systems bring-up | Module-by-module verification/fix; voice adapter; natives audit | 4–8 wks |
| 4 | Content & parity | DLCPack streamed; anti-cheat; admin tooling; performance | 2–4 wks |
| 5 | Beta & cutover | Closed beta, account migration executed, dual-run, cutover | 3–4 wks |
| | **Total** | | **≈ 15–25 weeks** part-time (~2–3 months full-time pair) |

## Phase 0 — Spike (go/no-go) 🔬

Goal: cheapest possible validation of every "unknown" that could kill Option A.

1. Local fxserver (latest artifacts) + txAdmin; `server.cfg` with OneSync on.
2. Download pinned bridge release; create `resources/ggrp-spike` per bridge getting-started (`fxmanifest.lua`, `ui/host.html`).
3. Boot the **real** server bundle (`packages/server/index.js`) against a **copy** of the DB:
   - TypeORM init inside fxserver (Node 16 vs `node_version '22'` — test both)
   - `mp.events.delayInitialization` behavior; fall back to `playerConnecting` deferrals
   - `fs-compat`: nosql + dress.json.js paths
   - **libuv gotcha:** trigger a TypeORM query then `player.call` in the continuation → reproduce/verify the `setImmediate` fix
4. Boot the real client bundle; join with FiveM client: `playerReady`, camera/loading screen, basic natives sanity (spawn a vehicle, draw a marker).
5. CEF smoke: load `ui/` build via host.html, `mp.trigger` round-trip, `sound.html` second page (Q4).
6. Voice: stand up pma-voice standalone; confirm call channels + talking state (Q5).
7. Identity: print identifiers available for a joined player (`license2`, tokens) (Q6).
8. Ping the bridge Discord about peds support + big-gamemode experiences (Q3, Q7).

**Deliverable:** `docs/migration/phase0-results.md` with the checklist verdicts. **Anything red → re-plan before Phase 1.**

## Phase 1 — Infrastructure skeleton 🏗️

Workstreams:

- **W1 — Resource packaging.** `fxmanifest.lua` (bridge @-imports, `node_version '22'`, `bridge_world_vehicles 'yes'`, `files` for ui/), resource `package.json` + `node_modules` strategy, CI artifact job (zip: gamemode + pinned bridge + pma-voice).
- **W2 — Config & secrets.** `mysql.json` → resource `.env` (env-loader); `conf.json` → `server.cfg` mapping (see `05` §4); logs DB connection.
- **W3 — Boot gating.** Port `delayInitialization` semantics to `playerConnecting` deferrals ("server is starting…" message).
- **W4 — Thread-affinity helper.** Add `onMain(fn)` util (`setImmediate` wrapper); sweep DB-backed modules and wrap native-touching continuations. Mechanical but wide (biggest single source of random crashes).
- **W5 — Sidecar v1.** Extract express (`web.ts`), socket.io, discord bot into `web-sidecar/` (Docker compose service); define fxserver↔sidecar exchange (HTTP pull queue, `03` §4). CEF CORS config for `ws://ip:3402`.
- **W6 — Voice foundation.** Add `pma-voice` resource; adapter plugin skeleton (`03` §5).

**Exit:** `ensure ggrp-gamemode` boots clean on a fresh fxserver; DB queries + a marker/vehicle spawn work in game; joining player gets deferred until modules load.

## Phase 2 — Login & core loop 🔑

- **W7 — Identity shim.** `IdentityService` (`05` §1); new columns on `accounts` (`fivem_license`, `fivem_tokens`); first-join account creation path; HWID logic re-pointed to tokens.
- **W8 — Spawn flow.** `playerReady`/`user.ts` login, character select & creator (CEF), dimension/position handling, camera loading screen (`cameraLoadingScreen.ts`). Reconcile bridge `spawnmanager` with our flow (disable ours? disable plugin's?).
- **W9 — CEF over NUI.** Ship full CEF build into `ui/`; browser path fixes in `gui.ts` (3 `mp.browsers.new` sites); cursor/focus handling (`mp.gui.*`, 60 refs); `sound.html` page; socket.io CEF → sidecar round-trip.
- **W10 — Chat & HUD.** CEF Chat component through NUI; command input; HUD/speedometer/phone-sync events flow (`hud:*`, `phone:*`).
- **W11 — Core RPC verification.** `CustomEvent` binary payloads end-to-end at realistic sizes (inventory sync, market data).

**Exit:** a player can register/login, create a character, spawn, chat, see HUD, open inventory — on a FiveM client.

## Phase 3 — Systems bring-up 🧩

Approach: burn-down list of the 146 server modules grouped by dependency & risk; verify each in-game, fix or shim. Priority order (by player impact):

| Wave | Systems (examples) | Known specific work |
|---|---|---|
| 3.1 | Inventory, items, crafting, market, bank/economy | — |
| 3.2 | Vehicles: garages, shops, tuning, fraction garages | `vehicle-sync` + `world-vehicles` verification; fuel/damage persistence |
| 3.3 | Houses, business, real estate, chests | server objects/colshapes (29 refs) |
| 3.4 | Fractions, families, gangwar/islandBattle, dispatch | — |
| 3.5 | Jobs, farming, diving, hunting, races, duels | — |
| 3.6 | Phone (calls/sms), radio, megaphone | voice adapter completion |
| 3.7 | Casino, board games, battle pass, donate shop | donate/web hooks via sidecar |
| 3.8 | Admin suite, jail, prison, anti-cheat logging | txAdmin integration for bans |
| 3.9 | Events (halloween/newYear), pets, smoking, autopilot | long-tail natives |

Parallel workstreams:
- **W12 — Natives audit:** run through the 1,274 `mp.game.*` refs grouped by module; log fallback misses (bridge logs unresolved natives); report/patch upstream or shim locally.
- **W13 — `mp.game.wait` refactor:** all 30 sites → async/tick pattern.
- **W14 — Client shims:** `mp.storage`, `mp.console`, `mp.discord` (`03` §7).
- **W15 — Ped-dependent systems:** advancedNpc, character.creator peds (pending Q3).

**Exit:** all P0 systems playable on a staging server; known-issues list exhausted or scheduled.

## Phase 4 — Content & parity 🎨

- **W16 — DLCPack → FiveM streaming** (addon vehicles/clothes as `stream/` resources; verify handling/drawable IDs our `customization.ts`/dress data relies on).
- **W17 — Anti-cheat & security review** (`03` §8): ban system migration to txAdmin, event validation sweep, `sv_scriptHookAllowed 0`, resource provenance.
- **W18 — Performance:** 40+ slot load test (bots/staff), entity culling vs RAGE `stream-distance: 500`, DB query profiles, CEF perf under NUI.
- **W19 — Admin/ops parity:** admincmd.md features vs txAdmin; scheduled restarts; monitoring (txAdmin + sidecar healthchecks).

**Exit:** feature-parity checklist signed off; load test at target slot count passes.

## Phase 5 — Beta & cutover 🚀

1. **Closed beta** on public FiveM server (whitelist), RAGE:MP server stays live (dual-run).
2. **Account migration dry-run** on a DB copy (`05` §3), then live re-linking flow for beta testers.
3. **Open beta** — announce, collect crash/UX reports, weekly patch cadence.
4. **Cutover:** final data migration window (schema is shared-compatible), DNS/redirect RAGE:MP launcher → FiveM connect link, keep RAGE:MP read-only for 2–4 weeks as rollback.
5. **Post-cutover:** decommission RAGEMP binaries (`ragemp-server.exe`, `linux_x64.tar.gz`, `RestartOnCrash.exe`), archive branch, start Option C backlog (incremental native rewrites where the bridge limits us).

## What we deliberately do NOT change

- MySQL schema (except additive identity columns), TypeORM entities
- `CustomEvent` RPC protocol & serialization
- React CEF app (only browser-path constants + CORS target)
- Game design/balancing data, localization system (`lang.js` per-language builds stay)

## Estimation summary

| Workstream cluster | Effort (dev-weeks) |
|---|---|
| Ph0 spike | 1–2 |
| Infra (W1–W6) | 2–3 |
| Login/core (W7–W11) | 3–4 |
| Systems bring-up (W12–W15 + waves) | 4–8 |
| Content/parity (W16–W19) | 2–4 |
| Beta/cutover | 3–4 (mostly calendar) |
| **Total** | **15–25 dev-weeks** |

Contingency: bridge instability or a big natives long-tail is the top variance source (see `06` §1).
