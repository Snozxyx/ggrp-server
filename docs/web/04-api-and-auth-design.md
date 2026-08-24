# 04 — API & Auth Design (v1 sketch)

Endpoint names are proposals for review; data shapes reference existing shared types (`src/shared/log.ts`). All routes prefixed `/api/v1`. All mutations return `{ status, data | error }` like the existing `/api/fetchdata` convention.

## 1. Authentication

### 1.1 Player (UCP)
```
POST /api/v1/auth/login            { login, password }
                                   → sets httpOnly session cookie
POST /api/v1/auth/logout
POST /api/v1/auth/forgot-password  { login | email } → mailer sends code (rate-limited)
POST /api/v1/auth/reset-password   { code, newPassword }   → updates accounts.password
                                     via command queue (game hash) or direct with shared hash fn
```
- Password verification uses the game's `hashPassword` algorithm (`packages/auth` port, fixture-tested).
- Optional (phase 2): Discord OAuth login bound to account via link flow.

### 1.2 Staff (Admin Panel)
- Staff log in with **game admin credentials** (`login`+`password`); RBAC resolved from `admin_level` (+ future `web_permissions` overrides in `ggrp_web.web_users`).
- Phase 2: TOTP required for level ≥ 4.

### 1.3 Machine (internal bridge)
- `Authorization: HMAC-SHA256(sharedSecret, timestamp + body)` + IP allowlist for `/internal/*`.

### 1.4 Socket auth
- Browser connects with ticket: `GET /api/v1/realtime/ticket` → one-time token passed to `io({ auth: { token } })`; rooms joined server-side per role (`role:admin`, `user:{id}`, `sync:{path}` for relaying in-game `SocketSync` streams).

## 2. REST surface (per module)

### Dashboard & public
```
GET  /api/v1/status                    → { online, peak, maxplayers, name, history[] }   (public, cached 10s)
GET  /api/v1/status/history?range=7d   → online_history series                            (public)
GET  /api/v1/catalog/business/:id      → re-implemented web.ts feed (public, cached)
GET  /api/v1/catalog/dress?male=1      → character-creator feed (public, cached)
```

### Users & characters (level 1+)
```
GET  /api/v1/admin/users?query=&page=   → search accounts/characters/IP/identifier
GET  /api/v1/admin/users/:id            → profile bundle (chars, money, punish, logins)
POST /api/v1/admin/users/:id/ban        { reason, expiresAt?, hwid? }        → command queue
POST /api/v1/admin/users/:id/unban      { reason }
POST /api/v1/admin/users/:id/mute|vmute { reason, minutes }
POST /api/v1/admin/users/:id/grant      { currency, amount, reason }          → donate currency
POST /api/v1/admin/users/:id/reset-password  → triggers mail/reset
POST /api/v1/admin/characters/:id/delete|restore
```

### Economy & inventory (level 2+)
```
GET  /api/v1/admin/items?query=          → item defs + image refs
GET  /api/v1/admin/inventory?owner=      → inventory of player/chest/vehicle
POST /api/v1/admin/inventory/grant       { ownerId, itemId, count, serial?, extra? }  → queue
POST /api/v1/admin/inventory/remove      { itemUid, count, reason }
GET  /api/v1/admin/market/listings       …market overview
GET  /api/v1/admin/logs/trade?filters    → TradeLogItem[] search (logs DB)
```

### Moderation & justice (level 1–2)
```
GET  /api/v1/admin/punishments?active=true&expand
POST /api/v1/admin/punishments/:id/revoke { reason }
GET  /api/v1/admin/tickets?status=open    → report/ask dialogs exported from game
POST /api/v1/admin/tickets/:id/reply      → routed back into game chat dialog or web-only
GET  /api/v1/admin/activity/admins?range=30d → AdminStatEntity aggregation (leaderboard)
```

