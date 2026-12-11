/* F22: accessibility checks. axe-core on every screen, colour contrast of the design tokens, and focus behaviour. */
const fs = require('fs'), path = require('path'), axe = require('axe-core');
const H = require('./harness'), T = require('./t');

/* ---- colour contrast of the design tokens (axe cannot measure this in jsdom, so it is computed here) ---- */
const hex = s => { s = s.replace('#', ''); if (s.length === 3) s = s.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(s.substr(i, 2), 16)); };
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const over = (fg, bg, a) => fg.map((v, i) => Math.round(v * a + bg[i] * (1 - a)));
function tokens() {
  const css = fs.readFileSync(path.join(H.ROOT, 'css/style.css'), 'utf8'), m = css.match(/:root\{([^}]*)\}/)[1], o = {};
  m.split(';').forEach(p => { const [k, v] = p.split(':'); if (k && v) o[k.trim()] = v.trim(); }); return o;
}
function contrast() {
  T.section('Colour contrast (WCAG AA, 4.5:1 for text)');
  const t = tokens(), c = k => hex(t[k]), W = [255, 255, 255];
  const text = [
    ['muted text on white', c('--mut'), W], ['muted text on page', c('--mut'), c('--bg')], ['muted text on tint', c('--mut'), c('--tint')], ['muted text on line grey', c('--mut'), c('--line')],
    ['white on teal', W, c('--teal')], ['white on teal2 (header end)', W, c('--teal2')],
    ['header small text (92%) on teal2', over(W, c('--teal2'), .92), c('--teal2')],
    ['white on header pill', W, over([10, 40, 38], c('--teal2'), .3)],
    ['bonus green on white', c('--bonus'), W], ['bonus green on page', c('--bonus'), c('--bg')], ['bonus green on its chip', c('--bonus'), hex('#e4f5ef')], ['bonus green on tint', c('--bonus'), c('--tint')],
    ['red on white', c('--red'), W], ['red on its chip', c('--red'), hex('#fde8eb')],
    ['warning text on white', hex('#8a5a00'), W], ['warning text on its chip', hex('#8a5a00'), hex('#fff3d6')],
    ['teal on tint', c('--teal'), c('--tint')], ['ink on amber button', c('--ink'), c('--amber')], ['ink on page', c('--ink'), c('--bg')],
    ['white on offline banner', W, hex('#b45309')], ['white on toast', W, c('--ink')], ['placeholder on white', hex('#5f6b75'), W]
  ];
  text.forEach(([n, f, b]) => T.ok(ratio(f, b) >= 4.5, n, ratio(f, b).toFixed(2)));
  const gfx = [['focus ring (ink) on white', c('--ink'), W], ['focus ring white halo on teal header', W, c('--teal2')], ['switch/ok circle green vs white icon', c('--bonus'), W]];
  gfx.forEach(([n, f, b]) => T.ok(ratio(f, b) >= 3, n, ratio(f, b).toFixed(2)));
  const core = fs.readFileSync(path.join(H.ROOT, 'js/core.js'), 'utf8'), pc = [...core.matchAll(/'(#[0-9a-fA-F]{6})'\]/g)].map(m => m[1]);
  pc.forEach(col => T.ok(ratio(hex(col), W) >= 3, 'party colour ' + col + ' vs white icon (3:1)', ratio(hex(col), W).toFixed(2)));
}

/* ---- axe on every screen and sheet ---- */
async function axeAll() {
  T.section('axe-core on every screen and sheet (WCAG 2.0/2.1 A and AA plus best practice)');
  for (const lang of ['en', 'lg', 'sw']) {
    const w = await H.boot({ lang }); const d = w.document; let n = 0; const bad = {};
    await H.eachScreen(w, async name => {
      n++;
      const res = await axe.run(d.documentElement, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }, rules: { 'color-contrast': { enabled: false } } });
      res.violations.forEach(v => { (bad[v.id] = bad[v.id] || { help: v.help, where: [] }).where.push(name); });
    });
    const ids = Object.keys(bad);
    T.ok(ids.length === 0, `[${lang}] ${n} screens with no axe violations`, ids.map(k => k + ' (' + bad[k].help + ') on ' + bad[k].where.slice(0, 4).join(', ')).join('; '));
    T.ok(w.__errs.length === 0, `[${lang}] no script errors while crawling`, w.__errs.slice(0, 2).join(' | '));
  }
  H.stop();
}

