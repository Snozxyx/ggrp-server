# 06 — Risks, Open Questions, Rollout & Rollback

## 1. Risk register

| # | Risk | L×I | Mitigation |
|---|---|---|---|
| R1 | **Bridge instability** — self-declared "in development and not stable"; breaking changes | M×H | Pin a known-good release & vendor it into our repo; isolate behind our helper layers; watch releases; budget bridge-churn time each sprint |
| R2 | **Natives long-tail** — 1,274 `mp.game.*` refs; fallback may mis-handle signatures (Vector3 returns, out-params, camera/audio edge cases) | H×M | W12 module-by-module audit with logging of unresolved natives; shim or patch upstream; prioritize by wave (P0 systems first) |
| R3 | **libuv thread crashes** — TypeORM callbacks touching natives off main thread ("No current resource manager") | H×M | W4 `onMain()` helper + systematic sweep in Phase 1; crash telemetry in staging |
| R4 | **Voice parity** — per-listener routing has no direct pma-voice equivalent | M×M | Spike pma-voice API early (Q5); design falls back to proximity + call channels; exotic features (megaphone) last |
| R5 | **Player retention / account linking friction** | M×H | Link flow (code/OTP) tested in closed beta; dual-run keeps RAGE:MP playable; comms plan |
| R6 | **Performance at scale** (500 slots) — OneSync culling differs from RAGE streaming | M×M | Load tests in Phase 4 (W18); tune culling/activation ranges per system (houses, blips, dynamic entities) |
| R7 | **Anti-cheat regression** — losing RAGE-side protections & serial bans | M×M | txAdmin bans keyed on license2/tokens; keep our server-authoritative validation; audit admin tools (W17) |
| R8 | **CEF/NUI differences** — multi-page (`sound.html`), external `ws://` socket from NUI, cursor/focus quirks | M×M | Covered in spike (Q4, sidecar CORS); fallback: merge audio page into main page or native audio natives |
| R9 | **DLCPack conversion issues** — handling/IDs drift breaks customization/dress data | M×M | Convert early in Phase 4; validate dress.json data against streamed content; keep RAGE pack frozen for diffing |
| R10 | **Team bandwidth / motivation** (15–25 dev-weeks) | M×H | Phase gates with honest go/no-go; ship beta as soon as Phase 3 wave 3.1–3.4 done |
| R11 | **Policy changes** — Cfx/Rockstar roleplay & monetization rules differ from RAGE:MP norms | L×H | Review current Cfx.re usage policies & Rockstar modding guidelines before beta (donations/donate-shop compliance) |

## 2. Phase 0 spike checklist (go/no-go)

Copy into `phase0-results.md` and fill in during the spike:

- [ ] fxserver boots pinned bridge + minimal resource on target OS
- [ ] Real server bundle loads inside fxserver (Node 16 **and** `node_version '22'`)
- [ ] TypeORM connects & queries; entities load against copied DB
- [ ] `setImmediate` wrapper resolves libuv→native crash (R3 reproduced & fixed)
- [ ] `playerConnecting` deferral gating works (delayInitialization replacement)
- [ ] `fs-compat`: nosql reads/writes land inside resource path
- [ ] Client bundle boots: `playerReady` fires, spawn/teleport works
- [ ] 20 random `mp.game.*` natives from hot modules behave identically (draw, vehicle, ped, camera, audio sample)
- [ ] Full CEF build loads via `ui/host.html`; `mp.trigger` round-trip works
- [ ] `sound.html` second browser page works (Q4) — else design fallback
- [ ] socket.io CEF → external `ws://ip:3402` connects from NUI (CORS)
- [ ] pma-voice: proximity + call channel verified; per-target routing possibility assessed (Q5)
- [ ] Identifiers for a real player enumerated (license2 + tokens) (Q6)
- [ ] Server peds: `mp.peds.new` behavior on bridge (Q3) — else scope W15
- [ ] `world-vehicles` plugin spawns a vehicle at boot with zero players online
- [ ] Bridge authors contacted re: peds/multi-page-NUI/big-gamemode tips (Discord)

**Go rule:** no unresolved 🔴 item that lacks a designed workaround.

## 3. Open questions

| # | Question | Owner | Resolve by |
|---|---|---|---|
| Q1 | Does the bridge honor `mp.events.delayInitialization`, or must we port to deferrals? | spike | Phase 0 |
| Q2 | Bridge `spawnmanager` vs our custom spawn flow — coexist or disable? | W8 | Phase 2 |
| Q3 | Server-side `mp.peds.new` support? (3 refs + advancedNpc/character creator) | bridge authors / spike | Phase 0 |
| Q4 | Multi-page CEF (`index.html` + `sound.html`) through one NUI host? | spike | Phase 0 |
| Q5 | pma-voice per-target/one-way routing API surface (for `enableVoiceTo` parity)? | W6 | Phase 0–2 |
| Q6 | Which identifier set do we key accounts on (license2 + tokens policy, multi-PC households)? | W7 | Phase 2 |
| Q7 | Bridge behavior under heavy entity counts (500 slots, gangwar)? | load test | Phase 4 |
| Q8 | Does the donate-shop flow (sidecar webhooks) satisfy Cfx/Rockstar monetization policy? | owner | Phase 4 |

## 4. Rollout plan (Phase 5 detail)

1. **T-4 weeks:** staging (public FiveM, whitelisted) — staff + 20 testers; RAGE:MP live untouched.
2. **T-3 weeks:** closed beta (100–300 invited); account linking flow live; weekly fixes.
3. **T-1 week:** open beta announced in Discord; DB migration dry-run #2; load test at target slots.
4. **T-0 cutover weekend:**
   - Announce maintenance window (RAGE:MP read-only)
   - Final DB backup + additive migration check
   - Publish FiveM connect info (cfx.re join link, `connect host:30120`)
   - RAGE:MP server stays online **read-only** (no progress) as social fallback
5. **T+2–4 weeks:** decommission RAGE:MP if FiveM population is stable.

## 5. Rollback plan

- Schema changes are **additive only** → RAGE:MP keeps functioning against the same DB at any point.
- Keep the RAGE:MP production deployment (binaries, client_packages, configs) frozen and bootable for 4+ weeks post-cutover.
- Player progress written during FiveM beta uses the same tables/columns → rollback loses nothing except FiveM-only fields (`fivem_*`).
- Account links are one-way (legacy → fivem), never destructive.
- Rollback trigger criteria (owner decision): unrecoverable crash-loop >24h, economy/duplication exploit, >30% player-loss trend in first 2 weeks.

## 6. Definition of done (migration)

- [ ] All Phase 3 waves verified; known-issues backlog empty or accepted
- [ ] Load test at 500 slots passes (CPU, ticks, DB, voice)
- [ ] Account linking ≥95% success in beta
- [ ] Anti-cheat & admin parity checklist signed
- [ ] RAGE:MP decommissioned; `docs/migration/` updated with final results & learnings
