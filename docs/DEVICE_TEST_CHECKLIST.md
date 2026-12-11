# Real-device test checklist

Automated tests (`tests/`) cannot test a camera, a real touch screen, a slow network, TalkBack or VoiceOver. A person must. Run this on each device below and write the result in the table at the end. Time: about 25 minutes per device.

Serve the app over https (a free static host works). Camera and install do not work on plain http.

## Devices (minimum)

1. A low-end Android phone (2 GB RAM or less, Chrome).
2. A mid-range Android phone with Samsung Internet.
3. An iPhone with Safari.
4. A tablet or a laptop browser (to check the centred phone frame).

## Steps

Mark each step Pass, Fail or N/A. Write what you saw for any Fail.

**A. First load and sign-in**
1. Open the https link. The page appears in under 5 seconds on mobile data. Text is readable without zooming.
2. Sign in with your own name and phone. The number pad appears for phone and code. No layout is cut off at the edges.
3. Switch language to Luganda and Kiswahili on the sign-in screen. Text fits its buttons.

**B. Pay flow**
4. Tap Pay swap, Scan QR. The camera asks permission and shows the rear camera.
5. Scan a printed station QR (Station, Show QR, Print). The station is selected. Try a bad QR: a message appears and scanning continues.
6. Complete a payment (Success). The wallet balance, bonus and receipt are right.
7. Run Failed, Pending and Offline from Profile. Each message is clear.
8. Tap outside the pop-up while "Confirming with Salamtel" shows: nothing closes.

**C. Touch and reading**
9. Every button can be hit with a thumb without touching its neighbour (tab bar, chips, PIN keys, close button).
10. Set the phone font size to Largest. Screens still work; nothing important is hidden.
11. Use the app outdoors in sunlight. Grey text is still readable.

**D. Install and offline**
12. Install the app (Android: Install ZingaPay; iPhone: Share, Add to Home Screen). The icon and name are right.
13. Turn on aeroplane mode. Open the app from the home screen. It opens and shows saved data. Paying shows the offline message.
14. Turn data back on. Profile, Check for updates works.

**E. Slow and cheap data**
15. Turn Low-data mode on. Lists show 15 at a time with Show more. Scanning still works.
16. Throttle to slow 3G or 2G if the device allows. Sign-in and Home still load.

**F. Screen readers (at least one person, 10 minutes)**
17. Turn on TalkBack (Android) or VoiceOver (iPhone). Sign in. Swipe through Home: every button has a name, the tab bar says which tab is current.
18. Open Pay swap. The pop-up title is read first, focus stays inside it, and closing it returns you to Pay swap.
19. Enter a PIN: each key is named and the dot count is announced.

**G. Print**
20. Open a receipt, Save as PDF. The PDF shows only the receipt.

## Results

| Device and browser | Tester | Date | Steps failed (numbers) | Notes |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |

Send failures to the developer with a screenshot and the step number. Fix, retest that device, then record the sign-off in docs/SIGNOFF.md.
