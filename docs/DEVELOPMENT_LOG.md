# ZingaPay Development Log

Newest first. All balances and transactions are simulated (frontend prototype).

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
