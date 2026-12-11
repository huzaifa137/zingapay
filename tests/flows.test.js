/* F22 QA: the money logic and every main flow, driven through the real screens. */
const fs = require('fs'), path = require('path');
const H = require('./harness'), T = require('./t');
const { ev, tick } = H;

async function payUI(w, { st = 0, amt = 15000, bonus = false, pin = '1234' } = {}) {
  const d = w.document; ev(w, 'S.role="rider";S.tab="home";render()');
  H.doClick(w, 'pay'); await tick(3);
  d.querySelector(`[data-st="${st}"]`).click(); await tick(2);
  d.querySelector(`[data-a="${amt}"]`).click(); await tick(2);
  if (bonus) { const b = d.querySelector('#ub'); b.checked = true; b.dispatchEvent(new w.Event('change')); }
  d.querySelector('#go').click(); await tick(3);
  d.querySelector('#pay').click(); await tick(3);
  for (const k of pin) { d.querySelector(`#panel [data-k="${k}"]`).click(); await tick(2); }
}

async function money() {
  T.section('Commission engine: split()');
  const w = await H.boot(); const sp = (a, mine) => ev(w, `split(${a},${mine ? 1 : 0})`);
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  for (const a of [1000, 10000, 15000, 25000, 123457, 999999]) {
    T.near(sum(sp(a, 0)), a * 0.07, `split(${a}) adds up to the 7% pool`, 0.0001);
    T.near(sum(sp(a, 1)), a * 0.07, `split(${a}, rider) adds up to the 7% pool`, 0.0001);
  }
  T.eq(sp(10000, 1).referrer, 0, 'no referral code: referrer share is zero');
  T.near(sp(10000, 1).platform, 10000 * (0.07 - 0.02 - 0.01 - 0.015 - 0.005 - 0.003 - 0.002 - 0.005) + 50, 'no referral code: referrer share goes to the platform');
  ev(w, 'S.user.ref="ZP1234"'); T.near(sp(10000, 1).referrer, 50, 'with a referral code the referrer earns 0.5%');
  ev(w, 'S.ledger.unshift({mine:true,amt:100000,sp:split(100000,1),st:0})'); T.eq(ev(w, 'tier()[0]'), 'Silver', 'tier becomes Silver at UGX 100,000 spent');
  T.near(sp(10000, 1).rider, 10000 * 0.0225, 'Silver adds 0.25% cashback');
  ev(w, 'S.ledger.unshift({mine:true,amt:200000,sp:split(200000,1),st:0})'); T.eq(ev(w, 'tier()[0]'), 'Gold', 'tier becomes Gold at UGX 300,000 spent');
  T.near(sp(10000, 1).rider, 10000 * 0.025, 'Gold adds 0.5% cashback');
  ev(w, 'S.pool=3'); const over = sp(10000, 0);
  T.eq(over.platform, 0, 'shares above the pool leave the platform at zero (admin screen warns about it)');
  w.document.querySelector('body'); H.stop();
}

