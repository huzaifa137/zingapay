# ZingaPay Development Log

Newest first. All balances and transactions are simulated (frontend prototype).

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
