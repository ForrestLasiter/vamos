'use strict';
// Loaded by main.js only when VAMOS_SMOKE=1. The window is never shown on screen.
const fs = require('fs'); const path = require('path');
module.exports = function drive(win, app) {
  const out = path.join(__dirname, '..', 'out'); fs.mkdirSync(out, { recursive: true });
  const js = (code) => win.webContents.executeJavaScript(code, true);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shot = async (name) => { await wait(250); fs.writeFileSync(path.join(out, name + '.png'), (await win.webContents.capturePage()).toPNG()); };
  const errors = [];
  win.webContents.on('console-message', (e) => { if (e.level === 'error') errors.push(e.message); });
  const fail = (m) => { console.log('SMOKE FAIL: ' + m); app.exit(1); };
  const check = (cond, m) => { if (!cond) throw new Error(m); console.log('  ok  ' + m); };

  win.webContents.once('did-finish-load', async () => {
    try {
      await wait(500);
      check(await js(`document.querySelectorAll('.tile').length === 120`), '120 level tiles on home');
      check(await js(`document.querySelectorAll('.tile:disabled').length === 119`), 'only level 1 unlocked at start');
      await shot('1-home');
      await js(`__vamos.openLevel(0)`); await shot('2-preview');
      await js(`document.getElementById('startBtn').click()`);
      const seen = {};
      // Play level 1 perfectly.
      for (let n = 0; n < 40 && await js(`!!__vamos.quiz && document.querySelector('#qcard') !== null`); n++) {
        const type = await js(`__vamos.quiz.questions[__vamos.quiz.i].type`);
        if (!seen[type]) { await shot('3-q-' + type); }
        await js(`__vamos.answer(true)`);
        if (!seen[type]) { await shot('4-fb-' + type); seen[type] = 1; }
        await js(`__vamos.next()`);
      }
      await shot('5-results');
      check(await js(`__vamos.state.levels.u1l1.stars === 3`), 'perfect run gives 3 stars');
      check(await js(`__vamos.state.xp > 0 && __vamos.state.streak.count === 1`), 'XP and streak recorded');
      // Play level 2 with every first answer wrong: should fail and add retries.
      await js(`__vamos.startQuiz(__vamos.LEVELS[1])`);
      const firstLen = await js(`__vamos.quiz.questions.length`);
      for (let n = 0; n < 60 && await js(`document.querySelector('#qcard') !== null`); n++) {
        await js(`__vamos.answer(!!__vamos.quiz.questions[__vamos.quiz.i].retry)`); await js(`__vamos.next()`);
      }
      check(await js(`__vamos.quiz.questions.length`) > firstLen, 'missed words come back as retries');
      check(await js(`(__vamos.state.levels.u1l2||{}).stars === 0`), 'all-wrong run does not pass');
      await shot('6-failed');
      check(await js(`document.querySelectorAll('.missed li').length > 0`), 'results list words to review');
      // Practice mode.
      await js(`document.getElementById('practiceBtn').click()`);
      check(await js(`!!__vamos.quiz && __vamos.quiz.practice`), 'practice mode starts');
      // Unit test level runs.
      await js(`__vamos.startQuiz(__vamos.LEVELS[5])`);
      check(await js(`__vamos.quiz.questions.length === 16`), 'unit test has 15 questions + match');
      // Saved to disk.
      await wait(400);
      const saved = JSON.parse(fs.readFileSync(path.join(app.getPath('userData'), 'progress.json'), 'utf8'));
      check(saved.levels.u1l1.stars === 3, 'progress saved to disk');
      await js(`__vamos.renderHome()`);
      check(await js(`!document.getElementById('tile-u1l2').disabled`), 'level 2 unlocked after passing level 1');
      await js(`document.getElementById('settingsBtn').click()`); await shot('7-settings');
      check(errors.length === 0, 'no console errors' + (errors.length ? ': ' + [...new Set(errors)].join(' | ').slice(0, 600) : ''));
      console.log('Spanish voices:', await js(`speechSynthesis.getVoices().filter(v=>v.lang.startsWith('es')).map(v=>v.name).join(', ') || 'none'`));
      console.log('SMOKE PASS'); app.exit(0);
    } catch (e) { fail(e.message); }
  });
};