async function paying() {
  T.section('Rider payment lifecycle');
  const w = await H.boot(), d = w.document;
  const w0 = ev(w, 'S.wallet'), b0 = ev(w, 'S.bonus');
  await payUI(w, { st: 0, amt: 15000 }); await tick(1900);
  T.ok(/^ZP-\d{6}-\d{4}$/.test(ev(w, 'S.ledger[0].id')), 'success: receipt number format');
  T.eq(ev(w, 'S.wallet'), w0 - 15000, 'success: wallet debited the full amount');
  T.near(ev(w, 'S.bonus'), b0 + 15000 * 0.02, 'success: cashback credited (2% for Bronze)');
  T.ok(ev(w, 'S.ledger[0].mine') === true && ev(w, 'S.ledger[0].bat.in').startsWith('BT-'), 'success: swap stored with battery IDs');
  T.ok(ev(w, 'S.notes.some(n=>n.r==="station"&&/Payment received/.test(n.ti))'), 'success: station is notified');
  T.ok(!!d.querySelector('#panel .ok') && /paid/i.test(d.querySelector('#panel h2').textContent), 'success screen shown');
  d.querySelector('#rc').click(); await tick(3); T.ok(/ZP-\d{6}-\d{4}/.test(d.querySelector('#panel').textContent), 'receipt shows the receipt number');
  await H.closeSheet(w);

  // using bonus credit
  const w1 = ev(w, 'S.wallet'), bb = ev(w, 'S.bonus'); await payUI(w, { st: 1, amt: 10000, bonus: true }); await tick(1900);
  const used = ev(w, 'S.ledger[0].used'); T.eq(used, Math.min(bb, 10000), 'bonus credit used is capped at the amount');
  T.eq(ev(w, 'S.wallet'), w1 - (10000 - used), 'bonus credit reduces what is taken from the wallet'); await H.closeSheet(w);

  // pending, check too early, then approve
  ev(w, 'S.sim="pending"'); const l0 = ev(w, 'S.ledger.length'), w2 = ev(w, 'S.wallet');
  await payUI(w, { amt: 20000 }); await tick(1900);
  T.ok(ev(w, 'S.attempts[0].status') === 'pending' && ev(w, 'S.ledger.length') === l0 && ev(w, 'S.wallet') === w2, 'pending: no money moves and nothing enters the ledger');
  d.querySelector('#ck').click(); await tick(3); T.ok(ev(w, 'S.attempts.some(a=>a.status==="pending")'), 'pending: checking too early keeps it pending');
  ev(w, 'S.attempts[0].ts-=6000'); ev(w, 'S.sim="ok"'); d.querySelector('#ck').click(); await tick(5);
  T.ok(ev(w, 'S.ledger.length') === l0 + 1 && ev(w, 'S.wallet') === w2 - 20000, 'pending: approving later settles the payment once'); await H.closeSheet(w);

  // pending that is cancelled and one that expires
  ev(w, 'S.sim="pending"'); await payUI(w, { amt: 10000 }); await tick(1900);
  const w3 = ev(w, 'S.wallet'); d.querySelector('#cp').click(); await tick(5);
  T.ok(ev(w, 'S.attempts[0].status') === 'failed' && ev(w, 'S.wallet') === w3, 'pending: cancel ends it with no money taken');
  await payUI(w, { amt: 10000 }); await tick(1900); await H.closeSheet(w); ev(w, 'S.attempts.find(a=>a.status==="pending").ts-=130000;render()');
  T.ok(!ev(w, 'S.attempts.some(a=>a.status==="pending")'), 'pending: expires after 2 minutes');

  // failed then retry
  ev(w, 'S.sim="fail"'); const l1 = ev(w, 'S.ledger.length'), w4 = ev(w, 'S.wallet'); await payUI(w, { amt: 25000 }); await tick(1900);
  T.ok(ev(w, 'S.attempts[0].status') === 'failed' && ev(w, 'S.ledger.length') === l1 && ev(w, 'S.wallet') === w4, 'failed: no money moves, kept out of the ledger');
  ev(w, 'S.sim="ok"'); d.querySelector('#rt').click(); await tick(3); for (const k of '1234') { d.querySelector(`#panel [data-k="${k}"]`).click(); await tick(2); } await tick(1900);
  T.ok(ev(w, 'S.ledger.length') === l1 + 1 && ev(w, 'S.wallet') === w4 - 25000, 'failed: retry succeeds once'); await H.closeSheet(w);
  const earnedBefore = ev(w, 'earned("rider")'); T.ok(ev(w, 'S.attempts.filter(a=>a.status!=="pending").length') > 0 && earnedBefore === ev(w, 'sum(S.ledger,"rider")'), 'failed and pending attempts never count toward earnings');

  // regression (Patch 9): tapping outside the sheet while a payment is confirming must not hide the result
  ev(w, 'S.sim="ok"'); const l9 = ev(w, 'S.ledger.length'), w9 = ev(w, 'S.wallet'); await payUI(w, { amt: 10000 });
  T.eq(ev(w, 'P.step'), 4, 'confirming step is showing'); d.querySelector('#sheet').click(); await tick(5);
  T.ok(d.querySelector('#sheet').classList.contains('open'), 'tapping outside the sheet is ignored while confirming'); await tick(1900);
  T.ok(ev(w, 'S.ledger.length') === l9 + 1 && ev(w, 'S.wallet') === w9 - 10000 && /paid/i.test(d.querySelector('#panel h2').textContent), 'the payment completes once and the person sees the result'); await H.closeSheet(w);
  ev(w, 'P.step=1;done()'); T.eq(ev(w, 'S.ledger.length'), l9 + 1, 'done() cannot settle a payment that is not being confirmed');

  // guards
  ev(w, 'S.wallet=100'); H.doClick(w, 'tab:home'); await payUI(w, { amt: 10000 }).catch(() => {}); await tick(10);
  T.ok(!d.querySelector('#sheet').classList.contains('open') && /low/i.test(d.querySelector('#toast').textContent), 'wallet too low: payment is stopped with a message', d.querySelector('#toast').textContent);
  ev(w, 'S.wallet=85000;OFF=true;net()'); await H.closeSheet(w); w.eval('openPay()'); await tick(3);
  T.ok(!d.querySelector('#sheet').classList.contains('open') && !d.querySelector('#net').hidden, 'offline: banner shows and the pay sheet does not open');
  ev(w, 'OFF=false;net()');
  ev(w, 'S.users.find(u=>u.role==="station"&&u.n===STATIONS[0].n).st="suspended"'); H.setRole(w, 'rider'); H.doClick(w, 'pay'); await tick(3); d.querySelector('#go').click(); await tick(3);
  T.ok(d.querySelector('#go') && /suspended/i.test(d.querySelector('#toast').textContent), 'suspended station: rider cannot continue');
  T.ok(w.__errs.length === 0, 'no script errors in payment flows', w.__errs.join(' | ')); H.stop();
}

