'use strict';
// Sanity-checks Verb Gym tables: 5 forms per tense, no blanks, spot-checks known forms.
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'verbs.js'), 'utf8'), ctx);
const { verbs } = ctx.window.VAMOS_VERBS;
let bad = 0;
for (const v of verbs) for (const [t, f] of Object.entries(v.forms)) if (f.length !== 5 || f.some((x) => !x || /\s/.test(x))) { bad++; console.log('bad', v.inf, t, f); }
const spot = { 'hablar.preterite.2': 'habló', 'comer.imperfect.3': 'comíamos', 'vivir.present.3': 'vivimos', 'tener.future.0': 'tendré', 'hacer.conditional.4': 'harían',
  'ir.imperfect.3': 'íbamos', 'ser.future.1': 'serás', 'leer.preterite.4': 'leyeron', 'dormir.preterite.2': 'durmió', 'salir.conditional.0': 'saldría', 'escribir.preterite.1': 'escribiste' };
for (const [k, want] of Object.entries(spot)) { const [inf, t, i] = k.split('.'); const got = verbs.find((v) => v.inf === inf).forms[t][i]; if (got !== want) { bad++; console.log(`✗ ${k}: ${got} (want ${want})`); } }
console.log(`${verbs.length} verbs checked`); if (bad) process.exit(1); else console.log('verbs OK');
