# glass-parking-finder — Issues

## CRITICAL
- [x] Build V3 codebase
- [x] Geolocation + Overpass API integration
- [x] AR compass arrow overlay
- [x] Parking timer with notifications
- [x] Favorites + localStorage
- [x] Supabase auth placeholder
- [x] Stripe paywall ($0.99/mo)
- [x] i18n (10 locales)
- [x] PWA manifest + service worker v3
- [x] GDPR + legal panel
- [x] SEO + OG tags
- [x] marketing.html

## HIGH
- [ ] Swap Supabase placeholder keys for production
- [ ] Swap Stripe publishable key + payment link for production
- [x] Generate icon-192.png and icon-512.png
- [x] Generate og.png for social sharing
- [ ] Test on Meta Ray-Ban developer preview (human-only, no hardware in this env)
- [ ] Test on Chrome mobile fallback
- [ ] Request Notification permission flow polish on iOS
- [x] Fix onboarding-before-paywall violation: `init()` used to force `screen-auth`
      (a sign-in prompt) immediately after loading, before any core action. Now
      guest-mode HUD is the default first screen; paywall only appears after the
      user has actually used 5 free searches. Auth stays reachable via menu > Account.

## MEDIUM
- [x] Add parking fee estimation from OSM tags
- [ ] Add real-time availability (external API partner)
- [ ] Voice feedback for hands-free operation
- [ ] Neural Band EMG gesture support
- [ ] Create demo video for marketing
- [ ] Add parking spot photos from Mapillary

## LOW
- [ ] Dark/light theme toggle
- [ ] Apple Watch companion timer
- [ ] Android Wear tile

## V3+ (agent)
- [x] Check-off pass: parking fee estimation from OSM tags was already implemented in parking-utils.js (parkingTypeFromTags/feeClass/isPaidParking) during M1; verified exports + checked the box.
- [x] Round 1 BUILD/IMPROVE pass (2026-10-21): wrote PRD.md (none existed), fixed the
      onboarding-before-paywall violation in index.html, added demo.html (phone-browser
      HUD stand-in with simulated voice/tap/gesture/camera inputs, linked from the menu
      panel), added package.json (no deps) + scripts/build.mjs + scripts/serve.mjs,
      README.md, STORE-LISTING-FULL.md, PROMO-ASSETS.md. See GLASS-LOOP-NOTES.md.
- [ ] `locales/en.json` is stale/mismatched content copied from a different app
      (meeting-notes strings) and is not read by index.html (i18n is inline there).
      Not deleted per hard rules; either wire index.html to load it properly or
      replace its contents with the real parking-finder key set in a future pass.
- [ ] `node --test tests/` (directory arg) fails on Node v24.15.0/Windows — treated as
      a module path, not a directory scan (ERR MODULE_NOT_FOUND). Worked around by
      using plain `node --test` (auto-discovery) in package.json; worth re-checking
      against future Node versions.
