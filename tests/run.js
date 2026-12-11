/* node tests/run.js [name]   Runs every *.test.js (or the one named) and exits 1 if anything failed. */
const fs = require('fs'), path = require('path'), T = require('./t');
(async () => {
  const only = process.argv[2], files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js') && (!only || f.startsWith(only)));
  for (const f of files) { console.log('\n=== ' + f); try { await require('./' + f)(); } catch (e) { console.log('  CRASH', e.stack || e); T.ok(false, f + ' crashed'); } }
  const s = T.stats(); console.log(`\n${s.pass} passed, ${s.fail} failed`); if (s.fail) { console.log(s.failed.map(x => ' - ' + x).join('\n')); process.exit(1); } process.exit(0);
})();
