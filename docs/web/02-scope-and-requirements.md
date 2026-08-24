# 02 — Scope & Requirements

Scope is split into modules so they can be built/delivered independently (order in `05-implementation-plan.md`). "Source of truth" column = where the logic/data lives today and must be interoperable with.

## 1. Admin Panel (AP) — staff only

RBAC mirrors in-game admin levels (`admin_level` 1–6, see `admincmd.md` "Permission Levels"). Panel permissions are a superset: each module/section maps to a minimum level, plus fine-grained flags where the game distinguishes (e.g. helper vs admin stats in `admin.stats.ts`).

### AP-1 Dashboard
- Live online (current, peak today, 7/30-day history), reg/auth counts (today/yesterday) — replaces `/api/fetchdata` consumer side.
- Server status (game process up, FiveM/RAGE epoch indicator), recent joins/leaves, active admins on duty.
- **Source:** `web.ts` counters (today in-memory → must persist history), `mp.players` equivalents.

### AP-2 User & account management
- Search accounts/characters (login, names, social/fivem ids, HWID/tokens, IP).
- Profile view: characters, money/bank, inventory, vehicles, houses, businesses, fraction/family, playtime, punish history, login history.
- Actions: ban/sban/aban, shban (HWID ban), unmute/unban, edit fields (with reason + audit log), delete/restore character, grant/revoke donate currency, password reset, unlink/link identifiers.
- **Source:** `user.ts` command implementations (server-authoritative — see *Action execution* in `03-architecture.md`), `admincmd.md` §Player Management.

### AP-3 Economy & inventory
- Item search across inventories, inventory editor (grant/remove/serial edit), market overview, transactions log (`TradeLogItem`), bank/card audit, chest contents.
- **Source:** `inventory.ts`, `market/`, `businesses/bank.ts`, logs DB `InventoryLogEntity`.

### AP-4 Moderation & justice
- Punishment queue: active bans/jails/mutes/warns with expiry, one-click extend/revoke.
- Ticket/report review (report & ask dialogs from in-game `chat.ts`), incl. history.
- Admin/helper activity leaderboard (`AdminStatEntity`, `REWARD_ADMIN_POINTS`).
- **Source:** `admin.stats.ts`, `chat.ts` dialogs, jail/mute records.

### AP-5 World & gameplay admin
- Fractions/families management (ranks, chests, garages — replaces `check_fractions.js` shell script), businesses & houses (ownership, price, sell), vehicles (spawn/delete/tune presets, owner transfer), jobs/events toggles.
- **Source:** `fractions/`, `families/`, `business.ts`, `houses.ts`, `vehicles.ts`.

### AP-6 Donate & monetization
- Donate currency grants, coupon management (`donateCoupon.ts`, `onetimePromocodes`), battle-pass season management, purchase log.
- ⚠️ Subject to Cfx.re/Rockstar roleplay monetization policy — same review as migration risk R11.

### AP-7 Logs & audit viewer
- Unified log browser over logs DB (action/inventory/trade), filters by player/item/date, export CSV.
- **Web-panel audit log (new):** every panel action recorded (who/what/before/after) — non-negotiable requirement.

### AP-8 Content tools
- Dress/clothing config viewer (read-only v1; editor v2 — replaces the missing `./editor` static tool), item DB browser with images (`onyx-cloud/items/*`), localization string lookup (the `lang` hash keys).

## 2. Player UCP — players

- **U-1 Auth:** login with game `login`+`password` (existing hash), sessions, optional 2FA later. Password reset via email (mailer) — requires email coverage audit.
- **U-2 Profile:** characters list + basic stats, money/bank totals (read-only), playtime, punishment history with appeal form.
- **U-3 Settings:** email set/change, language preference (server already ships de/es/en/kr/pl/rs — web UI must be i18n'd from day one, start with en+de).
- **U-4 Support:** view own tickets (report dialogs), open web ticket, chat async with staff (backs into AP-4).
- **U-5 Platform linking:** RAGE:MP ↔ FiveM account linking flow (implements `../migration/05-api-mapping-reference.md` §2.3 option A/B from the web side), Discord link (OAuth).
- **U-6 Store (phase 3):** donate currency purchase, catalog, balance & purchase history; redemption codes.

## 3. Public services

- **P-1 Status API/page:** online, peak, server name; embeddable widget (JSON + iframe) for Discord bots/websites; online-history persisted time-series (new table).
- **P-2 Content feeds:** business catalog, dress data (re-implement `web.ts` feeds with caching & sane CORS).
- **P-3 Asset service:** item images, brandkit, ID-card/document signatures (absorbs `WEB/Cloud/ID CARD FIX` with authenticated upload), banner/media for news.

## 4. Platform services (internal)

- **S-1 Realtime hub:** socket.io for panel dashboards, UCP live ticket chat; bridges in-game `SocketSync` events out.
- **S-2 Discord bot:** presence, staff pings (low-admin-online alert — currently commented out in `discord.stats.ts`), audit/punishment feeds, ticket notifications, link confirmations.
- **S-3 Mailer:** SMTP/API via env, templates, rate limits.
- **S-4 Game-server bridge:** authenticated channel panel → game server (command queue) and game → panel (event ingest). Required because the game process cannot host HTTP listeners (see `03-architecture.md`).
- **S-5 Health & monitoring:** liveness endpoints, structured logs, basic metrics (request rates, queue depth).

## 5. Non-functional requirements

| # | Requirement |
|---|---|
| NFR-1 | **Never trust the panel over the game:** mutations that affect live gameplay must be executed/validated by the game server (queue), not by direct DB writes — except bulk/offline jobs (dresses, item defs) which use transactions + audit |
| NFR-2 | All secrets via env/secret store; **no credentials in source** (fixes `mail.ts`, discord webhooks) |
| NFR-3 | Every mutating endpoint: authn + RBAC + rate limit + audit row |
| NFR-4 | Read-heavy endpoints cached (players online, catalogs, stats) |
| NFR-5 | i18n-ready UI (en, de first; reuse the game's language codes) |
| NFR-6 | Same MySQL data as the game (main + logs DBs); web gets its own DB user with least privileges; **separate schema only for web concerns** (sessions, audit, online history, tickets web copy) |
| NFR-7 | Deployable via Docker Compose next to fxserver; TLS terminated by reverse proxy (Caddy/Nginx) |
| NFR-8 | Works against both RAGE:MP (today) and FiveM (after migration) via the bridge abstraction — platform-specific adapters, one panel |
| NFR-9 | Audit log retention ≥ 180 days; GDPR-capable data export/delete for account data |
| NFR-10 | Mobile-friendly panel (staff check bans from phones) |

## 6. Explicit non-goals (v1)

- No gameplay control requiring sub-second latency (that stays in-game).
- No web-based character creation/editing (v2 candidate; needs `dress` tooling).
- No payment provider integration before policy review (AP-6/U-6 grants + coupons only).
- No replacement of the in-game AdminPanel CEF (both coexist; panel is for offline/async work).
