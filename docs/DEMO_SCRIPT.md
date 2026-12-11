# ZingaPay demo walkthrough (about 20 minutes)

For showing the Phase 1 prototype to the owner, partners, station staff, riders and agents. Everything on screen is simulated. Say so at the start.

## Before you start (5 minutes)

1. Open the app on a phone over https (the camera and install only work on https or localhost). Keep a laptop copy open as a backup.
2. Sign in once. Open Profile, choose language English, switch Low-data mode off, set "Demo: next payment result" to Success, switch "Simulate offline" off.
3. To start from clean data at any time: Profile, Demo role, Admin, Overview, Reset demo. The language you chose is kept.
4. Charge the phone. Allow camera permission before the audience arrives.

Demo values: any 6 digits work as the sign-in code, any 4 digits work as the Salamtel PIN. Station codes: WGY-01, NTD-02, KSM-03. Referral code format: ZP plus the last 4 digits of the referrer's phone.

## 1. The idea (1 minute)

"A rider pays for a battery swap with Salamtel. Out of each swap a 7% pool is shared with everyone who made it happen: the rider, the agent who loaded the wallet, the station, the referrer, the fleet owner, the distributor and the float provider. ZingaPay keeps what is left. Every share can be changed by the admin and every allocation can be audited."

## 2. Rider (6 minutes)

| Step | Do | Say |
|---|---|---|
| 1 | Sign in: name, phone, send code, any 6 digits. Leave referral empty. | "No referral code means the referrer share goes to the platform." |
| 2 | Home: point at the wallet, bonus credit and the Services grid. | "Wallet, bonus, and everything a rider needs on one screen." |
| 3 | Tap Pay swap, then Scan QR. Scan the printed station QR, or use "Demo: simulate a scan", or type WGY-01. | "The code carries the station. The battery returned and issued are recorded for the station." |
| 4 | Choose 15K, tap Review payment. Point at "Where the money goes". | "This is the split. The rider sees what they earn back." |
| 5 | Pay with Salamtel, enter any 4 digits. | "In production the rider approves on their own Salamtel prompt." |
| 6 | Success, then View receipt, Share, Save as PDF. | "Receipt number, battery IDs and Salamtel reference for disputes." |
| 7 | Profile: set next result to Failed. Pay again. Show the failure message, then set Success and tap Try again. | "A failed payment never moves money and never counts as earnings." |
| 8 | Set next result to Pending. Pay. Tap Check status after 5 seconds. | "Pending expires after 2 minutes. No money is taken until Salamtel confirms." |
| 9 | Profile: Simulate offline. Try Pay swap. Switch it off. | "Offline is handled in plain words, not a crash." |
| 10 | Activity (search, filters, monthly summary), Rewards (tier, referral code), Home: Use bonus. | "Silver at UGX 100,000 spent, Gold at 300,000." |
| 11 | Find agent, then Help and Report a problem. | "Agents and stations nearby. Problems go straight to the admin." |

## 3. Agent and float provider (3 minutes)

1. Profile, Demo role, Float agent. Show float, Load rider (enter 0771112233 and 20000, Send float to rider). "Agents earn 0.8% on each load."
2. Get float (UGX 500,000 request).
3. Switch to Float provider, Requests, approve it. Switch back: the float arrived. Mention decline and the pool balance.

## 4. Station, distributor, fleet owner (3 minutes)

1. Station operator: Payments (battery IDs, volume chart, Export CSV), Show QR (print it), Reconcile (enter a battery count, Close day, a difference notifies the admin).
2. Distributor: agents list and earnings. Fleet owner: bikes and earnings per bike.
3. Every earning role has Withdraw to Salamtel. Show one.

## 5. Admin (4 minutes)

1. Overview: Needs attention (flagged, pending, failed, suspended, support requests) and Recent admin actions.
2. Monitor: search by receipt or battery ID, filters, open a flagged swap, show the allocation per party, flag and clear.
3. Users: add a user, suspend the station Wandegeya Swap Hub, go to the rider and try to pay there: it is blocked. Activate it again.
4. Rates (from Overview): drag a slider, show the stack bar and the warning when shares exceed the pool.
5. Reports: period chips, charts, earnings by party, reconciliation status, Export CSV. "Spreadsheet formulas in names cannot run."

## 6. Languages, install, offline (2 minutes)

1. Profile, Language: Luganda, then Kiswahili. "Rider, agent and station screens are translated. Office screens stay in English."
2. Install the app (Install ZingaPay, or the iPhone steps). Open it from the home screen with data off. "The app opens offline. Only payments need a connection."

## 7. Close (1 minute)

"This is Phase 1, the front end. Next is Phase 2, the Laravel and MySQL back end, where the same split rules run on the server. We still need from the owner: the Salamtel contact and fees, the final percentages and who funds the pool, payout minimums, KYC rules, Spiro data access and the licensing route." (See docs/ROADMAP.md, Decisions needed.)

## If something goes wrong

| Problem | Do this |
|---|---|
| Camera does not start | Use "Scan from a photo", type WGY-01, or "Demo: simulate a scan". |
| Screen is stale after an update | Profile, Check for updates, then close and reopen the app. |
| Data looks odd | Admin, Overview, Reset demo. |
| No internet | The app still opens. Say so, then continue; payments need a connection. |
| Someone asks if money is real | No. Everything is simulated until the back end and Salamtel are live. |

## Questions people ask

- Where do the percentages come from? Placeholders. The owner decides.
- Is this secure? Not yet a production system. Balances and splits must be calculated on the server (README section 12).
- Does it work on cheap phones? Low-data mode, offline shell and small lists are built for that. Real-device results go in docs/SIGNOFF.md.
