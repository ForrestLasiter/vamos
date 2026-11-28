'use strict';
// Deep content audit (beyond validate.js): finds things that make a question unfair or broken.
// usage: node scripts/audit-content.js
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const FILES = require('./content-files');
const ctx = { window: { VAMOS_UNITS: [], VAMOS_STORIES: [] } };
for (const f of [...FILES.levels, ...FILES.stories]) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx);
const units = ctx.window.VAMOS_UNITS; const stories = ctx.window.VAMOS_STORIES;
const show = (s) => s.split('/')[0];
const low = (s) => s.toLowerCase().trim();
const problems = { sameEnLevel: [], sameEnUnit: [], oddChars: [], spaces: [], emptyish: [], story: [], enEqEs: [] };

units.forEach((u, ui) => {
  const unitEn = new Map();
  u.levels.forEach((l, li) => {
    const levEn = new Map();
    for (const [es, en] of l.items) {
      const where = `U${ui + 1}L${li + 1} "${l.title}"`;
      if (!es || !en || es.trim() !== es || en.trim() !== en) problems.spaces.push(`${where}: [${es}] [${en}]`);
      if (/\s{2,}/.test(es) || /\s{2,}/.test(en)) problems.spaces.push(`${where}: double space in [${es}] / [${en}]`);
      if (/[()\[\]{}<>_*#@=+|\\]/.test(show(es))) problems.oddChars.push(`${where}: ${es}`);
      if (low(show(es)) === low(en)) problems.enEqEs.push(`${where}: ${es} = ${en}`);
      const k = low(en);
      if (levEn.has(k) && levEn.get(k) !== es) problems.sameEnLevel.push(`${where}: "${en}" = ${levEn.get(k)} AND ${es}`);
      levEn.set(k, es);
      if (unitEn.has(k) && unitEn.get(k)[0] !== es && unitEn.get(k)[1] !== li) problems.sameEnUnit.push(`U${ui + 1}: "${en}" = ${unitEn.get(k)[0]} (L${unitEn.get(k)[1] + 1}) AND ${es} (L${li + 1})`);
      unitEn.set(k, [es, li]);
    }
  });
});
stories.forEach((s, i) => {
  const w = `story ${i + 1} (unit ${s.unit})`;
  if (s.lines.length < 4) problems.story.push(`${w}: only ${s.lines.length} lines`);
  s.lines.forEach(([es, en]) => { if (!es || !en) problems.story.push(`${w}: empty line`); });
  s.questions.forEach(([q, opts, a]) => {
    if (opts.length !== 4) problems.story.push(`${w}: "${q}" has ${opts.length} options`);
    if (new Set(opts.map(low)).size !== opts.length) problems.story.push(`${w}: "${q}" has duplicate options`);
    if (!(a >= 0 && a < opts.length)) problems.story.push(`${w}: "${q}" answer index out of range`);
  });
});
let bad = 0;
for (const [k, v] of Object.entries(problems)) {
  console.log(`${k}: ${v.length}`);
  v.slice(0, 400).forEach((x) => console.log('   ' + x));
  if (k !== 'sameEnUnit' && k !== 'enEqEs') bad += v.length; // those two are notes, not errors
}
process.exitCode = bad ? 1 : 0;
