# VoltPay (SPIRO PAYMENT APP) — Handoff for Claude agents

Update this file after EVERY patch. Newest entry goes at the top of the Changelog.

## Goal
Mobile-first payment + bonus app for electric-motorcycle battery swaps in Uganda (Spiro and others).
Riders pay via **Salamtel** (MTN/Airtel integrations come later). Each payment pays a bonus pool to everyone in the chain.
Phase 1 = frontend only (HTML/CSS/JS), simulating the future backend. Owner stack: Laravel/Blade/MySQL/jQuery, so keep the logic portable.

## Files
- `index.html` shell: header, role switcher, 4 views, pay sheet, toast
- `app.css` fintech look modelled on the user's reference screenshot: teal gradient header (#1f6f6b to #2f8a85), white rounded body, amber #f5b50a accent, font Sora
- `app.js` state, split engine, 4 role views, payment flow
Open `index.html` directly. State persists in localStorage key `voltpay_v2` (Admin → Reset demo data clears it).

## UI rules (user decisions)
- NO emojis anywhere. Use the inline SVG icon set `D` / `I(name)` in app.js (add new icons there).
- Pattern: greeting header with balance + round action buttons, Services tile grid, white cards, bottom tab bar. Role switching lives in Profile tab (demo only).

## Chain & bonus model (all % of the swap amount, editable in Admin)
Pool 6% total. Defaults: rider 2, float agent 1, station 1.5, referrer 0.5, bike owner/fleet 0.5, distributor 0.3, platform keeps the remainder.
Rider tiers add to rider cashback: Bronze 0, Silver (UGX 100K spent) +0.25, Gold (300K) +0.5.
If the rider signed up without a referral code, the referrer share goes to the platform (see `split`). Referral code format `VP` + last 4 digits of the referrer's phone.
Agents also earn 0.8% on every float load. `split(amount, mine)` in app.js is the single source of truth; port it to a Laravel service.

## Flows built
- Rider: wallet + bonus, tier progress, recent swaps, move bonus to wallet, 5-step pay sheet (station/amount/use bonus → review with chain split → Salamtel PIN → processing → success with split)
- Agent: float balance, load rider, buy float, commissions
- Station: live payments and commission (fixed to station 0 in demo)
- Admin: sliders for pool/shares, payout totals per party, reset

## Not built yet (suggested next patches)
1. (done in Patch 2) Sign-in with name, phone, OTP and optional referral code
2. QR scan of station code, battery ID, swap receipt/PDF
3. Distributor and Fleet-owner dashboards; settlement/withdrawal history screen
4. Failed/pending Salamtel states, retry, offline banner
5. Swahili/Luganda labels; low-data mode
6. Backend: Laravel API, ledger table (one row per party per payment), Salamtel webhook, idempotency keys

## Changelog
- Patch 2.1 (bug fix): `.auth` and `.tabs` set `display:flex`, which overrode the HTML `hidden` attribute, so the sign-in overlay never closed. Fixed with a global `[hidden]{display:none!important}` rule in app.css (keep it; never remove). Also: everything sits in a `.device` wrapper; on screens 700px and wider it renders as a centered phone frame, on phones it is full screen. Sign-in inputs accept Enter.
- Patch 2: full UI redesign (teal fintech style, SVG icons, bottom tab bar, Services grid, Activity/Rewards/Profile tabs, role switch moved to Profile); sign-in flow with OTP + referral code that affects the split; localStorage key now voltpay_v2.
- Patch 1: full clickable prototype (files above).