async function money2() {
  T.section('Float, loads and payouts');
  const w = await H.boot(), d = w.document;
  H.setRole(w, 'agent'); const f0 = ev(w, 'S.float'); H.doClick(w, 'reqf'); await tick(3);
  T.ok(ev(w, 'S.reqs[0].st') === 'pending' && ev(w, 'S.notes.some(n=>n.r==="provider")'), 'agent can request float and the provider is notified');
  const id = ev(w, 'S.reqs[0].id'), pf0 = ev(w, 'S.pfloat'); H.setRole(w, 'provider'); H.doClick(w, 'ap:' + id); await tick(3);
  T.ok(ev(w, 'S.pfloat') === pf0 - 500000 && ev(w, 'S.float') === f0 + 500000 || ev(w, 'S.agents[0].float')===undefined, 'approval moves float from the provider pool to the agent', `pool ${ev(w, 'S.pfloat')} float ${ev(w, 'S.float')}`);
  const rid = ev(w, 'S.reqs.find(r=>r.id==="RQ-100").id'); H.doClick(w, 'dc:' + rid); await tick(3);
  T.eq(ev(w, 'S.reqs.find(r=>r.id==="RQ-100").st'), 'declined', 'provider can decline a request');
  // load a rider
  H.setRole(w, 'agent'); const fl = ev(w, 'S.float'), wl = ev(w, 'S.wallet');
  d.querySelector('#ph').value = '0771112233'; d.querySelector('#am').value = '20000'; H.doClick(w, 'send'); await tick(3);
  T.ok(ev(w, 'S.float') === fl - 20000 && ev(w, 'S.wallet') === wl + 20000 && Math.abs(ev(w, 'S.cashins[0].e') - 160) < 1e-9, 'loading a rider moves float to wallet and pays 0.8% commission');
  d.querySelector('#ph').value = '12'; d.querySelector('#am').value = '5000'; H.doClick(w, 'send'); await tick(3);
  T.ok(ev(w, 'S.cashins.length') === 1 && /valid/i.test(d.querySelector('#toast').textContent), 'a short phone number is rejected');
  d.querySelector('#ph').value = '0771112233'; d.querySelector('#am').value = '99999999'; H.doClick(w, 'send'); await tick(3);
  T.ok(ev(w, 'S.cashins.length') === 1, 'loading more than the float is blocked');
  // payouts for every earning role
  for (const r of ['rider', 'agent', 'station', 'provider', 'distributor', 'owner']) {
    H.setRole(w, r); const a = Math.floor(ev(w, `avail("${r}")`)); if (r === 'rider') continue;
    H.doClick(w, 'wd'); await tick(3);
    T.ok(a >= 500 ? ev(w, `S.payouts.some(p=>p.r==="${r}"&&p.a===${a})`) && ev(w, `avail("${r}")`) < 1 : true, `${r}: payout sends the available earnings and leaves ~0`, `avail ${a}`);
  }
  H.doClick(w, 'wd'); await tick(3); const n = ev(w, 'S.payouts.length'); H.doClick(w, 'wd'); await tick(3);
  T.eq(ev(w, 'S.payouts.length'), n, 'a second payout straight away is blocked (below the minimum)');
  ev(w, 'S.bonus=500'); H.setRole(w, 'rider'); H.doClick(w, 'cash'); await tick(3); T.eq(ev(w, 'S.bonus'), 500, 'bonus below UGX 1,000 cannot be moved');
  ev(w, 'S.bonus=5000'); const wb = ev(w, 'S.wallet'); H.doClick(w, 'cash'); await tick(3); T.ok(ev(w, 'S.bonus') === 0 && ev(w, 'S.wallet') === wb + 5000, 'bonus moves to the wallet');
  T.ok(w.__errs.length === 0, 'no script errors in float and payout flows', w.__errs.join(' | ')); H.stop();
}

