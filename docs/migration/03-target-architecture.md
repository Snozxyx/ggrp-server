# 03 — Target Architecture (FiveM)

Target topology after migration. Guiding rules:

1. **Gamemode logic stays in the resource** (the big win — 327k LOC survives).
2. **Anything that listens on a port moves to a sidecar process.**
3. **Platform seams get adapters**, not rewrites: voice, identity, storage, rich presence.
4. **Server stays authoritative**; FiveM client remains untrusted (bridge production note + our anti-cheat).

## 1. Process topology

```
                        ┌──────────────────────────────────────────────┐
                        │  Windows/Linux host (Docker Compose optional)│
                        │                                              │
 Players ──30120──►    │  ┌────────────────────────────────────────┐  │
 (FiveM client)        │  │ fxserver (FiveM server, txAdmin)       │  │
                       │  │  resources:                            │  │
                       │  │   ragemp-fivem-bridge (pinned build)   │  │
                       │  │   ggrp-gamemode                       │  │
                       │  │     ├─ server/index.js  (parcel out)   │  │
                       │  │     ├─ client/index.js  (parcel out)   │  │
                       │  │     ├─ ui/ (CEF build + host.html)     │  │
                       │  │     ├─ node_modules/ (typeorm, mysql2…)│  │
                       │  │     ├─ nosql/ (JSON store)             │  │
                       │  │     └─ .env (DB creds, keys)           │  │
                       │  │   pma-voice                            │  │
                        │  └───────────────┬────────────────────────┘  │
                        │                  │ 127.0.0.1:3306            │
                        │                  ▼                           │
                        │          MySQL / MariaDB (unchanged schema)  │
                        │                                              │
                        │  ┌────────────────────────────────────────┐  │
                        │  │ sidecar: ggrp-web (plain Node.js)      │  │
                        │  │  ├─ express app (from web.ts)          │  │
                        │  │  ├─ socket.io server (:3402)           │  │
                        │  │  ├─ discord.js bot (discord.stats.ts)  │  │
                        │  │  └─ nodemailer / resend mailer         │  │
                        │  └───────────────┬────────────────────────┘  │
                        └──────────────────┼───────────────────────────┘
                                           │
              NUI (browser in FiveM client)┘  ws://<server-ip>:3402  (CORS-allowed)
              Admin/staff browser ──────────── HTTP  (express endpoints)
```

## 2. Resource layout (`resources/ggrp-gamemode`)

```
ggrp-gamemode/
├── fxmanifest.lua          # @-imports bridge first; node_version '22'; bridge_world_vehicles 'yes'
├── package.json            # npm deps for server runtime (typeorm, mysql2, …)
├── node_modules/           # shipped or installed at deploy
├── server/index.js         # ← npm run build:server output (packages/server/index.js)
├── client/index.js         # ← npm run build:client output (client_packages/index.js)
├── ui/
│   ├── host.html           # bridge NUI host (per bridge getting-started)
│   ├── index.html          # ← client_packages/cef/index.html build
│   ├── sound.html          # ← second CEF page (boombox audio) — see Q4
│   └── …                   # built CEF assets (js/css/img)
├── nosql/                  # JSON store (moved from server root)
├── .env                    # DB creds, Discord token, mail creds (env-loader)
└── stream/                 # converted DLCPack content (addon vehicles etc.)
```

`server.cfg` (sketch):

```cfg
ensure ragemp-fivem-bridge
ensure pma-voice
ensure ggrp-gamemode

endpoint_add_tcp "0.0.0.0:30120"
endpoint_add_udp "0.0.0.0:30120"
sv_maxclients 500            # from conf.json maxplayers (OneSync required >48)
onesync on                   # required for server entities at 500 slots
sv_scriptHookAllowed 0       # anti-cheat default
# sv_licenseKey / sv_hostname / txAdmin setup per FiveM docs
```

`conf.json` → `server.cfg` mapping table is in `05` §4.

## 3. Data & persistence

- **MySQL schema unchanged.** TypeORM entities keep running; the resource connects via `mysql2` to the same DB (host on localhost for latency).
- **Additive columns only** for identity (see `05` §2) — enables dual-running RAGE:MP + FiveM during beta without schema forks.
- `nosql/` JSON store and runtime file writes (`dress.json.js`) live inside the resource; `fs-compat` makes relative paths work. Note: files are per-resource — define backup/restore procedure for `nosql/`.
- Logs DB (second TypeORM connection) unchanged.

## 4. Sidecar service `ggrp-web` (new, small)

> **Update:** this sidecar has since been fully designed as the **unified web service** (admin panel, player
> UCP, realtime hub, Discord bot, mailer, assets) in [`../web/`](../web/README.md). Build that instead of a
> minimal relay — it fulfils this sidecar role 1:1 and removes even more code from the game process.

Extract from the gamemode process into a standalone Node app (can live in this repo under `web-sidecar/`):

