# ZingaPay — Handoff for Claude agents

Repo: https://github.com/huzaifa137/zingapay (public). Read README.md first, then this file, then docs/DEVELOPMENT_LOG.md.
Plan and progress: docs/ROADMAP.md (what remains until each phase is done). Update this file, the log AND the roadmap checkboxes after EVERY patch. Newest changelog entry goes first.

## Patch workflow (user decision)
The owner applies updates with ONE git patch: clone the repo, make changes, then run `git add -N . && git diff > patch-NNN-name.patch` and hand over that file. The owner runs `git apply patch-NNN-name.patch`. Always check it with `git apply --check` on a fresh clone before delivering. Use `git diff --binary` (not plain `git diff`) so new images in the patch apply. Do not deliver zip files.

## Goal
Mobile-first payment + bonus app for electric-motorcycle battery swaps in Uganda (Spiro and others).
Riders pay via **Salamtel** (MTN/Airtel later). Each payment pays a bonus pool to everyone in the chain.
Phase 1 = frontend only (HTML/CSS/JS) simulating the future backend. Owner stack: Laravel/Blade/MySQL/jQuery, so keep logic portable.

## Files (split into modules in Patch 9; full tree in README section 13)
- `index.html` loads `css/style.css`, `components.css`, `responsive.css`, then `js/*.js` as classic scripts in a fixed order (they share one scope; do not reorder). `js/i18n.js` is Luganda and Swahili text (`window.ZP_DICT`, keyed by the English string). `sw.js` service worker: bump `VERSION` every patch and list every new file in `SHELL`. `tests/flows.test.js` fails if a script is missing from `SHELL`.
- Where things are: `js/rewards.js` has `split()` (the commission engine), `js/payments.js` the pay sheet and receipts, `js/dashboard.js` every role's screens, `js/admin.js` monitor and users, `js/reports.js` charts and CSV, `js/a11y.js` focus and dialog behaviour, `js/app.js` start-up.
- Look: teal fintech (#1f6f6b to #257872), amber #f5b50a accent, font Sora. Keep the global `[hidden]{display:none!important}` rule. Text colours must pass 4.5:1 (see docs/ACCESSIBILITY.md).
- State lives in localStorage key `zingapay_v8` (device settings in `zingapay_prefs`). Admin: Reset demo data clears it.
- Tests: `cd tests && npm install && npm test` (240 checks). Run before every patch and add checks for new behaviour.

## UI rules (user decisions)
- NO emojis anywhere. Use the inline SVG icon set `D` / `I(name)` in js/core.js (add new icons there).
- Pattern: greeting header with balance + round action buttons, Services tile grid, white cards, bottom tab bar. Role switching is in the Profile tab (demo only).
- Brand: ZingaPay, tagline "Powering Every Journey."

## Chain & bonus model (% of swap amount, editable in Admin)
Pool 7%. Defaults: rider 2, float agent 1, station 1.5, referrer 0.5, bike owner/fleet 0.5, distributor 0.3, float provider 0.2, platform keeps the rest.
Rider tiers add cashback: Silver (UGX 100K spent) +0.25, Gold (300K) +0.5.
No referral code at sign-up means the referrer share goes to the platform. Referral code format `ZP` + last 4 digits of the referrer's phone.
Agents also earn 0.8% on each float load. `split(amount, mine)` is the single source of truth; port it to a Laravel service.

## Flows built
- Sign-in: name, phone, OTP (any 6 digits), optional referral code
- Rider: wallet, bonus, tiers, rewards, referral code, activity (tap a swap to open its receipt)
- Pay: scan station QR (simulated scan or type a station code such as WGY-01) with battery returned/issued IDs, or pick a station manually, then amount, optional bonus credit, review with chain split, Salamtel PIN, success, receipt (share text, Save as PDF via browser print)
- Agent: float, load rider, request float from provider, commissions, withdraw. Station: payments with battery IDs, withdraw
- Float provider: pool, approve or decline agent float requests, add float, withdraw. Distributor: agents list, earnings, withdraw. Fleet owner: bikes and earnings per bike, withdraw
- Payment outcomes: success, pending (check status after a few seconds, auto-expires after 2 minutes, cancel), failed (retry). Failed and pending payments live in `S.attempts`, never in the ledger, so they never affect earnings. Profile has demo controls to force the next result and to simulate offline.
- Notifications: per-role inbox from the bell icon with an unread badge. Rider Activity has a monthly summary, search and status filter
- Admin: rate sliders (all 7 shares), payouts per party, reset. Overview has a Needs attention card (flagged, pending, failed, suspended users) and recent admin actions (`S.audit`).
- Admin Monitor tab (F16): every swap including pending and failed (`allTx()`), search by receipt, rider, station or battery ID, status chips (All, Paid, Pending, Failed, Flagged) and station chips. Tap a row for the transaction sheet: details, flag reasons, per-party allocation (`splitHTML`) and total allocated. Auto flags in `flags()`: returned battery 80%+ charged, same rider+station+amount within 10 minutes, 3+ failed attempts in an hour. Admin can add or clear a manual flag (`S.flags[id]`).
- Admin Reports tab (F18): period chips (All time, 24 hours, 7 days), totals, volume by day (SVG bar chart), volume by station, earnings by party, daily reconciliation status, CSV export (transactions, earnings by party, reconciliation). The old Rates tab is now reached from the Overview action button (`tab:rates`). Agent Reports tab: loads, commission, swap commission by day, earnings split, CSV. Station Payments tab: today summary, volume by day, CSV.
- Station QR (F19): Show QR on the station home opens a real scannable QR (`qrSVG`, own encoder, version 1 level M, max 14 characters) with payload `ZP:<station code>` (for example `ZP:WGY-01`) and a Print button. The rider scan box accepts that payload or the bare code. The future camera scanner (F20) must read the same payload.
- Station Reconcile tab (F19): pick Today, Yesterday or 2 days ago, compare ZingaPay payments, amount, commission and Salamtel references with the batteries the staff issued, then Close day (cannot be edited). Any difference notifies the admin; admin Reports lists station status (Matched, Variance, Open). Only the demo station (Wandegeya) can be closed.
- CSV helper `csv()` quotes cells and prefixes `'` to text starting with = + - @ so spreadsheets cannot run formulas. Chart helpers: `barChart`, `hbars`, `byDay`.
- Admin Users tab (F17): `S.users` (agent, station, provider, distributor, owner, rider), search and role chips, Add user sheet, user sheet with stats, role change and Suspend/Activate. A suspended station cannot take payments and a suspended agent cannot be approved float. All admin actions are logged to `S.audit`.
- Roles are switched in Profile (demo only). Payouts use `earned(role) - paid(role)` with a UGX 500 demo minimum (`MINPAY`)

## Language rules (Patch 8)
Every visible string for rider, agent, station and shared screens goes through `tr('English text')` or `tf('Text with {0}',value)`; add the Luganda and Swahili text to `i18n.js` in the same patch. For a notification that lands in a rider, agent or station inbox but is created by another role, use `tfn` instead of `tf`. Office roles (admin, provider, distributor, owner) are English only. Never name a local variable `tr` or `tf`.

## What is left
Phase 1 (frontend) is build-complete at Patch 9 (23 of 23). Two owner gates remain and cannot be done by a developer: G1 real-device test run (docs/DEVICE_TEST_CHECKLIST.md) and G2 owner sign-off (docs/SIGNOFF.md). Also open: native review of Luganda and Kiswahili, `SUPPORT` contact values in `js/prefs.js`. After sign-off the next work is Phase 2 (Laravel back end), see docs/ROADMAP.md. Do not add front-end features without a roadmap item; port `split()` to the server instead.

## Changelog
- Patch 9: accessibility and QA pass (dialog focus, keyboard, landmarks, contrast, touch targets, high contrast), three QA bug fixes, code split into css/ and js/ modules, 240 automated checks in tests/, demo script, device checklist and sign-off sheet; service worker shell v9; storage key unchanged.
- Patch 8: real camera QR scanner with photo and typed fallbacks; installable app (manifest, icons, install help); offline shell service worker; low-data mode; Luganda and Swahili; Find agent and Help and support (with report a problem and admin support requests) replace the "arrives in the next patch" placeholders; Profile settings; storage key zingapay_v8.
- Patch 7: reports and charts for admin, agent and station with CSV export; real scannable station QR with print; station daily reconciliation with admin visibility; nav changes (admin Rates tab replaced by Reports, agent Loads renamed Reports, station gets Reconcile); storage key zingapay_v7.
- Patch 6: admin Monitor tab (search, status and station filters, suspicious flags, per-transaction allocation sheet, manual flag) and Users tab (add, search, role change, suspend/activate with effect on payments and float approval); admin overview attention card and audit log; seeded swaps now have receipt numbers, dates and rider names; storage key zingapay_v6.
- Patch 5: pending/failed/timed-out Salamtel states with retry and cancel; offline banner that blocks payments; notifications inbox with badge; rider activity search, filter and monthly summary; storage key zingapay_v5.
- Patch 4: float provider, distributor and fleet-owner roles; agent float requests approved by the provider; payouts to Salamtel for all earning roles; float provider share (0.2%) added so the pool is now 7%; seeded 24 demo swaps; docs/ROADMAP.md added; storage key zingapay_v4.
- Patch 3: rebrand to ZingaPay (storage key zingapay_v3, referral prefix ZP); QR scan step with station codes; battery returned/issued IDs on each swap; swap receipts (view from success screen or Activity, share, print to PDF); station payments show battery ID.
- Patch 2.1: `[hidden]` fix so the sign-in overlay closes; centered phone frame on desktop; Enter submits sign-in.
- Patch 2: teal fintech redesign, SVG icons, tab bar, sign-in with referral code.
- Patch 1: first clickable prototype.
