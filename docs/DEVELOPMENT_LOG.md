# ZingaPay Development Log

Newest first. All balances and transactions are simulated (frontend prototype).

## Patch 9 (accessibility and QA pass, code split, tests, demo script and sign-off pack)
- Code split (F22): `app.js` became 18 files in `js/`, `app.css` became `css/style.css`, `components.css`, `responsive.css`, `i18n.js` moved to `js/i18n.js`. The JavaScript was cut at line boundaries only and the concatenation of the new files is byte-identical to the old `app.js`, so behaviour is unchanged. No CSS rule changed order except that media-query blocks now sit in `responsive.css` (checked: no rule they override comes later). `sw.js` caches the new files and `VERSION` is `zingapay-shell-v9`. Storage key stays `zingapay_v8` (no data change).
- Accessibility (F22): new `js/a11y.js`. Dialog behaviour for every sheet (focus in, Tab trap, Escape, page behind hidden, focus returns), focus kept across redraws (tabs, PIN keys, filters), `main`/`nav` landmarks, skip link, one h1 and a page title per screen, current-tab and pressed states, named PIN keys and PIN progress, named admin sliders, decorative bars hidden, input hints (one-time code, name, phone). Page language switches to English on office screens. See docs/ACCESSIBILITY.md.
- Contrast: muted text, header gradient end, header small text and pill, bonus green, warning amber and red all failed 4.5:1 and were darkened (`--mut #52616b`, `--teal2 #257872`, `--bonus #087556`, `--red #c01f35`, warning `#8a5a00`). Fleet and station party colours darkened for 3:1 icons. One focus ring (dark with white halo) replaces the blue one. Touch targets are 44 px, small text raised to 12 px, toasts stay 4 to 9 seconds, high-contrast mode keeps borders.
- Bugs found by QA and fixed: (1) tapping outside the pop-up while "Confirming with Salamtel" showed closed it, the payment still completed silently and Home kept the old balance; the sheet now ignores that tap and `done()` only settles once from the confirming step. (2) Admin rate sliders redrew the whole screen on every movement, which cuts off a finger drag and dropped focus; they now update the number while dragging and redraw on release, and have names. (3) Page language stayed Luganda or Swahili on English-only office screens.
- Tests (F22): `tests/` (jsdom + axe-core, no browser needed): `a11y.test.js` (contrast, axe on every screen in 3 languages, keyboard and focus), `flows.test.js` (split adds up, every payment state, float, payouts, admin, flags, CSV safety, QR encode then decode with jsQR for all stations, reconciliation, sign-in, low-data, shell files exist), `i18n.test.js`. 240 checks pass. Run: `cd tests && npm install && npm test`. Mutation check: breaking a token or the dialog hiding makes the matching tests fail.
- Demo and sign-off (F23): docs/DEMO_SCRIPT.md, docs/DEVICE_TEST_CHECKLIST.md, docs/SIGNOFF.md.
- Not done and cannot be done by the developer: the real-device run, screen-reader pass on a phone, native-speaker review of Luganda and Kiswahili, and the owner signature. They are gates G1 and G2 in docs/ROADMAP.md.
- New Luganda and Kiswahili strings (skip link, PIN progress, Clear, Delete) were drafted without native review like the rest.

