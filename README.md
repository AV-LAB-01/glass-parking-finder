# Glass Parking Finder

AR-style parking finder for a Meta Ray-Ban-class smart-glasses HUD (600×600). Vanilla
HTML/CSS/JS PWA — no build step, no framework, no paid services. See `PRD.md` for
scope and `ISSUES.md` for status.

## What it is
- `index.html` — the real app (loading → guest HUD by default → optional
  sign-in/paywall reached through usage, never shown before the first core action).
- `demo.html` — a phone-browser stand-in for the glasses HUD, linked from the app's
  menu panel, since no glasses hardware is available in this environment. Shows the
  same 600×600 HUD scaled to fit a phone, driven by sample parking data and on-screen
  buttons standing in for voice / temple-tap / gesture input. Camera passthrough is
  offered via `getUserMedia` but is optional and fails gracefully (that API needs
  HTTPS or `localhost`; the demo still works over plain LAN http without it).
- `parking-utils.js` — the pure business logic (distance, bearing, OSM parking-tag
  classification, compass direction) shared by both pages, unit-tested with
  `node --test`.

## Run it
```bash
npm test          # node --test (auto-discovers tests/*.test.js)
npm run build     # copies the runnable app into dist/
npm run serve     # serves dist/ on 0.0.0.0:8080 (PORT env overrides)
```
Then, with your PC and phone on the same Wi-Fi/LAN, open
`http://<PC-LAN-IP>:8080/demo.html` on the phone's browser. Find `<PC-LAN-IP>` with
`ipconfig` (Windows) — plain http is fine for the demo; it does not require GPS,
compass, or camera permissions to be useful.

The real app (`index.html`) *can* use `navigator.geolocation` and
`DeviceOrientationEvent`, but most mobile browsers gate those behind HTTPS or
`localhost` — over plain LAN http they will silently fail and the app falls back to
"waiting for GPS" text. That's expected; use `demo.html` to see the interaction loop
without a secure origin.

## Build output
`npm run build` writes to `dist/` (gitignored): `index.html`, `demo.html`,
`parking-utils.js`, `manifest.json`, `sw.js`, `marketing.html`, `privacy-policy.html`,
`terms.html`, `locales/`, `assets/`, `store-art/`, icons, `og.png`. It excludes internal
docs (PRD/SOUL/BRAND/ISSUES/etc.), `tests/`, `scripts/`, and the Unreal stub folders
(`v101*`/`v201*`/`v301*`).

## Known limitations
- Supabase and Stripe keys are placeholders (`YOUR_PROJECT`, `pk_test_YOUR_...`) — see
  `ISSUES.md`. No real account sync or payment happens.
- Parking data comes from OpenStreetMap Overpass at runtime for the real app; the demo
  uses fixed sample spots instead so it works with no network and no GPS.
- `locales/en.json` is stale leftover content from a different app in this hub and is
  **not** read by `index.html` (i18n is inline in `index.html`, 10 locales). Left in
  place per the "don't delete" rule; flagged in `ISSUES.md`.
- `node --test tests/` (directory form) fails on this Node build (v24.15.0, Windows) —
  Node treats an explicit path argument as a module to load rather than a directory to
  scan, so it throws `MODULE_NOT_FOUND`. `npm test` therefore runs plain `node --test`
  (no path), which uses Node's default test-file auto-discovery and correctly picks up
  `tests/parking-utils.test.js`.
- No real glasses hardware in this environment — `demo.html` is the verification path;
  on-device testing (Meta Ray-Ban Display, Quest passthrough, etc.) is human-only per
  the hub's device-test gate.
