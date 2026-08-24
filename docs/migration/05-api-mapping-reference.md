# 05 — API, Identifier & Config Mapping Reference

Working tables used throughout Phases 1–3. `Status` reflects the bridge docs as of writing — re-verify against <https://ragemp-fivem-bridge.vercel.app/> after each bridge release bump.

## 1. Runtime & entity API mapping

| RAGE:MP (server) | FiveM / bridge equivalent | Status |
|---|---|---|
| `mp.events.add(name, fn)` | bridge → `AddEventHandler`/`on` | ✅ bridge |
| `player.call(name, args)` | bridge → `TriggerClientEvent`/`emitNet` | ✅ bridge |
| `mp.events.callRemote` (client→server) | bridge → `emitNet` | ✅ bridge |
| `player.setVariable(k,v)` | state bags (`Entity(src).state.set`) | ✅ bridge |
| `mp.players.forEach/at/exists` | bridge pool over `GetPlayers` | ✅ bridge |
| `mp.vehicles.new(model, pos, opts)` | bridge + `world-vehicles` plugin (opt-in!) | ✅ with plugin |
| `mp.objects.new` / `mp.markers.new` / `mp.colshapes.new` / `mp.blips.new` / `mp.checkpoints.new` / `mp.pickups.new` | bridge primitives | ✅ bridge |
| `mp.peds.new` (server) | ❓ not in documented coverage | ❓ Q3 |
| `mp.events.delayInitialization` | `playerConnecting` deferrals (`deferrals.defer/update/done`) | ❓ Q1 — port if unsupported |
| `player.socialClub` | `GetPlayerName(src)` / stored name | 🔧 IdentityService |
| `player.rgscId` | `license2` identifier | 🔧 IdentityService |
| `player.serial` (HWID) | player `tok_*` tokens (multi) | 🔧 IdentityService |
| `player.enableVoiceTo / disableVoiceTo` | pma-voice adapter | 🔧 W6 |
| `mp.joaat(str)` | hash util | ✅ bridge |
| `console.log`, `setInterval`, `require('typeorm')`… | fxserver embedded Node (16 default / `node_version '22'`) | ✅ with W4 thread-affinity wrapper |
| listening express / socket.io | sidecar process | 🔧 W5 |

| RAGE:MP (client) | FiveM / bridge equivalent | Status |
|---|---|---|
| `mp.events.add/callRemote/call` | bridge | ✅ |
| `mp.game.*` (1,274 refs) | bridge hybrid native fallback (RAGE name → FiveM PascalCase global + return reshape) | ⚠️ verify per module (W12) |
| `mp.game.wait()` (30 refs) | 🔴 blocks render on FiveM — refactor to tick/async (W13) | 🔧 |
| `mp.players.local` | bridge local player wrapper | ✅ bridge |
| `mp.browsers.new(path)` | bridge → NUI (`ui/host.html` required) | ✅ bridge (paths: `client_packages/cef/...` → resource `ui/...`) |
| browser `.execute()` / `.call()` | bridge browser API + procs | ✅ bridge (verify JS-injection paths) |
| CEF `mp.trigger(name, ...)` / `mp.events.call` | bridge CEF runtime (`_bridge.js` in host page) | ✅ bridge |
| `mp.gui.chat.*`, `mp.gui.cursor/show` | bridge chat/cursor helpers | ⚠️ verify focus & chat integration |
| `mp.storage.data` / `flush()` | 🔴 shim → `SetResourceKvp*` (W14) | 🔧 |
| `mp.console.logWarning` etc. | shim → `console` | 🔧 |
| `mp.discord.updatePresence` (1 ref) | `SetRichPresence` or no-op | 🔧 |
| `mp.vector3`, `mp.game.joaat` | bridge utils | ✅ bridge |

## 2. Identity migration (accounts)

Current binding in `accounts` (see `user.ts` L3942–3951): `social_id` (rgscId), `social_name`, `hash` (HWID serial), `social_id_register`/`social_name_register`/`hash_register`. FiveM keys players on `license`/`license2` (+ `steam`, `discord`, `xbl`, `live` when present; `tok_*` hardware tokens).

### 2.1 Schema changes (additive, dual-run safe)

