/* ZingaPay test harness. Loads the real index.html in jsdom (served from a small local http server) so the
   scripts run in the same order and scope as in a phone browser. No test framework needed: node tests/run.js */
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = process.env.ZP_ROOT || path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
let SRV = null, PORT = 0;
const serve = () => new Promise(ok => {
  if (SRV) return ok(PORT);
  SRV = http.createServer((q, s) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.statusCode = 404; return s.end('not found'); }
    s.setHeader('content-type', MIME[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
  }).listen(0, () => { PORT = SRV.address().port; ok(PORT); });
});
const stop = () => { if (SRV) SRV.close(); SRV = null; };
const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));

async function boot({ lang = 'en', signin = true, low = false, online = true } = {}) {
  const errs = [], port = await serve(), vc = new VirtualConsole();
  vc.on('jsdomError', e => { const m = String(e.detail || e.message || e); if (!/fonts\.googleapis\.com|navigation to another Document/.test(m)) errs.push(m); }); /* the two ignored messages are jsdom limits (web font, file download), not app errors */
  vc.on('error', e => errs.push(String(e)));
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'http://localhost:' + port + '/', runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.localStorage.setItem('zingapay_prefs', JSON.stringify({ lang, low }));
      w.scrollTo = () => {}; w.HTMLElement.prototype.scrollTo = function () {}; w.HTMLElement.prototype.scrollIntoView = function () {};
      w.matchMedia = w.matchMedia || (q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
      // jsdom has no layout engine: offsetParent is always null. Treat attached, non-hidden elements as visible.
      Object.defineProperty(w.HTMLElement.prototype, 'offsetParent', { get() { return this.isConnected && !this.closest('[hidden]') ? this.parentNode : null; } });
    }
  });
  await new Promise(r => dom.window.addEventListener('load', r)); await tick(50);
  const w = dom.window; w.__errs = errs; w.__dom = dom;
  if (signin) {
    const d = w.document;
    d.querySelector('#nm').value = 'Test Rider'; d.querySelector('#pn').value = '0752410221'; d.querySelector('#a1').click();
    d.querySelector('#otp').value = '123456'; d.querySelector('#a2').click();
  }
  return w;
}
const ev = (w, code) => w.eval(code);
const click = (w, sel) => { const e = typeof sel === 'string' ? w.document.querySelector(sel) : sel; if (!e) throw new Error('missing ' + sel); e.click(); };
const doClick = (w, k) => click(w, '[data-do="' + k + '"]');
const key = (w, el, k, opts = {}) => { el.dispatchEvent(new w.KeyboardEvent('keydown', Object.assign({ key: k, bubbles: true, cancelable: true }, opts))); };
const ROLES = ['rider', 'agent', 'station', 'provider', 'distributor', 'owner', 'admin'];
const setRole = (w, r, tab = 'home') => { ev(w, `S.role='${r}';S.tab='${tab}';render()`); };
const navTabs = w => [...w.document.querySelectorAll('#nav button')].map(b => b.dataset.do.slice(4));
const openSheet = (w, code) => { ev(w, code); return tick(5); };
const closeSheet = async w => { ev(w, 'close()'); await tick(5); };

/* Every screen a person can reach: each role's tabs, the admin rates tab, and every sheet. */
async function eachScreen(w, fn) {
  for (const r of ROLES) {
    setRole(w, r); const tabs = navTabs(w);
    if (r === 'admin') tabs.push('rates');
    for (const t of tabs) { setRole(w, r, t); await tick(2); await fn(`${r}:${t}`); }
  }
  setRole(w, 'rider');
  const id = () => ev(w, 'allTx()[0].id'), uid = () => ev(w, 'S.users[0].id');
  const sheets = [
    ['rider', 'pay-choose', 'openPay()'], ['rider', 'pay-scan', 'openPay(1)'], ['rider', 'pay-review', 'openPay();P.step=2;sheet()'],
    ['rider', 'pay-pin', 'openPay();P.step=3;P.pin="12";sheet()'],
    ['rider', 'receipt', 'openReceipt(S.ledger[0].id)'], ['rider', 'notifications', 'P.step=10;P.dirty=0;openSh();sheet()'],
    ['rider', 'find-agent', 'ACT.find()'], ['rider', 'help', 'ACT.help()'], ['rider', 'report-problem', 'ACT.help();ACT.rpt()'],
    ['rider', 'install', 'P.step=19;P.dirty=0;openSh();sheet()'],
    ['station', 'station-qr', 'ACT.qr()'], ['agent', 'help-agent', 'ACT.help()'],
    ['admin', 'tx-sheet', `P.step=11;P.txid=${JSON.stringify(id())};P.dirty=0;openSh();sheet()`],
    ['admin', 'user-sheet', `P.step=12;P.uid=${JSON.stringify(uid())};P.dirty=0;openSh();sheet()`],
    ['admin', 'add-user', 'P.step=13;P.nu={n:"",ph:"",role:"agent"};P.dirty=0;openSh();sheet()'],
    ['admin', 'support-list', 'ACT.tk()']
  ];
  for (const [role, name, code] of sheets) { setRole(w, role); await openSheet(w, code); await fn('sheet:' + name); await closeSheet(w); }
}
module.exports = { boot, stop, tick, ev, click, doClick, key, ROLES, setRole, navTabs, openSheet, closeSheet, eachScreen, ROOT };
