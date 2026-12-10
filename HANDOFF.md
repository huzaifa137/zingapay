# ZingaPay — Handoff for Claude agents

Repo: https://github.com/huzaifa137/zingapay (public). Read README.md first, then this file, then docs/DEVELOPMENT_LOG.md.
Update this file and the log after EVERY patch. Newest changelog entry goes first.

## Patch workflow (user decision)
The owner applies updates with ONE git patch: clone the repo, make changes, then run `git add -N . && git diff > patch-NNN-name.patch` and hand over that file. The owner runs `git apply patch-NNN-name.patch`. Always check it with `git apply --check` on a fresh clone before delivering. Do not deliver zip files.

## Goal
Mobile-first payment + bonus app for electric-motorcycle battery swaps in Uganda (Spiro and others).
Riders pay via **Salamtel** (MTN/Airtel later). Each payment pays a bonus pool to everyone in the chain.
Phase 1 = frontend only (HTML/CSS/JS) simulating the future backend. Owner stack: Laravel/Blade/MySQL/jQuery, so keep logic portable.

## Files (flat layout for now)
- `index.html` shell: `.device` wrapper (centered phone frame on screens 700px+), auth, app, tab bar, pay sheet, toast, `#print` area
- `app.css` teal fintech look (#1f6f6b to #2f8a85), amber #f5b50a accent, font Sora. Keep the global `[hidden]{display:none!important}` rule.
- `app.js` state, `split()` engine, role views, sign-in, pay sheet (scan, select, review, PIN, processing, success, receipt)
- `docs/DEVELOPMENT_LOG.md` running record. State lives in localStorage key `zingapay_v3` (Admin: Reset demo data clears it).

## UI rules (user decisions)
- NO emojis anywhere. Use the inline SVG icon set `D` / `I(name)` in app.js (add new icons there).
- Pattern: greeting header with balance + round action buttons, Services tile grid, white cards, bottom tab bar. Role switching is in the Profile tab (demo only).
- Brand: ZingaPay, tagline "Powering Every Journey."

## Chain & bonus model (% of swap amount, editable in Admin)
Pool 6%. Defaults: rider 2, float agent 1, station 1.5, referrer 0.5, bike owner/fleet 0.5, distributor 0.3, platform keeps the rest.
Rider tiers add cashback: Silver (UGX 100K spent) +0.25, Gold (300K) +0.5.
No referral code at sign-up means the referrer share goes to the platform. Referral code format `ZP` + last 4 digits of the referrer's phone.
Agents also earn 0.8% on each float load. `split(amount, mine)` is the single source of truth; port it to a Laravel service.

## Flows built
- Sign-in: name, phone, OTP (any 6 digits), optional referral code
- Rider: wallet, bonus, tiers, rewards, referral code, activity (tap a swap to open its receipt)
- Pay: scan station QR (simulated scan or type a station code such as WGY-01) with battery returned/issued IDs, or pick a station manually, then amount, optional bonus credit, review with chain split, Salamtel PIN, success, receipt (share text, Save as PDF via browser print)
- Agent: float, load rider, buy float, commissions. Station: payments with battery IDs. Admin: rate sliders, payouts, reset

## Not built yet (suggested next patches)
1. Float provider role and dashboard (README 5.3), distributor and fleet-owner dashboards, settlement/withdrawal history
2. Failed/pending Salamtel states, retry, offline banner
3. Real camera QR scanning (BarcodeDetector) instead of simulated scan; station QR display for operators
4. Notifications, reports and analytics, search/filter on activity
5. Luganda/Swahili labels, low-data mode
6. Backend: Laravel API, ledger table (one row per party per payment), Salamtel webhook, idempotency keys

## Changelog
- Patch 3: rebrand to ZingaPay (storage key zingapay_v3, referral prefix ZP); QR scan step with station codes; battery returned/issued IDs on each swap; swap receipts (view from success screen or Activity, share, print to PDF); station payments show battery ID.
- Patch 2.1: `[hidden]` fix so the sign-in overlay closes; centered phone frame on desktop; Enter submits sign-in.
- Patch 2: teal fintech redesign, SVG icons, tab bar, sign-in with referral code.
- Patch 1: first clickable prototype.
