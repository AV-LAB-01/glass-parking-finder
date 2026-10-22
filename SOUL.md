# glass-parking-finder
> AR overlay showing nearby parking spots, prices, availability. Meta Ray-Ban 600x600 HUD.

## Identity
- **Hub:** WEARABLES
- **Stage:** V3
- **Type:** Smart Glasses Web App
- **Platform:** Meta Ray-Ban Display (600x600 HUD)
- **Deploy:** aeternusvita.io/wearables/parking-finder
- **Price:** $2.99/mo (5 free searches, then paywall)
- **ROI Score:** 6/10

## Tech
- HTML/CSS/JS (vanilla, no framework)
- 600x600 viewport, high-contrast HUD
- Geolocation API for real-time position
- DeviceOrientationEvent for compass heading
- OpenStreetMap Overpass API (free, amenity=parking)
- Supabase auth (placeholder keys ready for swap)
- Stripe Checkout integration ($2.99/mo subscription)
- localStorage for favorites, search count, settings
- Service Worker for offline-first PWA
- i18n: 10 locales planned (en, es, fr, de, it, pt, zh, ja, ko, ar)
- GDPR consent banner (inline modal)
- SEO + Open Graph meta tags

## V3 Scope
- Real-time geolocation + OSM parking lookup
- AR directional arrow with compass rotation
- Parking type labels (free / paid / garage / street)
- Capacity display when known
- Parking meter timer with push notification reminders
- Save/remove favorites to localStorage
- Auth screen (guest or Supabase sign-in)
- Paywall after 5 free searches
- Full PWA manifest + updated service worker
- marketing.html landing page

## Files
- index.html — Full V3 HUD app with inline legal modals
- marketing.html — Conversion landing
- manifest.json — PWA manifest
- sw.js — Service worker
- AGENT-LOCK.md — Build provenance (Kimi)
- BRAND.md, SOUL.md, ISSUES.md

## Known Gaps
- **Missing `locales/` directory** — i18n strings are currently hardcoded or inline.
- **Missing standalone `privacy-policy.html` and `terms.html`** — legal copy lives in inline modal only.
- Placeholder Supabase/Stripe keys.
- PWA icon assets (`icon-192.png`, `icon-512.png`) not generated.

## Notes
- Next: create `locales/*.json` for 10 languages; split inline legal modal into `privacy-policy.html` and `terms.html`; swap real keys.
