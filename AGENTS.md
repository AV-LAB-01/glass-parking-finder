# AGENTS.md — glass-parking-finder

## 1. What it is
AR-style parking finder for a Meta Ray-Ban-class smart-glasses HUD (600x600).
Real-time geolocation + OpenStreetMap Overpass lookups for `amenity=parking`, with a
device-heading-driven compass arrow pointing at the nearest/selected spot, OSM-tag
parking-type/fee classification (free/paid/garage/street/surface), favourites,
meter countdown with notification reminder, guest-first flow (paywall only after 5
free searches), 10-locale i18n, GDPR/legal panel, PWA. Not navigation/legal advice.

## 2. Stack and layout
- Stack: vanilla HTML/CSS/JS PWA, no build step to run, zero npm dependencies,
  no framework, no paid services; node:test.
- `index.html` — real app (guest HUD by default; sign-in/paywall reached through
  usage, never first). i18n is inline in index.html across 10 locales.
- `demo.html` — phone-browser HUD stand-in: fixed sample parking data, simulated
  voice/temple-tap/gesture buttons, optional camera passthrough with graceful
  plain-HTTP fallback. Works with no network and no GPS permission.
- `parking-utils.js` — pure logic (distance, bearing, OSM tag classification, compass
  direction), unit-tested and shared by both pages.
- `tests/`, `scripts/build.mjs`, `scripts/serve.mjs`, `locales/`, `assets/`,
  `store-art/` (plus legacy `STORE-LISTING-FULL.md` and small `store-listing.md`),
  `manifest.json` + `sw.js`, `dist/` (gitignored output), `v101/`/`v201/`/`v301/`
  Unreal stubs (untouched). Docs: `PRD.md`, `SOUL.md`, `ISSUES.md`, `BUILD_LOG.md`.
- Known repo quirk: `locales/en.json` is stale content from a different app in this
  hub and is NOT read by index.html; deliberately not deleted (see ISSUES.md).

## 3. Run, build, test
Verified on this machine:
- `npm test` — plain `node --test` (auto-discovery), **14/14 pass** (verified
  2026-10-28). Directing form `node --test tests/` fails on this Node v24.15.0 /
  Windows build (documented in ISSUES.md) — keep plain `node --test`.
- `npm run build` — allowlist copy to `dist/`, non-destructive (verified 2026-10-28).
- `npm run serve` — serves `dist/` on 0.0.0.0:8080 (`PORT` env override); in
  package.json, not re-run this pass (unverified this pass, previously documented).
- Phone demo (same LAN): `http://<PC-LAN-IP>:8080/demo.html` (plain HTTP is fine).
- Live app needs HTTPS/localhost for geolocation/DeviceOrientation; on plain HTTP
  it falls back to "waiting for GPS" — expected, not a bug.

## 4. Current state
- Works: guest-first HUD (2026-10-21 onboarding-before-paywall fix), compass-arrow
  interaction loop over sample data, fee classification from OSM tags, favourites,
  timer with elapsed-time countdown, quota handling on failed searches, HTML
  escaping, malformed-saved-JSON recovery, 14 node tests, PWA paths fixed to
  relative scope.
- Untested in-browser: live Overpass/Supabase network calls, real GPS/compass,
  camera, Notification permission, service-worker lifecycle. Demo data, not live.
- Placeholder/stub: Supabase sync (`YOUR_*` keys), Stripe paywall ($0.99/mo,
  `pk_test_YOUR_...` + payment link, no backend).
- Git: yes — branch `main`, origin `git@github.com:AV-LAB-01/glass-parking-finder.git`,
  clean except untracked `source-of-truth.htm`.

## 5. Next 3 steps
1. Serve `dist/` and click through `demo.html` (search → arrow → spot card →
   favourites → list → timer) in a real phone browser — all verification so far
   was simulated-DOM.
2. Replace the stale `locales/en.json` with a real parking-finder key set (or wire
   index.html to actually load locale files) — flagged in ISSUES.md, smallest
   content fix that unblocks proper i18n maintenance.
3. Consolidate the duplicate `store-listing.md` / `STORE-LISTING-FULL.md` into one
   canonical draft matching the lead-app (`glass-teleprompter`) listing format
   before any store packet is assembled.

## 6. Human-only
- Real Supabase keys for cross-device favourites sync; real Stripe key/payment link
  plus a checkout path for the $0.99/mo paywall.
- Meta Ray-Ban (Wearables Device Access Toolkit) device testing; Chrome mobile
  fallback testing on a real phone; iOS notification permission polish.
- Store/developer submission, hosting/deploy, publishing anything public.

## 7. Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`; hub
rules live in `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`. No publishing,
store submit, payments or account creation without a human yes. Secrets never
staged or committed. Log changes in `BUILD_LOG.md` / `JOURNAL.md`.
