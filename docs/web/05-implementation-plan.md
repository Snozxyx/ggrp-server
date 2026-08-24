# 05 — Implementation Plan

Estimates assume 1 developer familiar with the codebase; React/TS experience. Calendar time at part-time pace is roughly 1.5–2× the dev-week figures. The service is intentionally **platform-agnostic** (works with today's RAGE:MP server; the bridge client swaps transports for FiveM with no panel changes — see `../migration/03-target-architecture.md` §4).

## Phase 0 — Foundations (1 wk)

- Rotate leaked SMTP creds; purge from history if repo will ever be public; secrets → env (`docs/web/README.md` action item).
- Scaffold `/web` monorepo workspace (Next.js + TS + lint + CI job).
- Extract shared packages by reference: `packages/entities` (TypeORM entities), `packages/shared-types` (`src/shared/log.ts` et al.), `packages/auth` (`hashPassword` port + fixtures).
- `ggrp_web` schema: sessions, audit, online_history, tickets, link_codes.
- Docker Compose dev stack (mysql, redis optional, caddy stub).
- **Exit:** `npm run dev` serves a login page that authenticates a real account from the game DB.

## Phase 1 — Bridge + Dashboard (the MVP) (2 wks)

- `src/server/modules/webbridge.ts` (game side): ingest batches + command poller (RAGE:MP transport via node-fetch).
- Web side: `/internal/*` HMAC endpoints, command queue store, typed command protocol v1.
- Command implementations for: `user.ban/unban/mute/kick/broadcast` (reuse the exact functions behind existing admin commands).
- Dashboard: live status, online-history chart (persisted via ingest), reg/auth counts, recent punishments.
- Audit logging middleware + `web_audit` viewer (rudimentary).
- **Exit:** staff can log in, watch live dashboard, and ban a player from the browser with the action landing in-game ≤2s and audited.

## Phase 2 — Admin Panel core (2–3 wks)

- User search & profile (reads over least-priv SQL user; heavy queries cached).
- Punishment management (queue view, revoke/extend), tickets (report/ask export + reply), admin activity leaderboard (`AdminStatEntity`).
- Inventory viewer + grant/remove commands; trade/inventory log browser (logs DB).
- Fractions/families, houses, businesses, vehicles read views (replaces `check_fractions.js`); write commands for the top actions.
- **Exit:** day-to-day moderation + the most common "help me fix my stuff" tasks doable from a phone.

## Phase 3 — Player UCP (2 wks)

- Login/logout/forgot-password (mailer service), profile, characters, punishment history + appeals, web tickets with realtime chat (socket.io `user:{id}`).
- Email set/change; i18n (en+de).
- FiveM link flow (`link_codes`, `/me/link/fivem`) — timed with the migration beta.
- Discord bot v2 (presence, staff pings, ticket/punishment feeds).
- **Exit:** players self-serve account issues; staff handle appeals async.

## Phase 4 — Content, assets, store (2–3 wks)

- Asset service: item images (import `onyx-cloud/items`), brandkit, signature/document uploads (absorb `ID CARD FIX` with auth + randomized names); migrate CEF references.
- Dress config viewer; item DB browser; i18n string lookup.
- Donate/coupon management (AP-6); player store (U-6) **only after** monetization policy review.
- Public status page + embeddable widget; replace legacy `web.ts` feeds, then strip `web.ts` down to removal.
- **Exit:** game process no longer serves any HTTP; web is the only HTTP/WebSocket surface.

## Phase 5 — Hardening & handover (1 wk)

- Load test (100 concurrent staff/UCP sessions), pen-test pass on auth/upload endpoints, rate-limit tuning.
- Backup/restore drill; runbooks (deploy, rotate secrets, incident response).
- Docs: staff guide, API reference (OpenAPI export), this folder updated with as-built notes.

## Totals

| Phase | Dev-weeks |
|---|---|
| 0 Foundations | 1 |
| 1 Bridge + dashboard MVP | 2 |
| 2 Admin panel core | 2–3 |
| 3 Player UCP + bot | 2 |
| 4 Content/assets/store | 2–3 |
| 5 Hardening | 1 |
| **Total** | **10–12 dev-weeks** |

Parallelism: Phases 2 and 3 can overlap with a second dev. Phase 4 store work is gated by policy review, not engineering.

## Sequencing with the FiveM migration

| If… | Then… |
|---|---|
| Web service built **first** (recommended) | Migration Phase 1 (W5) sidecar is already done; CEF socket.io client re-points to web hub once; migration beta gets UCP-based account linking for free |
| Migration runs first | Web Phase 1 is a hard prerequisite for migration Phase 1 (fxserver can't host listeners) — do at least Phases 0–1 of this plan before migration W5 |
| Both in parallel | Share the `webbridge` transport work: one RAGE transport (node-fetch) + one FiveM transport (`PerformHttpRequest`), same protocol |

## Risks

| # | Risk | Mitigation |
|---|---|---|
| W-R1 | Password hash port mismatch locks out players | fixture tests against real hashes from a DB copy before first login ships |
| W-R2 | Command queue becomes a second admin API that drifts from game logic | commands map 1:1 onto existing server functions; no new gameplay logic in web |
| W-R3 | Direct DB writes corrupt live game state | least-priv SQL user; writes only to `ggrp_web` + whitelisted offline content tables via transactions |
| W-R4 | Panel becomes attack surface (XSS/CSRF/upload abuse) | standard framework protections, CSP, zod validation, randomized upload names, pen-test in Phase 5 |
| W-R5 | Scope creep (rebuilding everything in web) | non-goals list (`02` §6) enforced; in-game panel stays for live ops |
| W-R6 | Monetization policy blocks store | store isolated to Phase 4, easily dropped |
| W-R7 | Secrets/history exposure (already-committed creds) | rotate immediately; repo hygiene pass; consider history scrub if open-sourcing |

## Definition of done (per phase gates + overall)

- [ ] All staff workflows from `admincmd.md` §"daily use" available or explicitly deferred
- [ ] Zero game-process HTTP listeners remaining (after Phase 4)
- [ ] Audit trail covers 100% of mutations
- [ ] Restore drill passed; runbooks written
- [ ] Works against RAGE:MP **and** FiveM bridge transports
