/* Tiny assertion helper so the tests need no framework. */
let pass = 0, fail = 0; const failed = [];
const ok = (cond, name, extra) => { if (cond) pass++; else { fail++; failed.push(name + (extra ? ' :: ' + extra : '')); console.log('  FAIL', name, extra || ''); } };
const eq = (a, b, name) => ok(JSON.stringify(a) === JSON.stringify(b), name, 'got ' + JSON.stringify(a) + ' expected ' + JSON.stringify(b));
const near = (a, b, name, eps = 0.005) => ok(Math.abs(a - b) <= eps, name, 'got ' + a + ' expected ' + b);
const section = n => console.log('\n' + n);
const stats = () => ({ pass, fail, failed });
module.exports = { ok, eq, near, section, stats };
