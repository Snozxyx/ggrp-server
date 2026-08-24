# 03 — Target Architecture

## 1. High-level topology

```
                    ┌────────────────────────────────────────────────┐
                    │ Host (Docker Compose)                          │
                    │                                                │
 Staff/Players ───► │  Caddy/Nginx (TLS) ──► ggrp-web (this service) │
 (browser)          │      │                    │                    │
                    │      │                    ├── Next.js UI       │
                    │      │                    │   (panel + UCP)    │
 Discord ◄──────────┼──────┼──────────────────── ├── API (REST)      │
 (bot gateway)      │      │                    ├── socket.io hub    │
                    │      │                    ├── workers          │
                    │      │                    └── asset/file store │
                    │      │                                         │
                    │      ▼                                         │
                    │  MySQL (main DB + logs DB, shared with game)   │
                    │      ▲                                         │
                    │      │ read + offline jobs (least-priv user)   │
                    │  ┌───┴──────────────────────────────────────┐  │
                    │  │ game server (RAGE:MP today → FiveM)      │  │
                    │  │  bridge agent inside the gamemode:       │  │
                    │  │   - outbound: HTTP POST events → web     │  │
                    │  │   - inbound:  poll command queue (HTTP)  │  │
                    │  └──────────────────────────────────────────┘  │
                    └────────────────────────────────────────────────┘
```

## 2. Application (ggrp-web)

**Stack decision (recommended):**

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js (React + TypeScript)** | Panel + UCP in one app; SSR not critical but file-routing/API routes keep one deployable; team already knows React 17/MUI (CEF) — pick MUI v5 or keep v4 look |
| API | Next.js API routes for v1; split into Fastify service when load demands | one process v1, extraction path defined |
| Realtime | socket.io server (already the in-game protocol) | CEF code (`cef/modules/socket.io.ts`) keeps working against the new hub with zero game changes |
| ORM | TypeORM (same as game) **reusing the game's entities** from `src/server/modules/typeorm/entities/` | shared types = no drift; import from a shared package (see §5) |
| Workers | BullMQ + Redis (optional v1; `setInterval` jobs acceptable) | online-history snapshots, cache warming, mail queue |
| Discord | discord.js v14 (game uses v12 — bot moves out of game anyway) | modern gateway, slash commands |

Monorepo layout inside this repo (workspace):

```
/web                    ← new top-level folder (sibling of src/)
├── apps/
│   └── ggrp-web/       ← Next.js app (panel + UCP + public)
├── packages/
│   ├── entities/       ← game TypeORM entities (imported/moved, shared)
│   ├── shared-types/   ← src/shared/log.ts types etc. (FetchedData, LogItem…)
│   ├── auth/           ← hashPassword port, session/RBAC helpers
│   └── bridge-client/  ← typed client for the game-server bridge (S-4)
└── docker-compose.yml  (web + redis + caddy; game server optional member)
```

## 3. Data access & ownership

| Concern | Owner | Rules |
|---|---|---|
| Live gameplay mutations (ban online player, grant item, set fraction rank) | **game server** via command queue | panel never writes these rows directly |
| Offline/bulk content (dress configs, item defs, coupons, localization) | **web** with transactions + audit | game reloads on next boot or via reload command |
| Reads (profiles, logs, stats) | web (read-only SQL user) | heavy queries hit replica/caches |
| Web-native data (sessions, web audit, tickets, online history, link codes) | web's own schema `ggrp_web` | never touched by game |

New web-owned tables (in `ggrp_web` schema):
`sessions`, `web_users` (staff accounts + 2FA later), `web_audit(actor, action, target, before, after, ip, ua)`, `online_history(ts, online, peak)`, `web_tickets`, `web_ticket_messages`, `link_codes(code, account_id, expires)`, `asset_files`.

## 4. Game-server bridge (S-4) — the critical piece

Two channels, both HTTPS to the web service; the game side is a small module inside the gamemode (`src/server/modules/webbridge.ts` — new):

1. **Event ingest (game → web):** game POSTs batches (`/internal/ingest`) — auth counters, online snapshots, punishments applied in-game, chat/report events, `SocketSync` payloads to relay. Batching 1–5s; retry queue in memory/nosql.
2. **Command queue (web → game):** panel enqueues commands (`ban`, `grant_item`, `set_fraction_rank`, `broadcast`, `reload_config`…); game polls `GET /internal/commands?since=` every 0.5–2s, executes via existing server functions (same code paths as admin commands → **one source of truth**), acks results; panel shows pending/ack state.

Design rules:
- Commands are **typed + versioned** (`packages/shared-types`), idempotent where possible (client-supplied command id).
- Auth via shared secret (HMAC) + allowlist of game server IP; mTLS later.
- Same design works on RAGE:MP (module does `node-fetch` — already a dependency) and FiveM (fxserver Node runtime `PerformHttpRequest`/fetch) — only transport helper differs. The **CEF socket.io client keeps connecting to the web hub** (port 3402 preserved) with a token auth upgrade.
- Latency budget: 0.5–2s poll is fine for admin actions (NFR-1 beats speed).

## 5. Code sharing with the game

- Extract `src/shared/*` type files + TypeORM entities into `packages/` **by reference first** (tsconfig path aliases into `src/`), physically move later — avoids a big-bang refactor while preventing type drift.
- `hashPassword` must be identical: copy the exact implementation into `packages/auth` with a fixture test against known hashes (so web login accepts existing game passwords).

## 6. Deployment

- Docker Compose: `caddy` (TLS, auto-HTTPS) → `ggrp-web` → `mysql`, `redis` (optional). Game server joins same compose network (or host network) — bridge traffic never leaves the host.
- Environments: `dev` (local, fake ingest), `staging` (against DB copy), `prod`.
- CI: existing repo CI gains a `web` job (lint, typecheck, tests, build image) — artifact alongside the gamemode zip from the migration plan.
- Backups: MySQL dumps + `ggrp_web` + asset store volume; restore drill in Phase 1.

## 7. Security architecture summary

- Sessions: httpOnly cookies; staff accounts separate from player accounts, with level-mapped RBAC (AP permissions) + optional TOTP.
- Player UCP auth: game credentials (§5 hash reuse) — no passwords stored web-side beyond what `accounts` already holds.
- Every route behind middleware chain: authn → RBAC → validation (zod) → rate-limit → audit (mutations).
- Asset uploads (signatures, images): authenticated, content-type sniffing, randomized stored names, size caps (fixes `ID CARD FIX` issues).
- Secrets: `.env`/compose secrets; rotation runbook; **immediate rotation of the currently committed SMTP creds** (see README action items).
