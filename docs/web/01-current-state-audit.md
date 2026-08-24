# 01 — Current State Audit (web functionality inside the server files)

Everything below exists **inside the RAGE:MP server process or as loose folders** today. The unified web service replaces or absorbs each item.

## 1. HTTP API — `src/server/modules/web.ts` (176 lines)

Express app, listens on `WEB_DATA_PORT_INTERNAL/EXTERNAL = 63222` (`src/shared/web.ts`).

| Route | Method | Purpose | Notes |
|---|---|---|---|
| `/api/fetchdata` | GET | Daily stats: `regToday`, `authToday`, `regYesterday`, `authYesterday`, `serverData { online, maxplayers, peak, name, … }` | CORS **restricted to `https://admin.onyx-gta.ru`** — the original project's admin panel, **not present in this repo**. Counts computed from `UserEntity` (`date_reg` between day boundaries) every 60s (`updateOnline()`) |
| `/business/catalog?id=` | GET | Business shop catalog (items + dynamic pricing via `businessDefaultCostItem`) | CORS `*` |
| `/personage/dress?male=` | GET | Character-creator clothing list (`dress.data`, `forCreate` filter) | CORS `*` |
| `/dress/data` | GET | Full dress/clothing config dump | CORS `*` |
| `/editor` | GET | Static dir `./editor` (dress editor tooling) | folder absent in repo |
| `/declaration` | GET | Static `./src/declaration` (TS type decls for external tools) | |

Also present: `express-session` middleware (unused by any route above), external-IP discovery via `api.ipify.org` cached in `nosql/` (`ip` store), `incrementAuthCounter()` export (login counting).

**Verdict:** a data feed for an admin panel that doesn't exist; no write endpoints, no real auth, no admin functionality.

## 2. Realtime — socket.io embedded in the event system

- Server: `src/server/modules/custom.event.ts` (`import * as socketIo from "socket.io"`) — socket.io server on **port 3402**.
- Client (CEF): `src/cef/modules/socket.io.ts` — connects `io('ws://<server-ip>:3402')`, joins rooms (`socket:joinroom`), bridges socket events ↔ game events (`socket:event:call:client` → `CustomEvent.triggerClient("socket:server", …)`).
- In-process pub/sub: `src/server/modules/socket.sync.web.ts` (`SocketSyncWeb`) — CEF components subscribe to paths (`webcomponent:subscribe`), server pushes live updates (`SocketSync:<path>`). Consumers include live online/server-list widgets and stats components (`src/cef/components/SocketSync/`, `AnimateNumber/`).
- Data contracts for stats already typed in `src/shared/log.ts`: `FetchedData`, `ServerData`, `UserTableData`, `UserData`, `AdminItem`, `LogItem`, `TradeLogItem`, `MyData`.

**Verdict:** infrastructure works but is game-internal only; no web client can consume it; no auth on the socket.

## 3. Administration today (no web)

- **In-game CEF panel**: `src/cef/components/AdminPanel/index.tsx` — action menu (stats, choice, ban, aban, kick, kill, fullhp, cmute, vmute, freeze, tp, tpm, sp, …) over `CustomEvent` calls.
- **Chat commands**: `admincmd.md` — 50+ commands across permission levels 1–6 (player management, punishments, teleportation, economy, vehicle, house, fraction, event tools…).
- **Admin activity tracking**: `src/server/modules/admin.stats.ts` — per-admin/helper points (tickets closed, kicks, jails, warns, bans, mutes) persisted to the **logs DB** (`AdminStatEntity`) every 3 min; helper stats in `nosql/helper/stats/<date>`.
- **Logs**: `src/server/modules/logs.ts` + `src/server/modules/typeorm/entities/` — `LogItemsEntity`, `InventoryLogEntity`, `AdminStatEntity` in a separate logs DB (`logs.sql`); in-game viewer (`logs:open`), 200 entries/key in memory.
- **Maintenance via shell**: root scripts `check_fractions.js`, `fix_dress_data.js`, `restore_dress_data.js` connect straight to MySQL using `mysql.json` — these are de-facto admin ops run on the host.

**Verdict:** every administrative capability exists as game commands or SQL; none is exposed safely to staff outside the game.

## 4. Accounts & auth capabilities relevant to the web

From `src/server/modules/user.ts` and `user_section.txt`:

- `accounts` table has `login`, `password` (hashed via `account.hashPassword`), plus social bindings (`social_id`, `social_name`, `hash`) and `email` usage via mailer.
- `getAccount(login, password)` (user.ts L3826) — credential lookup already implemented.
- HWID/serial tracking (`acc.hash`), admin levels (`admin_level`), ban/warn records in DB.

**Verdict:** web login can reuse game credentials directly; no OAuth needed for v1 (Discord OAuth optional later). Password hashing must be reused bit-for-bit (same `hashPassword` implementation) — port the function or authenticate through a shared service.

## 5. Discord bot — `src/server/modules/discord.stats.ts`

- `discord.js` v12 client updating presence with `{online}/{maxplayers}`; an admin-notification webhook block exists but is commented out.
- **Verdict:** minimal; becomes part of the unified service with far more duties (notifications from panel actions, reports, linking).

## 6. Mail — `src/server/modules/mail.ts`

- nodemailer SMTP (`mail.mailseven24.de:587`) with **hardcoded user + password in source**; a commented-out Resend alternative also contains an API key.
- Used for verification/support mails.
- **Verdict:** 🔴 secrets must be rotated & moved to env; mailer belongs in the web service.

## 7. Stray web apps & assets

| Item | What | Issues |
|---|---|---|
| `WEB/Cloud/ID CARD FIX/` | express + fileUpload app (port 3000), `POST /signature/load` accepting file uploads + static file serving (`files/files/signatures/…`) | Orphaned "fix" utility; unauthenticated upload; fixed filename from query (`document_name`) — overwrite/traversal risk; runs as separate process |
| `WEB/Cloud/onyx-cloud/` | `items/Item_1..N.png` (610 item images) + `onyxfiles/` | Just a folder; needs to become a proper static asset store the panel/UCP reference |
| `brandkit/` | logos | same |
| Root stubs: `admin-panel-test.html`, `menu-test.html`, `browser-test-mock.js` | 0-byte placeholders | delete |

## 8. Data sources available to the web service (already persisted)

- **Main DB** (`server.sql`): accounts, users/characters, inventory items, vehicles, houses, businesses, fractions/families, market, donate, promocodes, battle pass, tickets…
- **Logs DB** (`logs.sql`): action logs, inventory logs, admin stats.
- **nosql JSON stores**: helper stats, boomboxes, ip cache.
- **In-memory only today** (must start persisting for dashboards): online history/peak (`serverData`), auth/reg counters.

## 9. What does NOT exist yet (the build list)

- Any admin web UI or write API
- Any player-facing web/UCP
- Session/auth for web users; RBAC
- Online-history persistence & time-series dashboards
- Donate storefront / web payment flow (game has `donate.ts`, coupons, battle pass — all in-game)
- Support ticket web interface (in-game dialogs exist: report/ask chats in `chat.ts`)
- CDN/asset service, file storage abstraction
- Public status page / server list embedding
