/* F21/F22: every visible string on rider, agent and station screens has Luganda and Swahili text. */
const fs = require('fs'), path = require('path');
const H = require('./harness'), T = require('./t');
module.exports = async () => {
  T.section('Translations: no English left on translated screens');
  const w0 = await H.boot(); const dict = w0.ZP_DICT, NAMES = new Set([...w0.eval('STATIONS.map(s=>s.n)'), 'Salamtel Money', 'ZingaPay']); H.stop(); /* proper names are the same in every language */
  for (const l of ['lg', 'sw']) T.ok(Object.keys(dict[l]).length === Object.keys(dict.sw).length && Object.keys(dict.lg).length === Object.keys(dict.sw).length, `Luganda and Swahili have the same number of entries (${Object.keys(dict[l]).length})`);
  const placeholders = s => (s.match(/\{\d\}/g) || []).sort().join(',');
  for (const l of ['lg', 'sw']) { const bad = Object.keys(dict[l]).filter(k => placeholders(k) !== placeholders(dict[l][k])); T.eq(bad, [], `[${l}] every translation keeps its {0} {1} placeholders`); }
  for (const l of ['lg', 'sw']) { const same = Object.keys(dict[l]).filter(k => dict[l][k] === k && k.length > 12 && !NAMES.has(k)); T.ok(same.length === 0, `[${l}] no long entry is just the English text`, same.slice(0, 3).join(' | ')); }
  for (const lang of ['lg', 'sw']) {
    const w = await H.boot({ lang }), miss = new Set(), d = dict[lang];
    w.ZP_DICT[lang] = new Proxy(d, { get(t, k) { if (typeof k === 'string' && !(k in t) && !/^\d+$/.test(k) && k.trim()) miss.add(k); return t[k]; } });
    for (const r of ['rider', 'agent', 'station']) {
      H.setRole(w, r); const tabs = H.navTabs(w);
      for (const t of tabs) { H.setRole(w, r, t); await H.tick(2); }
    }
    for (const r of ['rider', 'agent', 'station']) { H.setRole(w, r); for (const c of ['openPay()', 'ACT.find()', 'ACT.help()', 'ACT.help();ACT.rpt()', 'P.step=10;P.dirty=0;openSh();sheet()', 'P.step=19;P.dirty=0;openSh();sheet()']) { await H.openSheet(w, c); await H.closeSheet(w); } }
    const list = [...miss].filter(k => !/^[A-Z]{3}-\d\d$/.test(k) && !NAMES.has(k));
    T.ok(list.length === 0, `[${lang}] ${list.length} strings missing a translation`, list.slice(0, 6).join(' | '));
    T.ok(w.__errs.length === 0, `[${lang}] no script errors`, w.__errs.join(' | ')); H.stop();
  }
};
