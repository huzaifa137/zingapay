# ZingaPay Roadmap and Definition of Done

Single place to see what is finished, what is next and when each phase counts as done. Update the checkboxes and the progress table in every patch.
Legend: [x] done, [ ] not started. P# = the patch planned to deliver it.

## Progress at a glance

| Phase | Items done | Status |
|---|---|---|
| 1. Frontend prototype (v1.0) | 23 of 23 built | Build complete in Patch 9. Two owner gates open: real-device test run and sign-off (see below) |
| 2. Backend foundation (Laravel) | 0 of 8 | Not started |
| 3. Salamtel integration | 0 of 6 | Not started |
| 4. Security, compliance, QA | 0 of 6 | Not started |
| 5. Pilot and launch | 0 of 5 | Not started |

## Phase 1 is DONE when all of this is true

1. Every participant in README section 5 (rider, agent, float provider, station operator, admin, distributor, fleet owner, referrer) has a working dashboard.
2. The payment lifecycle is complete: success, pending, failed and retry, with clear messages.
3. Every swap shows who earns what, the split is configurable by admin, and each transaction's allocations can be audited.
4. Riders and earners get receipts, activity history, payouts and statements.
5. Admin can configure, monitor, search, flag and export.
6. It works well on real low-end Android phones, tablets and laptops, and passes a basic accessibility check.
7. English and Luganda are available (Swahili optional), and the app can be installed and opened offline (shell only).
8. Code is split into the modules in README section 13, documented, and has a demo walkthrough script.
9. The owner signs off after trying it with real riders, agents and station staff.

## Phase 1: Frontend prototype

- [x] F1 Design system, responsive shell, centered phone frame on desktop (P1-P2)
- [x] F2 Sign-in with OTP and referral code (P2)
- [x] F3 Rider pay flow: station, amount, bonus credit, review with split, PIN, success (P1)
- [x] F4 Scan station QR (simulated) with battery returned/issued IDs (P3)
- [x] F5 Receipts: view, share, save as PDF (P3)
- [x] F6 Rider rewards, tiers, referral code (P2)
- [x] F7 Agent: float, load rider, commissions, float requests (P1, P4)
- [x] F8 Float provider: pool, approve or decline agent requests, add float (P4)
- [x] F9 Distributor and fleet-owner dashboards (P4)
- [x] F10 Payouts to Salamtel for every earning role (P4)
- [x] F11 Station payments view with battery IDs (P1, P3)
- [x] F12 Admin: pool and share configuration, payout totals (P1)
- [x] F13 Pending, failed and timed-out Salamtel payments, retry, cancel, offline banner (P5)
- [x] F14 Notifications inbox with unread badge: payments, bonuses, float requests and approvals, payouts (P5)
- [x] F15 Rider activity search and status filter, monthly summary (P5)
- [x] F16 Admin transaction monitor: search, filters, status, suspicious flags, per-transaction allocation view (P6)
- [x] F17 Admin user management: onboard agents, stations, providers; suspend or activate; role assignment (P6)
- [x] F18 Reports and charts for admin, agent and station; CSV export (P7)
- [x] F19 Station QR display and daily reconciliation view (P7)
- [x] F20 Real camera QR scanning, installable PWA, offline shell, low-data mode (P8)
- [x] F21 Luganda and Swahili translations for rider, agent and station screens; Find agent and Help screens that replaced the "arrives in the next patch" placeholders (P8, delivered together)
- [x] F22 Accessibility and QA pass, automated test suite, split code into README structure (P9). Real-device runs are the owner gate G1 below
- [x] F23 Demo walkthrough script, device test checklist and sign-off sheet (P9). The owner signature is gate G2 below

### Phase 1 owner gates (only the owner or a tester can close these)

- [ ] G1 Real-device test run on at least 3 devices (a low-end Android, an iPhone, a tablet or laptop) using docs/DEVICE_TEST_CHECKLIST.md, including one TalkBack or VoiceOver pass
- [ ] G2 Owner signs docs/SIGNOFF.md after trying the demo script with real riders, agents and station staff

Phase 1 counts as DONE when G1 and G2 are ticked. Nothing else is outstanding in the front end.

## Phase 2: Backend foundation (Laravel + MySQL)

- [ ] B1 Auth: phone + OTP, roles and permissions, sessions or tokens
- [ ] B2 Database design: users, wallets, stations, batteries, bikes, transactions, double-entry ledger entries, commission rules, float allocations and requests, payouts, referrals, audit logs
- [ ] B3 Commission engine ported from `split()` with rules per participant and eligibility conditions
- [ ] B4 Payment and swap API with idempotency keys and status machine (initiated, pending, paid, failed, reversed)
- [ ] B5 Float, payout and settlement services
- [ ] B6 Admin API: users, rates, monitoring, reports
- [ ] B7 Queues, notifications (SMS/in-app), scheduled reconciliation jobs
- [ ] B8 Automated tests for the money logic (the split must always add up to the amount)

## Phase 3: Salamtel integration

- [ ] S1 Get API access: documentation, sandbox, credentials, fees, limits
- [ ] S2 Collections: payment request to the rider and PIN approval on their phone
- [ ] S3 Webhooks with signature checks and replay protection
- [ ] S4 Disbursements for payouts
- [ ] S5 Daily reconciliation against Salamtel statements
- [ ] S6 Provider interface so MTN and Airtel can be added without changing business logic

## Phase 4: Security, compliance, QA

- [ ] Q1 KYC and transaction limits per role
- [ ] Q2 Fraud rules (duplicate swaps, unusual volumes, float abuse) and admin alerts
- [ ] Q3 Encryption, rate limiting, backups, audit trail, secrets management
- [ ] Q4 Penetration test and fixes
- [ ] Q5 Legal and regulatory review for handling customer funds and personal data in Uganda (payment-services licensing, data protection). Confirm with qualified counsel before going live.
- [ ] Q6 Load testing and monitoring

## Phase 5: Pilot and launch

- [ ] L1 Pilot at one station with a small group of riders and agents
- [ ] L2 Support tooling and a dispute process
- [ ] L3 Training material for riders, agents and station staff
- [ ] L4 Staged rollout with monitoring
- [ ] L5 Integrations with Spiro and other operators (battery swap events, station data), if their APIs are available

## Decisions needed from the owner

1. Salamtel: who is the contact for API access, and what are the fees and payout rules?
2. Commissions: who funds the bonus pool, and what are the final percentages? Current numbers are placeholders.
3. Payouts: minimum amounts, fees, and how often? The prototype uses UGX 500 for demos only.
4. Which roles need KYC, and what documents are accepted?
5. Will Spiro (or others) share swap data, or will riders and stations enter it?
6. Licensing: is ZingaPay operating under its own license or under a partner's?

## Open items inside finished frontend work (Patch 8, carried into the sign-off)

- Luganda and Swahili text was drafted without a native review. Have one speaker of each check every string in `i18n.js` (money terms first) before real riders see it.
- Fill in `SUPPORT` at the top of `js/prefs.js` (phone, WhatsApp, email). Help shows a contact row only when a value is set.
- Camera scanning, install, offline and the real station QR need testing on real low-end Android phones and an iPhone (gate G1).
- Find agent uses demo places and distances (`FA` in `js/support.js`, `STATIONS` in `js/core.js`); the real list comes from the backend.

## Placeholder values in the prototype (change in Admin or code)

Pool 7%: rider 2, agent 1, station 1.5, referrer 0.5, fleet owner 0.5, distributor 0.3, float provider 0.2, platform keeps the rest. Agent earns 0.8% on loads. Rider tiers at UGX 100K and 300K. Minimum payout UGX 500.