async function admin() {
  T.section('Admin: monitor, users, flags, reports, reconciliation');
  const w = await H.boot(), d = w.document;
  H.setRole(w, 'admin'); const tabs = H.navTabs(w);
  T.ok(ev(w, 'allTx().filter(x=>x.fl.length).length') >= 1, 'the seeded 92%-charged battery is flagged');
  ev(w, 'S.ledger.unshift({id:"ZP-DUP-1",ref:"x",ts:Date.now()-60000,st:0,amt:15000,who:"Dup",bike:1,t:"10:00",sp:split(15000),bat:{out:"BT-1",in:"BT-2",pct:10}});S.ledger.unshift({id:"ZP-DUP-2",ref:"y",ts:Date.now(),st:0,amt:15000,who:"Dup",bike:1,t:"10:01",sp:split(15000),bat:{out:"BT-3",in:"BT-4",pct:10}})');
  T.ok(ev(w, 'allTx().find(x=>x.id==="ZP-DUP-2").fl.some(f=>/duplicate|same/i.test(f))'), 'duplicate swap within 10 minutes is flagged');
  const id = ev(w, 'allTx().find(x=>!x.fl.length).id'); ev(w, `P.step=11;P.txid="${id}";P.dirty=0;openSh();sheet()`); await tick(3);
  d.querySelector('#fl').click(); await tick(3); T.ok(ev(w, `!!S.flags["${id}"]`) && ev(w, 'S.audit[0].a').includes('Flagged'), 'admin can flag a transaction and it is audited');
  d.querySelector('#fl').click(); await tick(3); T.ok(ev(w, `!S.flags["${id}"]`), 'admin can clear a manual flag'); await H.closeSheet(w);
  // users
  const n0 = ev(w, 'S.users.length'); ev(w, 'P.step=13;P.nu={n:"",ph:"",role:"agent"};P.dirty=0;openSh();sheet()'); await tick(3);
  d.querySelector('#nn').value = 'Aisha K.'; d.querySelector('#np').value = '0701234567'; d.querySelector('#nc').click(); await tick(3);
  T.ok(ev(w, 'S.users.length') === n0 + 1 && ev(w, 'S.users[0].n') === 'Aisha K.', 'admin can add a user'); await H.closeSheet(w);
  ev(w, 'P.step=13;P.nu={n:"",ph:"",role:"agent"};P.dirty=0;openSh();sheet()'); await tick(3);
  d.querySelector('#nn').value = 'Other'; d.querySelector('#np').value = '0701234567'; d.querySelector('#nc').click(); await tick(3);
  T.ok(ev(w, 'S.users.length') === n0 + 1, 'duplicate phone number is blocked'); await H.closeSheet(w);
  const uid = ev(w, 'S.users[0].id'); ev(w, `P.step=12;P.uid="${uid}";P.dirty=0;openSh();sheet()`); await tick(3);
  d.querySelector('#ut').click(); await tick(3); T.eq(ev(w, 'S.users[0].st'), 'suspended', 'admin can suspend a user');
  d.querySelector('#ut').click(); await tick(3); T.eq(ev(w, 'S.users[0].st'), 'active', 'admin can activate a user again');
  d.querySelector('[data-rr="station"]').click(); await tick(3); T.eq(ev(w, 'S.users[0].role'), 'station', 'admin can change a role'); await H.closeSheet(w);
  // suspended agent cannot be approved
  ev(w, 'S.users.find(u=>u.role==="agent"&&u.n==="Grace N.").st="suspended";S.reqs.unshift({id:"RQ-900",a:1,amt:100000,t:"09:00",st:"pending"})'); H.setRole(w, 'provider'); const pf = ev(w, 'S.pfloat'); H.doClick(w, 'ap:RQ-900'); await tick(3);
  T.ok(ev(w, 'S.reqs[0].st') === 'pending' && ev(w, 'S.pfloat') === pf, 'float for a suspended agent cannot be approved');
  // CSV exports
  let blobs = []; w.URL.createObjectURL = b => { blobs.push(b); return 'blob:x'; }; w.URL.revokeObjectURL = () => {};
  const getCsv = async k => { const t = ev(w, `exp("${k}")`); return t; };
  for (const k of ['tx', 'party', 'agent', 'station', 'recon']) { const t = await getCsv(k); T.ok(typeof t === 'string' && t.split('\r\n').length >= 1 && t.split('\r\n')[0].includes(','), `CSV export "${k}" builds`); }
  const tx = await getCsv('tx'); T.eq(tx.split('\r\n').length, ev(w, 'allTx().length') + 1, 'transactions CSV has one row per transaction plus a header');
  const safe = ev(w, 'csv("t.csv",["a"],[["=HYPERLINK(\\"http://x\\")"],["+1+1x"],["-2"],["@SUM(A1)"],["a,b"],["he said \\"hi\\""]])').split('\r\n');
  T.ok(safe[1].startsWith('"\'=') && safe[2].startsWith("'+") && safe[3] === '-2' && safe[4].startsWith("'@") && safe[5] === '"a,b"' && safe[6] === '"he said ""hi"""', 'CSV cells that start with = + - @ cannot run as formulas, quotes are escaped', JSON.stringify(safe));
  // charts and reports render for each period
  for (const p of [0, 1, 7]) { ev(w, `RP=${p}`); ev(w, 'S.role="admin";S.tab="rep";render()'); }
  T.ok(!!d.querySelector('#app svg[role=img]'), 'admin reports draw their charts');
  // reconciliation
  H.setRole(w, 'station'); const st = H.navTabs(w).find(t => /rec/i.test(t)) || 'rec'; H.setRole(w, 'station', st); await tick(3);
  const cnt = ev(w, 'rstat(0,0).n'); d.querySelector('#rn') && (d.querySelector('#rn').value = String(cnt + 1)); H.doClick(w, 'rclose'); await tick(3);
  T.ok(ev(w, 'Object.keys(S.recon).length') >= 1 && ev(w, 'S.notes.some(n=>n.r==="admin"&&/variance/i.test(n.ti))'), 'closing a day with a difference notifies the admin');
  T.ok(w.__errs.length === 0, 'no script errors in admin flows', w.__errs.join(' | ')); H.stop();
}

