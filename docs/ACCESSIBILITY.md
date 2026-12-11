# Accessibility (Patch 9)

Target: WCAG 2.1 level AA for everything a rider, agent or station operator touches, and the same for office screens.

## What was checked

| Check | How | Where |
|---|---|---|
| Automated rules (axe-core, WCAG 2.0/2.1 A and AA, best practice) on every role, tab and pop-up, in English, Luganda and Kiswahili | `node tests/run.js a11y` | `tests/a11y.test.js` |
| Text contrast 4.5:1 and graphics 3:1 for every design token | same | same |
| Keyboard, focus and dialog behaviour | same | same |
| Touch targets 44 px, text size, high-contrast mode | CSS review | `css/components.css`, `css/responsive.css` |

axe cannot measure contrast inside a test browser, so contrast is computed from the colour tokens in `css/style.css`. Change a token and the test tells you if it now fails.

## What the app does

- Landmarks: skip link, `main` (sign-in and app), `nav`, one `h1` per screen, page title names the screen.
- Pop-up sheets are real dialogs: focus moves to the heading, Tab and Shift+Tab stay inside, Escape closes (not while a payment is confirming), the page behind is hidden from screen readers (`inert` and `aria-hidden`), focus returns to the control that opened it.
- Focus is kept when a screen redraws (tab bar, PIN keys, filters, sliders).
- Names and states: current tab, pressed filter chips, PIN progress ("1 of 4 digits entered"), named PIN keys, named sliders with spoken values, charts as images with labels, decorative bars hidden from screen readers.
- Touch: 44 by 44 px minimum for buttons, chips, tabs and close icons; text 12 px or larger.
- Colour: no meaning by colour alone (status chips carry words). Muted text is `#52616b`, bonus green `#087556`, warning `#8a5a00`, red `#c01f35`.
- Focus ring: dark ring with a white halo, visible on white and on the teal header. Windows high-contrast mode keeps borders and focus.
- Motion: respects reduced-motion; Low-data mode turns decoration off.
- Language: the page language follows the chosen language and switches to English on office screens.
- Zoom: pinch zoom is not blocked; font scaling is tolerated.

## Rules for new screens

1. Every icon-only button needs `aria-label` (translated with `tr()`).
2. Every input needs a `<label for>` or `aria-label`.
3. Do not use colour alone to show status. Add a word.
4. New text colours must pass 4.5:1: add the pair to `contrast()` in `tests/a11y.test.js`.
5. New sheet steps should start with an `h2` so the dialog gets a name.
6. Do not redraw a control while the person is using it (see how admin sliders update on `input` and redraw on `change`).
7. Run `node tests/run.js` before every patch.

## Not covered by automation (needs people)

- TalkBack and VoiceOver on real phones (checklist part F in docs/DEVICE_TEST_CHECKLIST.md).
- Reading quality of Luganda and Kiswahili text by native speakers.
- Sunlight readability and thumb reach on real devices.