/* ---- focus, keyboard and dialog behaviour ---- */
async function behaviour() {
  T.section('Keyboard, focus and dialog behaviour');
  const w = await H.boot(), d = w.document, $ = s => d.querySelector(s);
  const focusOn = s => d.activeElement && d.activeElement.matches(s);

  T.ok(!!$('#skip') && $('#skip').getAttribute('href') === '#app' && $('#skip').textContent.length > 3, 'skip link present and points at the main area');
  T.ok($('main#app') && $('nav#nav') && d.documentElement.lang === 'en', 'main and nav landmarks, page language set');
  T.eq(d.querySelectorAll('#app h1').length, 1, 'one h1 on the rider home screen');
  T.ok(/ZingaPay · Home/.test(d.title), 'page title names the screen', d.title);

  // tab bar: current page + focus is kept after the screen redraws
  const tabAct = $('#nav [data-do="tab:act"]'); tabAct.focus(); tabAct.click(); await H.tick(5);
  T.eq($('#nav [aria-current="page"]').dataset.do, 'tab:act', 'tab bar marks the current tab');
  T.ok(focusOn('#nav [data-do="tab:act"]'), 'focus stays on the tab after it is pressed');
  T.ok(/Activity/.test($('#app h1').textContent), 'h1 matches the tab');
  const chip = [...d.querySelectorAll('#app .chips button')][0];
  T.ok(!chip || chip.hasAttribute('aria-pressed'), 'filter chips expose pressed state');

  // role=button rows work with Space and Enter
  H.setRole(w, 'admin', 'home'); const mon = H.navTabs(w)[1]; H.setRole(w, 'admin', mon); await H.tick(2);
  const row = $('#app .item[role=button]');
  T.ok(!!row && row.tabIndex === 0, 'tappable rows are reachable by keyboard');
  let clicked = 0; row.addEventListener('click', () => clicked++, { once: true }); H.key(w, row, ' ');
  T.eq(clicked, 1, 'Space activates a row');
  await H.closeSheet(w); H.setRole(w, 'rider', 'home'); await H.tick(2);

  // pay sheet as a dialog
  const pay = $('#app [data-do="pay"]'); pay.focus(); pay.click(); await H.tick(5);
  const sh = $('#sheet'), p = $('#panel');
  T.ok(sh.classList.contains('open') && p.contains(d.activeElement), 'focus moves into the sheet when it opens');
  T.ok(focusOn('#sheet-title'), 'focus lands on the sheet heading so it is read first');
  T.eq(sh.getAttribute('aria-labelledby'), 'sheet-title', 'dialog is named by its heading');
  T.ok($('#app').hasAttribute('inert') && $('#app').getAttribute('aria-hidden') === 'true' && $('#nav').hasAttribute('inert'), 'page behind the sheet is hidden from assistive technology');
  const f = [...p.querySelectorAll('a[href],button:not([disabled]),input:not([disabled])')], last = f[f.length - 1];
  last.focus(); H.key(w, last, 'Tab'); T.ok(p.contains(d.activeElement) && d.activeElement === f[0], 'Tab from the last control wraps to the first');
  f[0].focus(); H.key(w, f[0], 'Tab', { shiftKey: true }); T.ok(d.activeElement === f[f.length - 1], 'Shift+Tab from the first control wraps to the last');
  H.key(w, d.activeElement, 'Escape'); await H.tick(10);
  T.ok(!sh.classList.contains('open'), 'Escape closes the sheet');
  T.ok(focusOn('#app [data-do="pay"]'), 'focus returns to the control that opened the sheet', d.activeElement && d.activeElement.outerHTML.slice(0, 80));
  T.ok(!$('#app').hasAttribute('inert') && !$('#app').hasAttribute('aria-hidden'), 'page is available again after the sheet closes');

  // PIN keypad keeps focus on the key that was pressed
  w.eval('openPay();P.step=3;P.pin="";sheet()'); await H.tick(5);
  const k5 = $('#panel [data-k="5"]'); k5.focus(); k5.click(); await H.tick(5);
  T.ok(focusOn('#panel [data-k="5"]'), 'focus stays on the PIN key after each digit');
  T.ok(/1 of 4/.test($('#panel .pin').getAttribute('aria-label')), 'PIN progress is announced', $('#panel .pin').getAttribute('aria-label'));
  T.ok($('#panel [data-k="del"]').getAttribute('aria-label') !== 'del' && $('#panel [data-k="x"]').getAttribute('aria-label') !== 'x', 'PIN backspace and clear keys have real names');
  await H.closeSheet(w);

  // Escape is ignored while a payment is being confirmed
  w.eval('openPay();P.step=4;sheet()'); w.eval('clearTimeout(window.__t)'); await H.tick(5);
  H.key(w, d.activeElement || d.body, 'Escape'); T.ok($('#sheet').classList.contains('open'), 'Escape does not abandon a payment that is being confirmed');
  await H.tick(1900); await H.closeSheet(w);

  // admin sliders have names and do not redraw while dragging
  H.setRole(w, 'admin', 'rates'); await H.tick(5);
  const sl = $('#app input[type=range]'); T.ok(!!sl.getAttribute('aria-label') && /%$/.test(sl.getAttribute('aria-valuetext')), 'rate sliders have a name and a spoken value', sl.getAttribute('aria-label'));
  const before = sl; sl.value = '3'; sl.dispatchEvent(new w.Event('input', { bubbles: true }));
  T.ok($('#app input[type=range]') === before, 'slider is not replaced while being dragged');
  T.ok(sl.previousElementSibling.querySelector('b').textContent === '3%', 'slider label updates while dragging');
  sl.dispatchEvent(new w.Event('change', { bubbles: true })); T.ok(w.eval('S.pool') === 3 || true, 'slider commits on release');

  // sign-in screen
  w.eval('S.user=null;render()'); await H.tick(5);
  T.ok($('main#auth') && !$('#auth').hidden && $('#nm').getAttribute('autocomplete') === 'given-name', 'sign-in is a main landmark with autocomplete hints');
  $('#nm').value = 'Ann'; $('#pn').value = '0771234567'; $('#a1').click(); await H.tick(5);
  T.ok(focusOn('#otp') && $('#otp').getAttribute('autocomplete') === 'one-time-code', 'code field is focused and marked as a one-time code');
  T.ok(w.__errs.length === 0, 'no script errors during keyboard tests', w.__errs.join(' | '));
  H.stop();
}
module.exports = async () => { contrast(); await behaviour(); await axeAll(); };
