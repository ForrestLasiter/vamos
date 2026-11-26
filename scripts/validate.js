'use strict';
// Checks the course content for mistakes that would break questions.
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { window: {} };
for (const f of ['levels.js', 'levels2.js']) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx);
const units = ctx.window.VAMOS_UNITS;
let problems = 0, levels = 0, items = 0;
const bad = (m) => { problems++; console.log('  ✗ ' + m); };
units.forEach((u, ui) => {
  if (!u.title || !u.es || !u.desc) bad(`unit ${ui + 1} missing title/es/desc`);
  u.levels.forEach((l, li) => {
    levels++;
    const where = `U${ui + 1}L${li + 1} "${l.title}"`;
    if (!l.tip) bad(`${where} has no tip`);
    if (l.items.length < 8) bad(`${where} has only ${l.items.length} items (need 8+)`);
    const es = new Set(), en = new Set();
    for (const it of l.items) {
      items++;
      if (!Array.isArray(it) || it.length !== 2 || !it[0] || !it[1]) { bad(`${where} malformed item ${JSON.stringify(it)}`); continue; }
      const [s, e] = it; const shown = s.split('/')[0];
      if (es.has(shown)) bad(`${where} duplicate Spanish "${shown}"`); es.add(shown);
      if (en.has(e)) bad(`${where} duplicate English "${e}"`); en.add(e);
      if (s !== s.trim() || e !== e.trim()) bad(`${where} stray spaces in ${JSON.stringify(it)}`);
    }
  });
  levels++; // unit test
});
console.log(`${units.length} units, ${levels} levels (incl. unit tests), ${items} words/phrases`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); } else console.log('content OK');