## Patch 8 (camera QR, installable app, offline, low-data, Luganda and Swahili, Find agent, Help)
- Placeholders removed: the two tiles that said "Arrives in the next patch" (rider Home: Find agent, Help) now open real screens, and the `soon` handler is gone.
- Camera QR scanner (F20): Scan station QR opens the phone camera (`getUserMedia`, rear camera, 640x480 or 320x240 in low-data mode, about 5 scans per second). It reads codes with the browser's `BarcodeDetector` when present, otherwise with jsQR (`vendor/jsQR.min.js`, Apache-2.0, loaded only the first time it is needed). Payload is the same `ZP:<station code>` from Patch 7. Unknown QR codes are ignored with a message and scanning continues. Fallbacks: Scan from a photo (file input with camera capture), typed station code, and Demo: simulate a scan. Clear messages for no camera, permission denied, insecure (non-https) page and unsupported browser. The camera is switched off when the sheet closes, after a successful scan, and if permission arrives after the sheet was closed. The camera only works on https or localhost.
- Installable app: `manifest.webmanifest`, icons in `assets/icons/` (192, 512, maskable, Apple touch), Apple meta tags. Profile has Install the app (native prompt where the browser offers one, step-by-step instructions on iPhone and other browsers); a dismissible install card shows on the rider Home when the browser offers install.
- Offline shell: `sw.js` precaches index, CSS, JS, translations, manifest and icons, serves them cache first, opens `index.html` for every page load offline, caches the QR decoder and web fonts the first time they load, and removes old caches. Profile shows whether the app is ready to open offline and has Check for updates. IMPORTANT: change `VERSION` in `sw.js` in every patch that touches a shell file, otherwise phones keep the old copy. The service worker only runs on https or localhost.
- Low-data mode: Profile switch, on by default when the browser reports Save-Data or a 2G connection. It skips the Google web font (system font is used), skips the automatic update check, scans at 320x240, turns off decorative motion, and shows long lists (Activity, admin Monitor, admin Users) 15 at a time with Show more.
- Languages (F21): English, Luganda, Swahili. Chooser on the sign-in screen and in Profile; the choice is stored per device in `zingapay_prefs` (not in the demo data, so Reset demo keeps it) and sets the page language. All rider, agent and station screens, sheets, receipts, toasts and notifications are translated through `tr()` and `tf()` using the English text as the key; missing keys fall back to English. Admin, float provider, distributor and fleet owner screens stay English by design, and notifications for those roles are not translated. Translations are in `i18n.js`. They were drafted without a native speaker review.
- Find agent: your Salamtel number with Copy, Agents and Swap stations lists, Use my location (browser geolocation, used only to sort, never stored), open now and float status, Copy number, Directions (Google Maps link, hidden offline), and Pay here, which opens the pay sheet with that station selected. Suspended agents are hidden. Places and distances are demo data. Agent numbers are copied, never dialled, because the seeded numbers are demo values.
- Help and support: role-specific FAQ (rider 7, agent 3, station 3), optional contact buttons from the `SUPPORT` setting, Report a problem (topic, optional receipt, message) which creates a ticket (`S.tickets`), a confirmation notification, and an admin notification. Admin Overview has Support requests under Needs attention, with a list and Resolve; resolving notifies the user and is written to the audit log.
- Profile: language, data and offline, install, help, version, check for updates, then the existing demo controls.
- Hardening: the signed-in name and the activity search text are now HTML-escaped where they were inserted raw; ticket text is escaped everywhere.
- Storage key is now `zingapay_v8` (old demo data is ignored). `def()` has `tickets`. `STATIONS` entries have demo coordinates.
- Known limits: the camera, install prompt and offline mode need real-device testing; iPhone Safari has no install prompt (instructions are shown); the demo panel in Profile is English only; shell files are cached until `VERSION` in `sw.js` changes.
- Tested with jsdom (64 checks for this patch plus a crawl of every rider, agent, station, admin, provider, distributor and fleet-owner screen in Luganda and Swahili with no errors and no untranslated strings): QR encode then decode with jsQR for all three stations, camera error paths, late-permission cleanup, simulated live scan, wrong QR, low-data, language persistence, tickets, Find agent sorting, and a simulated service worker. Not yet checked on real devices or with a real camera.

## Patch 7 (reports, CSV, station QR, reconciliation)
- Admin Reports: period filter, totals (swaps, volume, average, platform share, paid to chain, failed and pending), volume by day, volume by station, earnings by party, daily reconciliation card. Export CSV for transactions (with flags and every party share), earnings by party and reconciliation. Rates is now opened from Overview.
- Agent Reports (replaces the Loads list tab, list kept below): loads, amount loaded, commission, swap commission by day, earnings split, CSV. Loads now store `ts`.
- Station Payments: today summary, volume by day, CSV. New Reconcile tab: ZingaPay count, amount, commission and Salamtel reference check against the staff's battery count; Close day locks the result, a difference notifies the admin.
- Station QR: `qrSVG()` is a small self-contained encoder (version 1, level M, byte mode, up to 14 characters, best mask by penalty score). Payload is `ZP:<code>`. Verified by decoding all three station codes with OpenCV. The rider scan box accepts the payload.
- Charts are inline SVG with no libraries, so they work offline. All text inserted into charts and CSV is escaped.
- Known limits: reports use only the data on this device; seeded swaps cover about 34 hours so the 7-day chart has two or three bars; only the demo station can close a day; QR cannot encode station codes over 14 characters (shows a message); printing uses the browser print dialog.
- Tested with jsdom (26 checks for this patch: charts, period filter, all five CSV exports, CSV escaping, agent and station reports, QR sheet and print, reconciliation matched and variance, admin visibility, scan payload) plus the 43 earlier checks. Not yet checked on real devices.