```sql
ALTER TABLE accounts
  ADD COLUMN fivem_license VARCHAR(64) NULL,
  ADD COLUMN fivem_tokens  JSON NULL,          -- ["tok_...", ...]
  ADD COLUMN linked_at     INT NULL,           -- unix ts of first FiveM link
  ADD COLUMN fivem_name    VARCHAR(64) NULL,   -- GetPlayerName at link time
  ADD UNIQUE INDEX idx_accounts_fivem_license (fivem_license);
-- keep social_* columns untouched for rollback / RAGE dual-run
```

### 2.2 Login flow change (W7)

```
FiveM playerConnecting:
  src → identifiers → license2, tokens
  if accounts.fivem_license == license2  → login (existing account)
  elif account matches legacy social_id via link-code/email → bind & login
  else → registration path (same UX as today's first join)
HWID checks (bans/multi-account) read fivem_tokens (match-any) instead of player.serial
```

### 2.3 Re-linking options for existing players (pick during Phase 2)

| Option | UX | Effort | Notes |
|---|---|---|---|
| **A. In-game code (recommended)** | Player runs `/linkfivem` on the RAGE:MP server (still live during beta) → gets 6-char code → enters it on first FiveM join | ~2 days | Requires RAGE:MP server online during migration window; safest proof-of-ownership |
| B. Email OTP | Code emailed to registered address | ~2–3 days | Only works where verified emails exist — audit `accounts` email coverage first |
| C. Admin manual link | Staff binds accounts on request | ~0 | Fallback for edge cases; combine with A or B |

## 3. Migration execution notes

- Take a DB backup; run schema changes with `ALTER` above (online, additive).
- Dry-run the full link flow on a staging copy of the live DB before beta.
- Do **not** wipe/transform existing rows — legacy columns keep RAGE:MP rollback working.
- After cutover + retention window: optional cleanup migration dropping `social_*` columns (separate decision).

## 4. `conf.json` → `server.cfg` mapping

| conf.json | server.cfg / platform | Notes |
|---|---|---|
| `"maxplayers": 500` | `sv_maxclients 500` | >48 slots requires OneSync (`onesync on`); up to 2048 supported |
| `"name": "[GGRP] GG Roleplay"` | `sv_hostname "…"` + `sv_project`/`sv_projectDesc` | shows in FiveM server list |
| `"gamemode": "roleplay"` | `sv_gameMode` / tags `sv_tags "roleplay,rp"` | listing metadata |
| `"language": "en"` | `sv_locale` | our own i18n (6 languages) unaffected |
| `"port": 22005` | `endpoint_add_tcp/udp "0.0.0.0:30120"` | FiveM default 30120; one TCP + one UDP |
| `"stream-distance": 500` | native FiveM entity culling (`#` onesync settings) | behavior differs; verify gameplay-critical streaming (houses/interiors) |
| `"announce": false` | list on cfx.re server list (default) + `sv_master1` | dev staging: keep unlisted |
| `"csharp": "disabled"` | n/a | drop |
| `"allow-cef-debugging": true` | NUI devtools via FiveM client console | dev only |
| `"voice-chat": true, "voice-chat-sample-rate": 48000` | pma-voice config (`voice.lua`) | W6 |
| `"enable-events-logging": true` | our `Logs` module + txAdmin logs | keep parity |

Plus new FiveM-only requirements: `sv_licenseKey` (free key from <https://keymaster.fivem.net>), txAdmin setup (port 40120), fxserver artifacts version pinning, `sv_scriptHookAllowed 0`.

## 5. Events/naming cheat-sheet for devs

| Concept | RAGE:MP | FiveM |
|---|---|---|
| server→client event | `player.call('name', [args])` | `TriggerClientEvent('name', src, ...args)` |
| client→server event | `mp.events.callRemote('name', ...)` | `emitNet('name', ...)` |
| CEF→client | `mp.trigger('name', ...)` | NUI callback `RegisterNUICallback` (bridge abstracts) |
| per-player synced var | `player.setVariable` | state bag `Entity(src).state` |
| command | (we parse in CEF chat) | `RegisterCommand` (we keep CEF parsing) |
| tick | `mp.events.add('render', fn)` | `setTick(fn)` / `CreateThread` |
| deferred connection hold | `delayInitialization` | `playerConnecting` + `deferrals` |
