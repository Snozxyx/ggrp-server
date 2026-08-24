# Unified Web Service — Admin Panel & Companion Services (Plan)

Status: **PLAN ONLY — nothing built yet.**
Scope: design **one unified web service** ("ggrp-web") that replaces the scattered, half-existing web functionality currently embedded in the RAGE:MP server files, and becomes the companion platform for the game server (today RAGE:MP, tomorrow FiveM — see [`../migration/`](../migration/README.md)).

> ⚠️ Note: this service is exactly the "sidecar" required by the FiveM migration plan
> ([`../migration/03-target-architecture.md` §4](../migration/03-target-architecture.md)). Building it is
> **migration-enabling work**: fxserver cannot host listening HTTP/WebSocket services, so everything below
> must move out of the game process anyway. Building it first = zero wasted effort.

## Why "unified"

Today's web surface is fragments living inside the game server process:

| Fragment | Where it lives today | Problem |
|---|---|---|
| Stats feed API | `src/server/modules/web.ts` → `/api/fetchdata` (CORS-locked to a long-gone `admin.onyx-gta.ru` panel) | The actual admin panel website **does not exist in this repo** — the feed has no consumer |
| Live data hub | socket.io server embedded in `src/server/modules/custom.event.ts` (`ws://ip:3402`) + `SocketSyncWeb` pub/sub (`src/server/modules/socket.sync.web.ts`) | Serves in-game CEF widgets; not usable by any external web app |
| Admin tools | In-game CEF `AdminPanel` (`src/cef/components/AdminPanel/`) + 50+ chat commands (`admincmd.md`) + shell scripts (`check_fractions.js`, `fix_dress_data.js`, `restore_dress_data.js`) run directly against MySQL | No out-of-game administration at all |
| Discord bot | `src/server/modules/discord.stats.ts` | Online presence only, half-disabled |
| Mailer | `src/server/modules/mail.ts` | ⚠️ **Hardcoded SMTP credentials committed to the repo** |
| ID-card/signature service | `WEB/Cloud/ID CARD FIX/` (separate express app, port 3000) | Orphaned "FIX" app, separate process, no auth |
| Item image assets | `WEB/Cloud/onyx-cloud/items/` (610 PNGs) | Bare folder, no CDN/service |
| Activity/stats data | `admin.stats.ts` → logs DB; `nosql/` JSON stores | Data exists, nothing reads it on the web |

The unified service consolidates all of this into **one deployable app** with one auth system, one UI, one ops surface.

## What we will build (modules)

1. **Admin Panel** — users/accounts/characters, inventory & economy, punishments (ban/warn/mute/jail), logs & audit, fractions/families, businesses/houses/vehicles, donate management, admin/helper activity stats, live server dashboard. RBAC mirroring in-game admin levels 1–6.
2. **Player UCP (User Control Panel)** — login with existing game credentials (`accounts.login` + hashed `password` already exist — `getAccount(login, password)` in `src/server/modules/user.ts` L3826), profile & characters, punishment history, settings, **RAGE:MP → FiveM account linking**, support tickets.
3. **Public API & content feeds** — server status/online history, business catalog, dress/character-creator data (re-implements the existing feeds properly).
4. **Realtime hub** — socket.io for live dashboards + relaying the in-game `SocketSync` streams to web clients.
5. **Discord bot** — online presence, staff notifications, ticket/audit relays, (later) link-by-Discord.
6. **Asset & document service** — item images, ID-card/signature storage (replaces `ID CARD FIX`).
7. **Mailer service** — transactional mail via env-configured SMTP/API (replaces `mail.ts`).

## Documents in this folder

| Doc | Contents |
|---|---|
| [`01-current-state-audit.md`](01-current-state-audit.md) | Inventory of every web-ish fragment in the server files (paths, ports, endpoints, data types) |
| [`02-scope-and-requirements.md`](02-scope-and-requirements.md) | Module-by-module functional scope, roles/RBAC, non-functional requirements, i18n |
| [`03-architecture.md`](03-architecture.md) | Target architecture: app, API, realtime, DB access, game-server bridge, deployment |
| [`04-api-and-auth-design.md`](04-api-and-auth-design.md) | Auth design (web login, Discord OAuth, linking), REST/socket API surface, audit logging |
| [`05-implementation-plan.md`](05-implementation-plan.md) | Phased delivery plan, effort estimates, dependencies on the FiveM migration, risks |

## Immediate actions (independent of any build decision)

- 🔴 **Rotate the leaked SMTP credentials** in `src/server/modules/mail.ts` (password committed in plain text) and move mail config to env vars. Same for any other secrets found in the repo (`discord.stats.ts` webhooks).
- Freeze `WEB/Cloud/ID CARD FIX` write access (it accepts unauthenticated file uploads to a fixed path — path-traversal/file-overwrite risk worth a look even if it stays internal).
