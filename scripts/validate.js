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

// Stories
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'stories.js'), 'utf8'), ctx);
const stories = ctx.window.VAMOS_STORIES; let sp = 0;
stories.forEach((st, i) => {
  const where = `story ${i + 1} "${st.title}"`;
  const fail = (m) => { sp++; console.log('  ✗ ' + where + ': ' + m); };
  if (!(st.unit >= 1 && st.unit <= units.length)) fail('bad unit');
  if (st.lines.length < 6) fail('fewer than 6 lines');
  st.lines.forEach((l) => { if (l.length !== 2 || !l[0] || !l[1]) fail('malformed line'); });
  if (st.questions.length !== 3) fail('needs 3 questions');
  st.questions.forEach(([q, opts, a]) => { if (!q || opts.length !== 4 || new Set(opts).size !== 4 || !(a >= 0 && a < 4)) fail('bad question: ' + q); });
});
if (new Set(stories.map((s) => s.unit)).size !== units.length) { sp++; console.log('  ✗ not exactly one story per unit'); }
console.log(`${stories.length} stories`); if (sp) process.exit(1); else console.log('stories OK');

// Recorded audio coverage
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'audio', 'index.js'), 'utf8'), ctx);
const audio = ctx.window.VAMOS_AUDIO; const need = new Set();
for (const u of units) for (const l of u.levels) for (const [s] of l.items) need.add(s.split('/')[0]);
for (const st of stories) { need.add(st.es); for (const [s] of st.lines) need.add(s); }
const missing = [...need].filter((t) => !audio[t] || !fs.existsSync(path.join(__dirname, '..', 'src', 'audio', audio[t] + '.ogg')));
console.log(`${need.size - missing.length} / ${need.size} texts have recorded audio`);
if (missing.length) { console.log('  ✗ missing audio (run: node scripts/make-audio.js):', missing.slice(0, 10).join(' | ')); process.exit(1); } else console.log('audio OK');
