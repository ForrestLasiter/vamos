'use strict';
// Checks the course content for mistakes that would break questions.
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { window: {} };
const FILES = require('./content-files');
for (const f of FILES.levels) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx);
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
// The same Spanish must not appear in two levels (word stats and review are keyed by it).
const seenAt = new Map(); // compared without capitals or punctuation, so "Later" and "later!" count as a repeat
units.forEach((u, ui) => u.levels.forEach((l, li) => l.items.forEach(([sp]) => {
  const k = sp.split('/')[0].toLowerCase().replace(/[¿?¡!.,;:"…]/g, '').replace(/\s+/g, ' ').trim(); const here = `U${ui + 1}L${li + 1}`;
  if (seenAt.has(k)) bad(`"${k}" is in both ${seenAt.get(k)} and ${here}`); else seenAt.set(k, here);
})));
// Every unit needs its own icon/color in UNIT_META (src/app.js).
const appSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'app.js'), 'utf8');
const metaBlock = appSrc.slice(appSrc.indexOf('const UNIT_META = ['), appSrc.indexOf('];', appSrc.indexOf('const UNIT_META = [')));
const metaCount = (metaBlock.match(/\['[^']+', '#[0-9a-f]{6}'\]/g) || []).length;
if (metaCount < units.length) bad(`UNIT_META in app.js has ${metaCount} icons but there are ${units.length} units`);
const icons = [...metaBlock.matchAll(/\['([^']+)', '#/g)].map((m) => m[1].replace(/️/g, ''));
const dupIcons = icons.filter((x, i) => icons.indexOf(x) !== i);
if (dupIcons.length) bad(`UNIT_META reuses icons: ${dupIcons.join(' ')}`);
console.log(`${units.length} units, ${levels} levels (incl. unit tests), ${items} words/phrases`);
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); } else console.log('content OK');

// Stories
for (const f of FILES.stories) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx);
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

// Rules of thumb
for (const f of FILES.rules) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx);
const rules = ctx.window.VAMOS_RULES || []; let rp = 0;
rules.forEach((r, i) => {
  const fail = (m) => { rp++; console.log(`  ✗ rule ${i + 1} "${r.title}": ${m}`); };
  if (!['words', 'grammar'].includes(r.group)) fail('group must be words or grammar');
  if (!r.title || !r.rule) fail('needs a title and a rule');
  if (!Array.isArray(r.examples) || r.examples.length < 2) fail('needs 2+ examples');
  (r.examples || []).forEach((e) => { if (!Array.isArray(e) || e.length !== 2 || !e[0] || !e[1]) fail('malformed example ' + JSON.stringify(e)); });
});
if (new Set(rules.map((r) => r.title)).size !== rules.length) { rp++; console.log('  ✗ two rules have the same title'); }
console.log(`${rules.length} rules of thumb`); if (rp) process.exit(1); else console.log('rules OK');

// Recorded audio coverage
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'audio', 'index.js'), 'utf8'), ctx);
const audio = ctx.window.VAMOS_AUDIO; const need = new Set();
for (const u of units) for (const l of u.levels) for (const [s] of l.items) need.add(s.split('/')[0]);
for (const st of stories) { need.add(st.es); for (const [s] of st.lines) need.add(s); }
for (const r of rules) for (const [s] of r.examples) need.add(s);
const missing = [...need].filter((t) => !audio[t] || !fs.existsSync(path.join(__dirname, '..', 'src', 'audio', audio[t] + '.ogg')));
console.log(`${need.size - missing.length} / ${need.size} texts have recorded audio`);
if (missing.length) { console.log('  ✗ missing audio (run: node scripts/make-audio.js):', missing.slice(0, 10).join(' | ')); process.exit(1); } else console.log('audio OK');
