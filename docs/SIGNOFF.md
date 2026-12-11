# Phase 1 sign-off (Frontend prototype v1.0)

Phase 1 is finished when the owner signs below. The developer fills the Evidence column. The owner fills the rest. Nothing here is signed yet.

## Definition of done (from docs/ROADMAP.md)

| # | Requirement | Evidence | Owner accepts |
|---|---|---|---|
| 1 | Every participant has a working dashboard (rider, agent, float provider, station, admin, distributor, fleet owner, referrer) | Demo script parts 2 to 5. `tests/flows.test.js` | [ ] |
| 2 | Payment lifecycle: success, pending, failed, retry, clear messages | Demo script part 2. `tests/flows.test.js` (payment lifecycle) | [ ] |
| 3 | Every swap shows who earns what, admin can change the split, allocations are auditable | Admin Monitor and Rates. `tests/flows.test.js` (split adds up to the pool) | [ ] |
| 4 | Receipts, activity, payouts, statements | Receipts and CSV exports. `tests/flows.test.js` | [ ] |
| 5 | Admin can configure, monitor, search, flag, export | Demo script part 5 | [ ] |
| 6 | Works on real low-end phones, tablets and laptops, and passes a basic accessibility check | Automated: `tests/a11y.test.js`, docs/ACCESSIBILITY.md. Devices: docs/DEVICE_TEST_CHECKLIST.md results (not yet run) | [ ] |
| 7 | English and Luganda (Swahili optional); installable; opens offline | `tests/i18n.test.js`. Native-speaker review not yet done (below) | [ ] |
| 8 | Code split into the README structure, documented, demo script exists | `css/`, `js/`, README section 13, docs/DEMO_SCRIPT.md | [ ] |
| 9 | Owner tried it with real riders, agents and station staff | Owner to run docs/DEMO_SCRIPT.md with them | [ ] |

## Open items to close before or at sign-off

- [ ] Real-device checklist run on at least 3 devices (docs/DEVICE_TEST_CHECKLIST.md), results recorded there.
- [ ] One Luganda speaker and one Swahili speaker have reviewed every string in `js/i18n.js`, money words first.
- [ ] Support phone, WhatsApp and email set in `SUPPORT` at the top of `js/prefs.js`.
- [ ] A screen reader pass (TalkBack or VoiceOver) by a person (checklist part F).

## Known limits the owner accepts for Phase 1

- All money, balances and rewards are simulated. Nothing connects to Salamtel.
- Data lives on each device (localStorage). Reports show only that device's data.
- Splits are calculated in the browser. In production the server must calculate and validate them.
- Percentages, payout minimum (UGX 500) and tiers are placeholders.
- Office screens (admin, float provider, distributor, fleet owner) are English only.
- Find agent uses demo places and distances.
- Only the demo station (Wandegeya) can close a reconciliation day.

## Decisions still needed from the owner (Phase 2 and 3)

See docs/ROADMAP.md, "Decisions needed from the owner".

## Sign-off

I have reviewed the prototype against the table above and accept Phase 1.

Owner name: ______________________  Signature: ______________________  Date: ______________

Developer name: ____________________  Date: ______________
