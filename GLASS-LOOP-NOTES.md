# Glass Loop Notes — glass-parking-finder

## Round 1 (BUILD/IMPROVE) — 2026-10-21

**Scope:** no PRD existed; app was already V3-complete per ISSUES.md but missing a
phone demo, package.json/build/serve scripts, and had an onboarding/paywall ordering
bug. Spent the ~15 min budget on: fix > demo > scripts > docs.

### Changed
- `PRD.md` — new, reconstructed from SOUL.md/BRAND.md/ISSUES.md/store-listing.md.
- `index.html` — fixed onboarding-before-paywall violation: `init()` previously went
  straight to `screen-auth` (a sign-in prompt) before any core action. Now defaults to
  the guest HUD; sign-in stays optional via menu, paywall still gates only after 5 real
  searches. Added a "📱 Phone Demo" link in the Settings panel.
- `demo.html` — new. Phone-browser stand-in for the glasses HUD: 600×600 frame scaled
  to fit, sample parking data run through the real `parking-utils.js` math (haversine,
  bearing, tag classification), and on-screen buttons simulating voice / temple-tap /
  gesture input. Optional `getUserMedia` camera passthrough with a graceful fallback
  message (that API needs HTTPS/localhost; works without it on plain LAN http).
- `package.json` — new, no dependencies. `test`/`build`/`serve` scripts.
- `scripts/build.mjs` — new. Copies the runnable app + demo + assets into `dist/`,
  excluding internal docs, tests/, scripts/, and the `v101*/v201*/v301*` Unreal stubs.
- `scripts/serve.mjs` — new. Zero-dependency static server, binds `0.0.0.0`, `PORT`
  env (default 8080).
- `README.md` — new. Run instructions, dist output, known limitations.
- `STORE-LISTING-FULL.md` — new draft (fuller than the existing `store-listing.md`,
  which is untouched).
- `PROMO-ASSETS.md` — new draft shot lists/post drafts, nothing posted.
- `ISSUES.md` — ticked the onboarding fix and this round's work; added two follow-ups
  (stale `locales/en.json`, a Node/Windows `node --test <dir>` quirk).
- `.gitignore` — new, ignores `dist/` and `node_modules/`.

### Deviation from the task's literal script text
Spec asked for `"test": "node --test tests/"`. On this machine (Node v24.15.0,
Windows) that exact form fails: `node --test <path>` treats an explicit path as a
module to `require`, not a directory to scan, so it throws `MODULE_NOT_FOUND`. Plain
`node --test` (no path) uses Node's built-in test-file auto-discovery and correctly
finds `tests/parking-utils.test.js` — verified with `node --test` (7/7 pass) vs.
`node --test tests/` (fails) side by side. Used `"node --test"` in package.json so
`npm test` actually works, matching the task's separate requirement that tests "must
run with plain `node --test`".

### Verified this round
- `node --test` → 7/7 pass (parking-utils.js: formatDistance, haversine, bearing,
  parkingTypeFromTags, feeClass, isPaidParking, compassDir).
- `node scripts/build.mjs` → produced `dist/` with index.html, demo.html,
  parking-utils.js, manifest.json, sw.js, marketing.html, legal pages, locales/,
  assets/, store-art/, icons, og.png; excluded the Unreal stubs and internal docs.
  (Test `dist/` removed after verification — regenerate with `npm run build`.)

### Not done / left for round 2
- Didn't fix `locales/en.json` (stale, mismatched content from another app) — flagged
  in ISSUES.md rather than guessing at a fix under the time budget.
- Didn't attempt a live phone-over-LAN test of `npm run serve` (no second device in
  this environment) — logic reviewed instead; flagged for a human/device-test pass.
- Supabase/Stripe keys remain placeholders (expected — swapping them is explicitly a
  human/production task, not an agent one).

## 2026-10-21 — REVIEW / FIX / TEST, round 1

- Updated scripts/build.mjs to copy an explicit runtime file list and preserve existing output files. Initial requested build ran the previous script before its deletion behaviour was discovered; subsequent builds do not delete files.
- Fixed manifest/service-worker sub-path URLs, local precaching and cache ownership.
- Fixed phone demo layout and camera hidden state; checked simulated search, next, previous, heading and unavailable camera without network.
- Unified live parking classification with the shared helper; preserved zero coordinates, validated coordinates, escaped parking text, prevented overlapping searches and quota consumption on HTTP failures.
- Made malformed saved JSON recoverable and timer countdown use elapsed time with input validation.
- Added seven regression tests (14 total). Final npm test: 14 passed, 0 failed. Final npm run build: passed. node --check: all six project JS/MJS files outside dist and protected stubs passed.
- Generated index/demo local references, precache assets, inline JavaScript syntax and source/output equality passed.
- Physical phone/glasses, real browser layout, worker lifecycle, GPS/network/camera and notifications remain untested. Auth/billing remain placeholders. No network requests, installs, publishing or Unreal-stub changes.