### World & gameplay (level 3+)
```
GET/POST /api/v1/admin/fractions/:id     { ranks, members, chest, garage }   (replaces check_fractions.js)
GET/POST /api/v1/admin/houses/:id        { owner, price, locked }
GET/POST /api/v1/admin/businesses/:id
GET/POST /api/v1/admin/vehicles/:id      { owner, plate, tuning, impound }
POST /api/v1/admin/broadcast             { text, target }                    → queue
```

### Content & donate (level 4+)
```
GET/POST /api/v1/admin/dress             → dress config (v1 read-only, v2 editor)
GET/POST /api/v1/admin/coupons           → donateCoupon / promocodes1x mgmt
GET/POST /api/v1/admin/battlepass/season
GET  /api/v1/admin/i18n/strings?key=     → localization lookup (hash keys)
```

### Logs & audit (level 2+)
```
GET  /api/v1/admin/logs?category=action|inventory|trade&…   → unified log browser (logs DB)
GET  /api/v1/admin/audit?actor=&action=&range=              → ggrp_web.web_audit (panel actions)
GET  /api/v1/admin/logs/export.csv?…                        → staff-only, rate-limited
```

### UCP (player, session-scoped)
```
GET  /api/v1/me                     → profile summary (chars, balances read-only)
GET  /api/v1/me/characters
GET  /api/v1/me/punishments         → own history
POST /api/v1/me/appeal              { punishmentId, text }  → ticket
GET/POST /api/v1/me/tickets         → web tickets (+ messages via socket)
POST /api/v1/me/email               { email, code }        → set/change with mail verify
POST /api/v1/me/link/fivem          { code }               → migration linking (see ../migration/05 §2.3)
POST /api/v1/me/link/discord        → OAuth callback
GET  /api/v1/me/store/balance       → phase 3
```

### Internal bridge (`/internal/*`, HMAC)
```
POST /internal/ingest          { events: […] }        batches from game (online, auth counts, punishments, socketsync relays)
GET  /internal/commands?since= → { commands: […] }    typed queue items
POST /internal/commands/:id/ack { ok, result?, error? }
```

### Command types (versioned in `packages/shared-types`)
`user.ban`, `user.unban`, `user.mute`, `user.vmute`, `user.grant_currency`, `inventory.grant`, `inventory.remove`, `character.delete`, `character.restore`, `fraction.set_rank`, `business.set_owner`, `house.set_owner`, `vehicle.delete`, `broadcast.send`, `config.reload` — each maps 1:1 onto an existing server function (the same functions the in-game admin commands call).

## 3. Realtime events (socket.io)

| Room | Emitter | Payload |
|---|---|---|
| `public:status` | hub (from ingest) | online/peak updates (1–5s) |
| `role:admin` | hub | `punishment.created`, `ticket.new`, `command.ack:{id}` |
| `user:{accountId}` | hub | ticket replies, appeal status |
| `sync:{path}` | relay of game `SocketSync:<path>` | same JSON as CEF widgets get today |
| CEF compatibility | game CEF clients join existing rooms (`socket:joinroom`) | **unchanged protocol**; token-auth upgrade negotiated so old clients keep working during rollout |

## 4. Validation, rate limits, audit

- zod schemas per endpoint; unknown fields rejected.
- Rate limits: auth 5/min/IP; mutations 60/min/staff; exports 5/h; public feeds cached.
- Audit row for every mutation: `{ actorId, actorLevel, action, targetType, targetId, before, after, reason, ip, ua }` — written even when the queued command later fails (status tracked via `command.ack`).
- No PII in logs beyond what's needed; emails/IPs masked for level < 3 search results.

## 5. Versioning & compatibility

- `/api/v1` frozen once Phase 1 ships; additive changes only; breaking → `/v2`.
- The existing `web.ts` feeds stay mounted during transition (game keeps serving them until the CEF/tools consumers are switched to the new `/catalog/*` endpoints), then the express app in the game is reduced to nothing and removed (its removal is also required by the FiveM migration).
