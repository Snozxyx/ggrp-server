# GGWORLD (ggrp-server) → FiveM Migration Plan

Status: **PLAN ONLY — no code changes yet.**
Scope: migrate the RAGE:MP JavaScript/TypeScript roleplay gamemode (`GGWORLD / ONYX v3.14.159`) to a FiveM (Cfx.re) server, using [`adriantandara/ragemp-fivem-bridge`](https://github.com/adriantandara/ragemp-fivem-bridge) as the compatibility layer.

## Why this is feasible

This gamemode is a *very good fit* for the bridge approach:

| Factor | Status |
|---|---|
| Language | 100% JavaScript/TypeScript on server + client (bridge is **JS-only**) |
| Build output | Parcel already bundles to single-file entrypoints (`packages/server/index.js`, `client_packages/index.js`) — exactly what the bridge's migration guide recommends for module-graph-heavy projects |
| Database | TypeORM + MySQL/MariaDB. FiveM's fxserver embeds a customized **Node.js 16.x runtime on the server** (Node 22 optional via `node_version '22'`), so `require('typeorm')`, `mysql2`, etc. can resolve from the resource's `node_modules/` — the ORM layer can stay almost untouched |
| UI | React CEF using `mp.trigger` / `mp.events` from CEF — the bridge ships a CEF runtime and maps `mp.browsers.new` onto FiveM NUI |
| Events | ~440 `mp.events.add` registrations ride on the bridge's event layer; the `CustomEvent` RPC wrapper (binary-serialized) sits *on top of* `mp.events` and needs no protocol change |

## What will NOT come for free (the real work)

1. **Voice chat** — RAGE:MP built-in voice (`player.enableVoiceTo` / `disableVoiceTo` in `src/server/modules/voice.ts`, `radio.ts`, `phone.ts`) has no FiveM equivalent; needs a **pma-voice adapter**.
2. **Player identity / accounts** — login is bound to `player.socialClub`, `player.rgscId`, `player.serial` (see `src/server/modules/user.ts` ~L3856–4073). FiveM uses different identifiers (`license2`, tokens). Requires an identity shim + a one-time **account re-linking flow** for existing players.
3. **Listening services** — the gamemode hosts an **express** HTTP app (`src/server/modules/web.ts`, express-session, admin/stats endpoints) and a **socket.io** server that the CEF connects to (`ws://ip:3402`, `src/cef/modules/socket.io.ts`). fxserver resources must not (and realistically cannot) host listening TCP services → move to a **sidecar Node.js process**.
4. **Client natives** — 1,274 `mp.game.*` references rely on the bridge's hybrid native fallback; each subsystem needs in-game verification. 30 uses of `mp.game.wait()` are explicitly called out by the bridge docs as blocking the client render loop on FiveM and must be refactored.
5. **Custom content** — the external Onyx DLCPack must be repacked as FiveM streaming resources.
6. **Platform config** — `conf.json` → `server.cfg` / txAdmin; RAGEMP anti-cheat assumptions need review.

## Recommended strategy

**Bridge-assisted port** (Option A in `04-migration-plan.md`): keep the codebase, run it on FiveM through the bridge, replace platform-specific seams (voice, identity, web services) with small adapters, and treat a full rewrite on QBox/ESX/ox_core (Option B) as rejected on cost grounds (~327k LOC across 1,104 files).

## Documents in this folder

| Doc | Contents |
|---|---|
| [`01-current-state-audit.md`](01-current-state-audit.md) | What this codebase actually uses (measured, with file paths & counts) |
| [`02-bridge-compatibility.md`](02-bridge-compatibility.md) | What the bridge covers, what it doesn't, and how each gap maps to this repo |
| [`03-target-architecture.md`](03-target-architecture.md) | Target FiveM architecture: resources, sidecar service, NUI, voice, identity |
| [`04-migration-plan.md`](04-migration-plan.md) | Phased plan, workstreams, effort estimates, acceptance criteria, strategy options |
| [`05-api-mapping-reference.md`](05-api-mapping-reference.md) | RAGE:MP → FiveM API/identifier/config mapping tables + account migration SQL |
| [`06-risks-open-questions.md`](06-risks-open-questions.md) | Risk register, Phase-0 spike checklist, rollout & rollback strategy |

## Key references

- Bridge repo: <https://github.com/adriantandara/ragemp-fivem-bridge>
- Bridge docs (single source of truth): <https://ragemp-fivem-bridge.vercel.app/>
- Bridge Discord: <https://discord.gg/RFxYBeEN8H>
- FiveM JS runtime (Node on server, npm modules): <https://docs.fivem.net/docs/scripting-manual/runtimes/javascript/>
- FiveM server docs: <https://docs.fivem.net/docs/server-manual/>

> ⚠️ The bridge authors currently label the project **"in a state of development and is not stable."** Phase 0 of the plan is a deliberately cheap go/no-go spike before committing to anything.