## Patch 6 (admin monitor and user management)
- Admin nav is now Overview, Monitor, Users, Rates, Profile.
- Monitor: lists paid, pending and failed swaps together (`allTx()`), search by receipt no., rider, station or battery ID, status chips including Flagged, station chips. Tapping a row opens the transaction sheet with details, why it is flagged, who earned what and the total allocated. Pending and failed items show that no money moved.
- Flags: automatic rules in `flags()` (returned battery already 80%+ charged, duplicate swap by the same rider at the same station and amount within 10 minutes, 3+ failed attempts within an hour) plus manual admin flags kept in `S.flags`. A new flagged swap notifies the admin inbox. Seeded demo swap 6 has a 92% charged returned battery so one flag shows on a fresh demo.
- Users: `S.users` seeded with 12 demo users. Add user (name, Salamtel number, role, duplicate numbers blocked), search, role chips, user sheet with stats, role change, Suspend/Activate. Suspended station: riders cannot continue to review or retry a payment there. Suspended agent: provider cannot approve their float request.
- Overview: Needs attention card (taps through to filtered Monitor) and Recent admin actions (`S.audit`, last 30).
- Seeded demo swaps now carry receipt number, Salamtel ref, date and rider name so they can be searched and audited. Names typed by admins are HTML-escaped (`esc`). Storage key is `zingapay_v6` (old demo data is ignored).
- Known limits: users are demo records separate from the signed-in demo user; roles switch via Profile, not per user account; no CSV export yet (Patch 7); flags from rules cannot be dismissed, only manual flags can be cleared.
- Tested with jsdom (42 checks for this patch: seeded data, flag rule, filters and search, transaction sheet, manual flag, add/validate/duplicate user, role change, suspend station and agent effects, rider payment regression). Not yet checked on real devices.

## Patch 5 (payment states, notifications, activity)
- Payment results: Success, Pending, Failed. Pending shows a waiting screen; Check status resolves it after about 5 seconds (demo), Cancel ends it, and it expires after 2 minutes. Failed shows the reason and Try again. No money moves until a payment succeeds.
- Failed and pending attempts are stored separately (`S.attempts`) so they never count toward earnings, tiers or reports. They show in Activity with status colours and reopen from there; Home shows a card for a pending payment.
- Offline banner appears when the device goes offline (or via the Profile demo switch) and blocks new payments.
- Notifications inbox (bell icon) per role with unread badge: payments, failures, float requests and approvals, payouts, bonus moves.
- Rider Activity: this-month summary (swaps, spent, cashback), search by station, battery ID or receipt number, and All/Paid/Pending/Failed filter.
- Profile has demo controls: force the next payment result (Success, Pending, Failed, Random) and simulate offline.
- Tested with jsdom (22 checks for this patch plus the earlier role and payment tests). Not yet checked on real devices.

## Patch 4 (more roles, float flow, payouts, roadmap)
- New roles: Float provider, Distributor, Fleet owner (switch in Profile). Profile now lists all 7 demo roles.
- Float flow: agent taps Get float (UGX 500,000 request), provider approves or declines, approval moves money from the provider pool to the agent's float. Provider can add float to the pool.
- Payouts: every earning role can withdraw available earnings to Salamtel (earned minus already paid out); history is shown on each dashboard. Demo minimum UGX 500.
- Float provider now earns 0.2% of each swap; the default pool is 7%. Demo data seeds 24 swaps across 4 bikes.
- Added docs/ROADMAP.md with the definition of done, checklists per phase and decisions needed from the owner.
- Tested with jsdom: float request and approval, payouts for each role, distributor and fleet views, rider payment regression. Not yet checked on real devices.

## Patch 3 (QR, batteries, receipts)
- Rebranded VoltPay to ZingaPay. localStorage key is now `zingapay_v3` (old demo data is ignored). Referral codes now start with `ZP`.
- Scan station QR: simulated scan or manual station code (WGY-01, NTD-02, KSM-03) pre-selects the station and shows the battery being returned and the one issued.
- Every new swap stores a receipt number (ZP-YYMMDD-NNNN), Salamtel reference, date, battery IDs and bonus used.
- Receipts open after payment or by tapping a swap in Activity; Share copies or shares a text summary; Save as PDF uses the browser print dialog.
- Known limits: scanning is simulated (no camera); seeded demo swaps have no receipts; receipts exist for riders only.
- Tested with a jsdom script covering sign-in, scan, payment, receipt, print and Activity; not yet checked on real devices.

## Patch 2.1
- Fixed sign-in overlay never closing (`display:flex` overrode `hidden`). Added centered phone frame for desktop.

## Patch 2
- Fintech UI redesign, SVG icons, sign-in with OTP and referral code.

## Patch 1
- First clickable prototype with chain split, Salamtel pay flow, agent, station and admin views.
