'use strict';
// Full play-through audit. Loaded by main.js when VAMOS_SMOKE=1 and VAMOS_AUDIT=1 (hidden window, throwaway data).
// Plays EVERY level and EVERY story, checks each question as it renders, then walks every other screen.
const fs = require('fs'); const path = require('path');
module.exports = function drive(win, app) {
  const out = path.join(__dirname, '..', 'out'); fs.mkdirSync(out, { recursive: true });
  const log = []; const say = (m) => { log.push(m); console.log(m); };
  const errors = [];
  win.webContents.on('console-message', (e) => { if (e.level === 'error') errors.push(e.message); });
  win.webContents.on('render-process-gone', (_e, d) => errors.push('renderer gone: ' + d.reason));
  const js = (code) => win.webContents.executeJavaScript(code, true);
  const problems = [];
  const bad = (m) => { problems.push(m); say('  PROBLEM ' + m); };

  // In-page helpers, installed once.
  const HELPERS = `
  window.__audit = {
    strip: (s) => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''),
    // Inspect the question on screen; returns a list of problems.
    inspect() {
      const V = __vamos; const q = V.quiz.questions[V.quiz.i]; const p = [];
      const card = document.getElementById('qcard');
      if (!card) return ['no question card'];
      if (!card.querySelector('.kind').textContent.trim()) p.push('empty question label');
      if (q.options) {
        const btns = [...card.querySelectorAll('.options .opt')];
        if (btns.length !== q.options.length) p.push('option buttons ' + btns.length + ' vs ' + q.options.length);
        if (btns.length < 3) p.push(q.type + ' has only ' + btns.length + ' options');
        const labels = btns.map((b) => b.textContent.replace(/^\\d/, '').trim().toLowerCase());
        if (new Set(labels).size !== labels.length) p.push(q.type + ' duplicate option labels: ' + labels.join(' | '));
        if (labels.some((l) => !l)) p.push(q.type + ' empty option label');
        if (!q.options.includes(q.answer || q.item)) p.push(q.type + ' correct answer missing from options');
      }
      if (q.type === 'cloze' && card.querySelectorAll('.blank').length !== 1) p.push('cloze has ' + card.querySelectorAll('.blank').length + ' blanks');
      if (q.type === 'build') {
        const bank = [...card.querySelectorAll('#bank .word')].map((b) => b.textContent);
        const need = q.item.es.split('/')[0].replace(/[¿?¡!.,]/g, '').split(/\\s+/).filter(Boolean);
        const left = bank.slice();
        for (const w of need) { const k = left.indexOf(w); if (k < 0) p.push('build bank missing word "' + w + '"'); else left.splice(k, 1); }
      }
      if (q.type === 'match') {
        if (card.querySelectorAll('.match .opt').length !== q.items.length * 2) p.push('match buttons wrong');
      }
      if ((q.type === 'type' || q.type === 'mc_en_es' || q.type === 'build') && !card.querySelector('.prompt').textContent.trim()) p.push('empty prompt');
      return p;
    },
    // Play the current quiz to the end. mode: 'right' | 'wrong' | 'accentless'
    playOut(mode) {
      const V = __vamos; const p = []; let guard = 0;
      while (V.quiz && !V.quiz.finished && guard++ < 120) {
        const q = V.quiz.questions[V.quiz.i];
        for (const x of this.inspect()) p.push('[' + (q.item ? q.item.es : q.type) + '] ' + x);
        try {
          if (mode === 'accentless' && q.type === 'type' && !V.quiz.strict) {
            const t = q.item.es.split('/')[0];
            document.getElementById('answer').value = this.strip(t);
            document.getElementById('checkBtn').click();
          } else V.answer(mode !== 'wrong');
        } catch (e) { p.push('answer failed on ' + q.type + ' [' + (q.item ? q.item.es : '') + ']: ' + e.message); return p; }
        if (!V.quiz.answered) { p.push(q.type + ' not graded after answering [' + (q.item ? q.item.es : '') + ']'); return p; }
        const fb = document.querySelector('.feedback');
        if (!fb) { p.push('no feedback shown'); return p; }
        const want = mode === 'wrong' && q.type !== 'match' ? 'bad' : 'good';
        if (!fb.classList.contains(want)) p.push(q.type + ' graded ' + fb.className + ' (expected ' + want + ') [' + (q.item ? q.item.es : '') + ']');
        V.next();
      }
      if (guard >= 120) p.push('quiz never ended');
      if (!document.querySelector('.result')) p.push('no results screen');
      return p;
    },
  }; true;`;

  if (!win.webContents.isAudioMuted()) { console.log('TEST WINDOW NOT MUTED - refusing to run'); app.exit(3); return; }
  win.webContents.once('did-finish-load', async () => {
    const t0 = Date.now();
    try {
      await new Promise((r) => setTimeout(r, 500));
      await js(HELPERS);
      const N = await js('__vamos.LEVELS.length');
      const S = await js('__vamos.STORIES.length');
      say(`levels: ${N}, stories: ${S}`);

      // 1. Fail level 1 on purpose: wrong answers get a retry, no stars, level 2 stays locked.
      let r = await js(`(() => { __vamos.startQuiz(__vamos.LEVELS[0]); const n = __vamos.quiz.questions.length; const p = __audit.playOut('wrong');
        return { p, grew: __vamos.quiz.questions.length > n, stars: (__vamos.state.levels[__vamos.LEVELS[0].id] || {}).stars, open2: __vamos.isUnlocked(1) }; })()`);
      r.p.forEach((x) => bad('L1 wrong-pass: ' + x));
      if (!r.grew) bad('wrong answers did not add retry questions');
      if (r.stars !== 0) bad('failed level got stars: ' + r.stars);
      if (r.open2) bad('level 2 unlocked after failing level 1');
      say('ok  failing a level works (retries added, no stars, next level stays locked)');

      // 2. Play every level in order with correct answers (every 7th with accent-less typing).
      for (let i = 0; i < N; i++) {
        r = await js(`(() => { const V = __vamos; const L = V.LEVELS[${i}];
          if (!V.isUnlocked(${i})) return { locked: true };
          V.openLevel(${i});
          const pre = [];
          if (L.kind === 'lesson' && document.querySelectorAll('.vocab li').length !== L.items.length) pre.push('preview lists ' + document.querySelectorAll('.vocab li').length + ' of ' + L.items.length + ' words');
          if (!document.getElementById('startBtn')) pre.push('no Start button');
          document.getElementById('startBtn').click();
          const p = pre.concat(__audit.playOut(${i % 7 === 3 ? "'accentless'" : "'right'"}));
          const st = (V.state.levels[L.id] || {}).stars;
          if (st !== 3) p.push('expected 3 stars, got ' + st + ' (' + Math.round(100 * V.quiz.correct / V.quiz.total) + '%)');
          if (${i} + 1 < V.LEVELS.length && !V.isUnlocked(${i} + 1)) p.push('next level did not unlock');
          if (${i} + 1 < V.LEVELS.length && !document.getElementById('nextLevelBtn')) p.push('no Next level button');
          return { p, title: L.title, unit: L.unit + 1, kind: L.kind };
        })()`);
        if (r.locked) { bad(`level ${i + 1} locked when it should be open`); continue; }
        r.p.forEach((x) => bad(`level ${i + 1} (U${r.unit} ${r.kind} "${r.title}"): ${x}`));
        if (i % 70 === 69) say(`ok  played levels 1-${i + 1} (${Math.round((Date.now() - t0) / 1000)}s)`);
      }
      // Flashcards for a sample of levels.
      r = await js(`(() => { const V = __vamos; const p = []; for (let i = 0; i < V.LEVELS.length; i += 37) { if (V.LEVELS[i].kind !== 'lesson') continue;
        V.renderFlashcards(i); const c = document.getElementById('flashCard'); if (!c) { p.push('no flashcard L' + (i + 1)); continue; }
        const a = c.textContent; c.click(); if (c.textContent === a) p.push('flashcard did not flip L' + (i + 1));
        const nx = [...document.querySelectorAll('.flash-nav .btn')][1]; nx.click(); if (!/Card 2 of/.test(document.querySelector('.flash-nav .note').textContent)) p.push('flashcard Next failed L' + (i + 1)); }
        return p; })()`);
      r.forEach((x) => bad('flashcards: ' + x)); say('ok  flashcards');

      // 3. Every story: renders, quiz scores 3/3.
      for (let i = 0; i < S; i++) {
        r = await js(`(() => { const V = __vamos; const st = V.STORIES[${i}]; const p = [];
          V.renderStories(); const tile = document.getElementById('story-${i}'); if (!tile || tile.disabled) p.push('story tile locked/missing');
          V.openStory(${i});
          if (document.querySelectorAll('.story li').length !== st.lines.length) p.push('lines shown ' + document.querySelectorAll('.story li').length + ' of ' + st.lines.length);
          document.querySelector('.story-tools .btn:last-child').click();
          if ([...document.querySelectorAll('.story-en')].some((e) => e.hidden)) p.push('Show all English did not show all');
          document.getElementById('storyQuizBtn').click();
          p.push(...__audit.playOut('right'));
          if (!V.state.stories[${i}] || V.state.stories[${i}].best !== st.questions.length) p.push('story score not saved as full');
          return p; })()`);
        r.forEach((x) => bad(`story ${i + 1}: ${x}`));
      }
      say(`ok  played all ${S} stories`);

      // 4. Home after everything: all open, no Test out buttons.
      r = await js(`(() => { const V = __vamos; V.renderHome(); const p = [];
        if (document.querySelectorAll('.tile').length !== V.LEVELS.length) p.push('tile count');
        if (document.querySelectorAll('.tile:disabled').length) p.push(document.querySelectorAll('.tile:disabled').length + ' tiles still locked');
        if (document.querySelectorAll('.testout-btn').length) p.push('Test out buttons shown when all units open');
        if (document.querySelectorAll('.tile .node').length && document.querySelectorAll('.result-stars').length) p.push('stray results');
        return p; })()`);
      r.forEach((x) => bad('home: ' + x)); say('ok  home with everything finished');

      // 5. Other screens.
      r = await js(`(() => { const V = __vamos; const p = [];
        // Practice
        document.getElementById('practiceBtn').click();
        if (!V.quiz || V.quiz.mode) p.push('practice did not start'); else p.push(...__audit.playOut('right').map((x) => 'practice: ' + x));
        // Review: make some words due today.
        const keys = Object.keys(V.state.srs).slice(0, 20); keys.forEach((k) => { V.state.srs[k].due = '2000-01-01'; });
        document.getElementById('reviewBtn').click();
        if (!V.quiz || V.quiz.mode !== 'review') p.push('review did not start'); else p.push(...__audit.playOut('right').map((x) => 'review: ' + x));
        // Review with nothing due
        Object.values(V.state.srs).forEach((r) => { r.due = '2999-01-01'; });
        document.getElementById('reviewBtn').click();
        if (!/caught up/i.test(document.querySelector('main').textContent)) p.push('review empty state missing');
        // Verb Gym: each verb set, all tenses.
        for (const set of ['all', 'regular', 'irregular']) {
          V.renderGym();
          document.querySelectorAll('.gym-set input[type=checkbox]').forEach((c) => { if (!c.checked) c.click(); });
          document.querySelector('.gym-set input[value=' + set + ']').click();
          for (let k = 0; k < 4; k++) { document.getElementById('gymStart').click(); p.push(...__audit.playOut(k % 2 ? 'wrong' : 'right').map((x) => 'gym ' + set + ': ' + x)); V.renderGym(); }
        }
        // Gym with no tenses: Start disabled.
        V.renderGym(); document.querySelectorAll('.gym-set input[type=checkbox]').forEach((c) => { if (c.checked) c.click(); });
        if (!document.getElementById('gymStart').disabled) p.push('gym Start enabled with no tenses');
        document.querySelector('.gym-set input[type=checkbox]').click();
        // Stats page
        document.getElementById('statsBtn').click();
        if (document.querySelectorAll('.badges li').length !== V.BADGES.length) p.push('stats badge count');
        if (!document.querySelector('.cal')) p.push('no activity calendar');
        return p; })()`);
      r.forEach((x) => bad(x)); say('ok  practice, review, verb gym, stats');
      // Words page: search (debounced) + filters.
      r = await js(`(async () => { const p = []; const wait = (ms) => new Promise((res) => setTimeout(res, ms));
        document.getElementById('wordsBtn').click();
        document.querySelector('input[name=dictFilter][value=all]').click();
        const search = document.getElementById('dictSearch');
        const find = async (q) => { search.value = q; search.dispatchEvent(new Event('input', { bubbles: true })); await wait(300); return document.querySelectorAll('.dict-list li:not(.dict-empty)').length; };
        if (!(await find('casa'))) p.push('words search "casa" found nothing');
        if (!(await find('cafe'))) p.push('accent-insensitive search "cafe" found nothing');
        if (!(await find('the hummingbird'))) p.push('English search found nothing');
        if (await find('zzzqqq')) p.push('nonsense search found results');
        await find('');
        return p; })()`);
      r.forEach((x) => bad('words: ' + x)); say('ok  words page');

      // 6. Settings dialog, themes, unlock-all, reset one unit, test out.
      r = await js(`(() => { const V = __vamos; const p = [];
        document.getElementById('settingsBtn').click();
        const d = document.getElementById('settings'); if (!d.open) p.push('settings did not open');
        for (const t of ['light', 'dark', 'system']) { V.state.settings.theme = t; V.applyTheme(); }
        const sel = document.getElementById('resetUnitSel'); if (!sel || sel.options.length !== V.UNITS.length) p.push('reset-unit list has ' + (sel ? sel.options.length : 0) + ' units');
        d.close();
        // Test out from scratch: wipe level progress, test out of the last unit.
        V.state.levels = {}; V.state.testedOut = {}; V.renderHome();
        const last = V.UNITS.length - 1;
        if (!document.getElementById('testout' + last)) p.push('no Test out button on last unit');
        V.openTestOut(last); document.getElementById('testOutStart').click();
        p.push(...__audit.playOut('right').map((x) => 'test out: ' + x));
        if (!document.getElementById('testOutMsg')) p.push('no tested-out message');
        if (!V.LEVELS.every((_, i) => V.isUnlocked(i))) p.push('test out of last unit did not open everything');
        // Failing a test out opens nothing.
        V.state.levels = {}; V.state.testedOut = {};
        V.openTestOut(10); document.getElementById('testOutStart').click(); __audit.playOut('wrong');
        if (V.isUnlocked(5)) p.push('failed test out still unlocked levels');
        return p; })()`);
      r.forEach((x) => bad(x)); say('ok  settings, themes, test out');

      // 7. Light theme screenshots of a few screens for a visual check.
      await js(`__vamos.state.settings.theme = 'light'; __vamos.applyTheme(); __vamos.renderHome();`);
      win.webContents.invalidate(); await new Promise((r2) => setTimeout(r2, 400));
      fs.writeFileSync(path.join(out, 'audit-light-home.png'), (await win.webContents.capturePage()).toPNG());

      if (errors.length) errors.forEach((e) => bad('console error: ' + e));
      say(`\nAUDIT ${problems.length ? 'FOUND ' + problems.length + ' PROBLEMS' : 'CLEAN'} in ${Math.round((Date.now() - t0) / 1000)}s`);
      fs.writeFileSync(path.join(out, 'audit.log'), log.join('\n'));
      app.exit(problems.length ? 1 : 0);
    } catch (e) {
      say('AUDIT CRASHED: ' + e.message + ' | console errors: ' + errors.join(' | '));
      fs.writeFileSync(path.join(out, 'audit.log'), log.join('\n'));
      app.exit(2);
    }
  });
};
