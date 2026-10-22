# PRD — Glass Parking Finder

> Reconstructed from existing SOUL.md, BRAND.md, ISSUES.md, store-listing.md and the
> shipped V3 code (no prior PRD.md existed). Round-1 BUILD/IMPROVE pass.

## Problem
Drivers arriving in dense areas (city centres, event venues) waste time and attention
looking down at a phone to find parking — checking an app, reading small text, typing
addresses — while also trying to drive or walk safely. A glanceable, hands-free HUD that
points toward the nearest parking and shows price/type at a glance removes that
look-down moment.

## Users
- Primary: Meta Ray-Ban Display (600×600 HUD) wearers driving or walking in an
  unfamiliar area who want the nearest parking without pulling out a phone.
- Secondary: anyone trying the app in a phone browser first (no glasses yet) via the
  phone demo, before deciding whether to use it on-device.

## Core features (MVP / V3 scope, already built)
1. Real-time geolocation + OpenStreetMap Overpass lookup for `amenity=parking` nodes/ways
   within a user-set radius (250 m – 2 km).
2. AR-style compass arrow (device heading + bearing-to-spot) pointing at the nearest/
   selected spot, with an 8-point compass strip.
3. Parking type + fee classification from OSM tags (free / paid / garage / street /
   surface / unknown) — pure, unit-tested logic in `parking-utils.js`.
4. Distance formatting (m below 1 km, km with one decimal above).
5. Favorites (localStorage) and a spot list panel, cycle prev/next.
6. Parking meter countdown timer with a browser Notification reminder.
7. Optional guest-first flow: the HUD and search work immediately without an account;
   sign-in only syncs favorites across devices (Supabase placeholder keys, not wired to
   a real backend yet).
8. Paywall after 5 free searches per browser (Stripe placeholder key/link, not wired to
   a real backend yet) — never shown before the user has actually searched.
9. PWA: manifest, service worker (cache-first for static assets, network-first for
   Overpass/Supabase calls), installable, offline shell.
10. 10-locale i18n (en/es/fr/de/it/pt/zh/ja/ko/ar), GDPR consent banner, inline
    legal/privacy panel + standalone `privacy-policy.html` / `terms.html`.

## Non-goals (out of scope for this pass)
- Real-time parking *availability* (needs a paid data partner — not free/local).
- Voice command recognition or EMG/Neural Band gesture input — the phone demo only
  *simulates* these as on-screen buttons; no speech-to-text or hardware gesture SDK.
- Live Supabase/Stripe accounts, production keys, or any outward-facing deploy —
  placeholders stay placeholders per hub rules.
- Native Unreal builds (`v101*/v201*/v301*` stub folders) — untouched, separate track.
- Parking spot photos (Mapillary), Apple Watch / Wear companion timers.

## Constraints
- 600×600 fixed HUD viewport (Meta Ray-Ban Display target); vanilla HTML/CSS/JS, no
  build step, no framework, no paid services.
- Must degrade gracefully with no GPS/compass/camera permission (phone browser fallback,
  plain-http LAN demo).
- Not medical, not legal/navigation advice — must keep saying so where relevant.

## Success signal
A phone, on the same LAN as a dev machine serving `dist/`, can open `/demo.html` over
plain http and see the full HUD interaction loop (search → compass arrow → spot card →
favorites/list) using simulated inputs, with zero network dependency for the demo path
itself.
