# PUBLISH-READINESS - Glass Parking Finder (glass-parking-finder)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3-ish demo.

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 14 tests, 14 pass.
- `node --check` on parking-utils.js, sw.js and scripts: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-parking-finder, private); AGENTS.md and source-of-truth.htm are untracked
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `STORE-LISTING-FULL.md` and `store-listing.md`; ten languages are inline in index.html (the `locales/` folder holds only en.json)
- Compass arrow (device orientation), Overpass API parking within 250 m, 500 m, 1 km or 2 km, type and fee class from map tags, meter timer with a browser notification, favourites, guest mode, phone demo

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- A working cross-device favourites sync (it needs live Supabase)
- iOS notification permission polish (ISSUES.md)
- Real-time availability (not planned; the app shows presence and type only)
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- STORE-LISTING-FULL says analytics cookies are 'optional and consent-gated'. The page loads Google Analytics 4 at line 6-7 without waiting for the banner, and `privacy-policy.html` has no mention of analytics. Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next').
- Listing says favourites can be 'synced across devices' with an account. Sign-in uses placeholder keys, so sync does not work today; favourites are local.
- Meter reminder uses a browser Notification set by a timer in the page (index.html line 784-790), so it fires only while the page is open.
- Compass arrow needs a device with orientation sensors; a laptop shows 'Waiting for GPS' and no arrow.
- Parking data is OpenStreetMap volunteers' data and may be incomplete; the listing already says so.

## Single next human step
Fix the analytics and sync claims (or remove them), then test the arrow and timer on the Ray-Ban Display or a phone.
