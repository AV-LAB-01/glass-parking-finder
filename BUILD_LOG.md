
## 2026-10-21 — REVIEW / FIX / TEST, round 1

- Updated scripts/build.mjs to copy an explicit runtime file list and preserve existing output files. Initial requested build ran the previous script before its deletion behaviour was discovered; subsequent builds do not delete files.
- Fixed manifest/service-worker sub-path URLs, local precaching and cache ownership.
- Fixed phone demo layout and camera hidden state; checked simulated search, next, previous, heading and unavailable camera without network.
- Unified live parking classification with the shared helper; preserved zero coordinates, validated coordinates, escaped parking text, prevented overlapping searches and quota consumption on HTTP failures.
- Made malformed saved JSON recoverable and timer countdown use elapsed time with input validation.
- Added seven regression tests (14 total). Final npm test: 14 passed, 0 failed. Final npm run build: passed. node --check: all six project JS/MJS files outside dist and protected stubs passed.
- Generated index/demo local references, precache assets, inline JavaScript syntax and source/output equality passed.
- Physical phone/glasses, real browser layout, worker lifecycle, GPS/network/camera and notifications remain untested. Auth/billing remain placeholders. No network requests, installs, publishing or Unreal-stub changes.

## 2026-11-02 — re-verify (claude, light pass)
- Verified: `npm test` (node --test) -> 14/14 pass. Nothing failing; no code changes.
- Committed hub-generated AGENTS.md / AUTOPILOT-HANDOFF.md / source-of-truth.htm / style-sheets/ that were untracked. Not pushed.