| Component | Extracted from | Notes |
|---|---|---|
| express HTTP API | `src/server/modules/web.ts` | same routes: admin stats, character-creator dress data, etc. |
| socket.io server | socket.io dependency used by CEF sync | keep port 3402 so CEF code unchanged; set `cors` to allow NUI origin |
| Discord bot | `src/server/modules/discord.stats.ts` | token via env |
| Mailer | nodemailer/resend usage | via env |

**Bridge channel between fxserver and sidecar:** fxserver → sidecar over HTTP (`PerformHttpRequest` / node-fetch to `http://127.0.0.1:3403/rpc`), sidecar → fxserver via a restricted HTTP endpoint (fxserver can't listen → **poll or reverse channel**). Two options:

- **A (recommended):** sidecar is dumb data relay; gamemode polls a small command queue over HTTP on a timer (100–500ms) — simple, no new ports on fxserver.
- **B:** sidecar pushes by writing to a queue table in MySQL; gamemode polls DB. Simpler network story, slightly more DB load.

Either way, the exchange surface is small (stats pushes, chat/discord bridges, admin actions). The CEF keeps its direct socket.io connection to `:3402` (external URL, CORS-enabled) — zero CEF changes.

## 5. Voice: pma-voice adapter

RAGE model used by the codebase: server explicitly routes per-listener (`enableVoiceTo`/`disableVoiceTo`), plus radio/phone scopes. FiveM standard: **pma-voice** (mumble-based, proximity by default, call/radio channels).

Adapter design (`voice-adapter` — a bridge plugin / small resource):

1. **Proximity world voice:** RAGE's "world voice within N meters" → pma-voice native proximity; `worldVoiceAdd/Remove/ChangeScope` events (`src/server/modules/voice.ts`) become no-ops for proximity beyond setting `voiceProximity` range (maps `microphoneVolumeCustom` dist).
2. **Phone/radio calls:** map the existing call-session logic (phone.ts/radio.ts) to pma-voice **call channels** (`setCallChannel`) and **radio channels**.
3. **Targeted one-way voice** (e.g. megaphone/streamer features): requires per-target routing — confirm pma-voice API surface during spike (Q5); worst case implement via a short-lived call channel or a tiny custom mumble client in the sidecar.
4. **Talking indicators:** `playerStartTalkingEvent` already flows via regular events → keep; pma-voice exposes `isTalking` state to sync UI.
5. Config: 48kHz (`voice-chat-sample-rate` today) matches pma-voice defaults.

Estimated effort: 1–2 weeks incl. testing (W6 in `04`).

## 6. Identity & account linking

- Replace `player.socialClub / rgscId / serial` reads with an **IdentityService** shim (single file, all call sites already clustered in `user.ts`):
  - `socialClub` → `GetPlayerName(src)` (or last-used character name for display)
  - `rgscId` → `license2` identifier (stable per player+PC, our new account key)
  - `serial` (HWID) → FiveM player tokens (`tok_*`, multiple) — store list, match any for HWID checks
- One-time re-linking for existing accounts: in-game code from RAGE:MP server (kept running during beta) → entered on first FiveM login; or email OTP; details + SQL in `05` §2–3.

## 7. Client-side shims (small, one file)

```ts
// shims loaded before client bundle
mp.storage   → resource KVP (SetResourceKvp/GetResourceKvpString) + periodic flush
mp.console   → console.*
mp.discord   → SetRichPresence / no-op
```

## 8. Anti-cheat & security posture

- Keep server authority (already the case).
- Bridge defaults: remote `eval` + native `invoke` stay disabled.
- Replace RAGE-specific checks in `src/server/modules/user.ts`/admin (serial bans) with FiveM equivalents: txAdmin bans (license/token-based), `sv_scriptHookAllowed 0`, FiveM's baked-in protections; port our `Logs` module to also capture FiveM identifiers.
- NUI/CEF input remains untrusted (bridge note) — same validation rules as today on `CustomEvent` handlers.

## 9. Ops & tooling changes

| Today (RAGE:MP) | Target (FiveM) |
|---|---|
| `ragemp-server.exe` / `linux_x64` binary, `RestartOnCrash.exe`, `RoC_logs.txt` | fxserver artifacts (Linux or Windows), txAdmin watchdog & scheduling |
| `conf.json` | `server.cfg` + txAdmin settings |
| `settings.ini` (restart grace) | txAdmin scheduled restarts/announcements |
| Manual updates | txAdmin artifact updates |
| `mp.events.delayInitialization` boot gating | `playerConnecting` deferrals until modules loaded |
| RAGE CDN delivery of client packages | FiveM resource streaming (fxmanifest `files`/`stream`) |

CI (existing `.github/` + `.gitlab-ci.yml`): add a job that builds server/client/CEF bundles and packs `ggrp-gamemode` (+pinned bridge) into a deployable zip artifact.