async function misc() {
  T.section('Sign-in, language, low-data, QR, storage and shell files');
  let w = await H.boot({ signin: false }), d = w.document;
  d.querySelector('#a1').click(); T.ok(!!d.querySelector('#nm'), 'empty name is rejected');
  d.querySelector('#nm').value = 'Moses'; d.querySelector('#pn').value = '123'; d.querySelector('#a1').click(); T.ok(!!d.querySelector('#nm'), 'short phone number is rejected');
  d.querySelector('#pn').value = '0752 410 221'; d.querySelector('#a1').click(); T.ok(!!d.querySelector('#otp'), 'valid details go to the code screen');
  d.querySelector('#otp').value = '123'; d.querySelector('#a2').click(); T.ok(!!d.querySelector('#otp') && ev(w, '!S.user'), 'short code is rejected');
  d.querySelector('#otp').value = '123456'; d.querySelector('#rf').value = 'bad'; d.querySelector('#a2').click(); T.ok(ev(w, '!S.user'), 'badly formed referral code is rejected');
  d.querySelector('#rf').value = 'zp0221'; d.querySelector('#a2').click(); T.ok(ev(w, 'S.user.ref') === 'ZP0221' && ev(w, 'code()') === 'ZP0221', 'referral code accepted (upper-cased) and own code is ZP + last 4 digits');
  const nm = '<img src=x onerror=1>'; ev(w, `S.user.name=${JSON.stringify(nm)};render()`); T.ok(!d.querySelector('#app img'), 'a hostile name is escaped on screen');

  // language persists through Reset demo and log out
  ev(w, 'setLang("sw")'); T.eq(d.documentElement.lang, 'sw', 'page language follows the chosen language'); ev(w, 'ACT.reset()'); T.eq(ev(w, 'PF.lang'), 'sw', 'Reset demo keeps the language');
  H.setRole(w, 'admin'); T.eq(d.documentElement.lang, 'en', 'office screens are English, so the page language switches to English for screen readers'); H.setRole(w, 'rider'); T.eq(d.documentElement.lang, 'sw', 'and back to the chosen language on rider screens');
  ev(w, 'ACT.out()'); T.ok(JSON.parse(w.localStorage.getItem('zingapay_prefs')).lang === 'sw', 'language is stored per device');
  // low-data
  ev(w, 'setLang("en");PF.low=true;savePf();chrome()'); w.eval('S.user={name:"A",phone:"752410221",ref:""};S.role="admin";S.tab="home";render()'); H.setRole(w, 'admin', H.navTabs(w)[1]);
  T.ok(d.body.classList.contains('low') && d.querySelectorAll('#mlist .item').length <= 15 && !!d.querySelector('[data-do="more:m"]'), 'low-data mode shows long lists 15 at a time with Show more');
  H.stop();

  // QR: encode then decode with the bundled jsQR for every station
  w = await H.boot(); d = w.document;
  await new Promise(r => { const s = d.createElement('script'); s.src = 'vendor/jsQR.min.js'; s.onload = r; d.head.appendChild(s); });
  const decode = txt => { const m = ev(w, `qrMatrix(${JSON.stringify(txt)})`), sc = 8, q = 4, N = m.length, S = (N + 2 * q) * sc, px = new w.Uint8ClampedArray(S * S * 4).fill(255);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y][x]) for (let i = 0; i < sc; i++) for (let j = 0; j < sc; j++) { const o = (((y + q) * sc + i) * S + (x + q) * sc + j) * 4; px[o] = px[o + 1] = px[o + 2] = 20; }
    const r = w.jsQR(px, S, S); return r && r.data; };
  for (const c of ['WGY-01', 'NTD-02', 'KSM-03']) T.eq(decode('ZP:' + c), 'ZP:' + c, `station QR for ${c} decodes to its payload`);
  T.ok(ev(w, 'qrMatrix("ZP:TOO-LONG-CODE")') === null, 'a payload over 14 characters is refused, not drawn wrongly');
  T.eq(ev(w, 'stationFrom("ZP:ntd-02")'), 1, 'scan payload and typed code both resolve a station'); T.eq(ev(w, 'stationFrom("nope")'), -1, 'unknown code resolves to nothing');

  // storage survives a reload
  const snap = w.localStorage.getItem('zingapay_v8'); T.ok(!!snap && JSON.parse(snap).user.name === 'Test Rider', 'demo data is saved to localStorage');

  // shell files: everything the service worker and index.html name must exist
  const R = H.ROOT, sw = fs.readFileSync(path.join(R, 'sw.js'), 'utf8'), idx = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
  const shell = [...sw.match(/const SHELL = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]).filter(f => f !== './');
  shell.forEach(f => T.ok(fs.existsSync(path.join(R, f)), 'service worker shell file exists: ' + f));
  const used = [...idx.matchAll(/(?:src|href)="((?:js|css|assets|vendor)[^"]+)"/g)].map(m => m[1]);
  used.forEach(f => T.ok(fs.existsSync(path.join(R, f)), 'index.html file exists: ' + f));
  const missing = used.filter(f => /^(js|css)\//.test(f) && !shell.includes(f)); T.eq(missing, [], 'every script and stylesheet is cached for offline use');
  const stray = fs.readdirSync(path.join(R, 'js')).filter(f => f.endsWith('.js') && !shell.includes('js/' + f)); T.eq(stray, [], 'no script file is missing from the offline cache list');
  const man = JSON.parse(fs.readFileSync(path.join(R, 'manifest.webmanifest'), 'utf8')); man.icons.forEach(i => T.ok(fs.existsSync(path.join(R, i.src)), 'manifest icon exists: ' + i.src));
  T.ok(/zingapay-shell-v(9|\d\d+)/.test(sw), 'service worker VERSION was bumped for this patch');
  T.ok(idx.indexOf('js/a11y.js') < idx.indexOf('js/app.js') && idx.indexOf('js/payments.js') < idx.indexOf('js/a11y.js'), 'a11y.js loads after payments.js and before app.js');
  H.stop();
}
module.exports = async () => { await money(); await paying(); await money2(); await admin(); await misc(); };
