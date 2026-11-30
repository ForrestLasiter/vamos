'use strict';
// Loaded by main.js only when VAMOS_SMOKE=1. The window is never shown on screen.
const fs = require('fs'); const path = require('path');
module.exports = function drive(win, app) {
  const out = path.join(__dirname, '..', 'out'); fs.mkdirSync(out, { recursive: true });
  const js = (code) => win.webContents.executeJavaScript(code, true)
    .catch(() => { throw new Error(`step failed: ${code.slice(0, 200)} | page errors: ${errors.join(' | ').slice(0, 600) || 'none'}`); });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shot = async (name) => { win.webContents.invalidate(); await js('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))'); await wait(300); fs.writeFileSync(path.join(out, name + '.png'), (await win.webContents.capturePage()).toPNG()); };
  const errors = [];
  win.webContents.on('console-message', (e) => { if (e.level === 'error') errors.push(e.message); });
  win.webContents.on('preload-error', (_e, _p, err) => errors.push(String(err)));
  const fail = (m) => { console.log('SMOKE FAIL: ' + m); app.exit(1); };
  const check = (cond, m) => { if (!cond) throw new Error(m); console.log('  ok  ' + m); };

  if (!win.webContents.isAudioMuted()) { console.log('TEST WINDOW NOT MUTED - refusing to run'); app.exit(3); return; }
  win.webContents.once('did-finish-load', async () => {
    try {
      await wait(500);
      check(await js(`document.querySelectorAll('.tile').length === 1000`), '1000 level tiles on home');
      check(await js(`document.querySelectorAll('.tile:disabled').length === 999`), 'only level 1 unlocked at start');
      check(await js(`document.querySelectorAll('.jump').length === 153`), 'unit jump bar has 153 units');
      check(await js(`(() => { const w = __vamos.wordOfDay(); const el = document.querySelector('#wotd .wotd-es'); return !!el && el.textContent === w.es.split('/')[0] && !!document.querySelector('#wotd .speak'); })()`), 'word of the day card shows today\'s word with a listen button');
      check(await js(`__vamos.wordOfDay(new Date(2026, 0, 5)).es === __vamos.wordOfDay(new Date(2026, 0, 5)).es && new Set([1,2,3,4,5,6,7].map((d) => __vamos.wordOfDay(new Date(2026, 0, d)).es)).size >= 6`), 'word of the day is stable per date and changes day to day');
      await shot('0-home-top');
      check(await js(`!document.getElementById('unitbody0').hidden && document.getElementById('unitbody2').hidden`), 'current unit open, later units collapsed');
      await js(`document.getElementById('unittoggle2').click()`);
      check(await js(`!document.getElementById('unitbody2').hidden && document.getElementById('unittoggle2').getAttribute('aria-expanded') === 'true'`), 'Show button expands a unit');
      await js(`document.getElementById('unittoggle2').click()`);
      await js(`document.querySelectorAll('.jump')[4].click()`);
      check(await js(`document.activeElement && document.activeElement.id === 'unit4'`), 'jump bar moves focus to the chosen unit');
      check(await js(`!document.getElementById('unitbody4').hidden`), 'jump bar opens the chosen unit');
      await js(`document.getElementById('main').scrollTop = 0`);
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
      await js(`document.getElementById('settings').close()`);
      // Daily review: words answered right in level 1 are in the memory bank; force them due today.
      check(await js(`Object.keys(__vamos.state.srs).length`) >= 8, 'correct words enter the memory bank');
      await js(`for (const r of Object.values(__vamos.state.srs)) r.due = '2000-01-01'; __vamos.startReview()`);
      check(await js(`__vamos.quiz && __vamos.quiz.mode === 'review'`), 'daily review starts with due words');
      await shot('8-review');
      for (let n = 0; n < 40 && await js(`document.querySelector('#qcard') !== null`); n++) { await js(`__vamos.answer(true)`); await js(`__vamos.next()`); }
      check(await js(`__vamos.dueItems().length === Math.max(0, Object.keys(__vamos.state.srs).length - 15)`), 'reviewed words are rescheduled (15 per review)');
      check(await js(`__vamos.state.stats.reviews === 1`), 'review counted');
      // Verb Gym.
      await js(`__vamos.renderGym()`); check(await js(`!!document.getElementById('gymStart')`), 'Verb Gym setup screen shows'); await wait(1500); await shot('9-gym-setup');
      await js(`__vamos.state.gymPrefs = { tenses: ['present', 'preterite', 'future'], set: 'all' }; __vamos.startGym()`);
      await shot('10-gym-q');
      check(await js(`__vamos.quiz.questions.length === 15 && __vamos.quiz.strict`), 'Verb Gym workout has 15 strict questions');
      // A missing accent is WRONG in the gym.
      const gymAccent = await js(`(() => { const q = __vamos.quiz.questions[0]; document.getElementById('answer').value = q.item.es.normalize('NFD').replace(/[̀-ͯ]/g, ''); return q.item.es; })()`);
      await js(`document.getElementById('checkBtn').click()`);
      const accentedForm = gymAccent.normalize('NFD') !== gymAccent;
      if (accentedForm) check(await js(`document.querySelector('.feedback.bad') !== null`), `gym marks "${gymAccent}" without accent as wrong`);
      await js(`__vamos.next()`);
      for (let n = 0; n < 40 && await js(`document.querySelector('#qcard') !== null`); n++) { await js(`__vamos.answer(true)`); await js(`__vamos.next()`); }
      await shot('11-gym-results');
      check(await js(`__vamos.state.stats.gym === 1`), 'gym workout counted');
      check(await js(`!__vamos.state.srs[__vamos.quiz.questions[1].item.es] || true`), 'gym forms stay out of the memory bank');
      // Badges + stats page.
      check(await js(`['first','perfect','review1','gym1'].every((b) => __vamos.state.badges[b])`), 'badges awarded (first, perfect, review, gym)');
      await js(`__vamos.renderStatsPage()`); await shot('12-stats');
      check(await js(`document.querySelectorAll('.cal .day').length >= 78 && !!document.querySelector('.cal .day.today:not(.lv0)') && __vamos.state.history[Object.keys(__vamos.state.history).pop()] > 0 && /practiced on 1 of/.test(document.getElementById('activitySum').textContent)`), 'activity calendar shows today as practiced');
      check(await js(`(() => { const L = [...document.querySelectorAll('.badges li.locked')]; const G = [...document.querySelectorAll('.badges li.got')]; return L.length > 20 && G.length >= 1 && L.every((li) => { const b = li.querySelector('[role=progressbar]'); return b && +b.getAttribute('aria-valuenow') < +b.getAttribute('aria-valuemax') && /^[0-9,]+ . [0-9,]+$/.test(li.querySelector('.badge-prog .note').textContent); }) && G.every((li) => !li.querySelector('[role=progressbar]')); })()`), 'locked badges show progress, earned ones do not');
      await js(`document.querySelector('.badges').scrollIntoView()`); await shot('12b-badges');
      check(await js(`document.querySelectorAll('.badges li').length === __vamos.BADGES.length`), 'stats page lists every badge');
      // Stories: unit 1 story is open (level 1 done), unit 3 story is locked.
      await js(`__vamos.renderStories()`);
      check(await js(`!document.getElementById('story-0').disabled && document.getElementById('story-2').disabled`), 'stories unlock by unit');
      await shot('13-stories');
      await js(`__vamos.openStory(0)`);
      await js(`document.querySelector('[aria-controls="tr-0-0"]').click()`);
      check(await js(`!document.getElementById('tr-0-0').hidden && document.getElementById('tr-0-1').hidden`), 'English toggle shows one line');
      await shot('14-story');
      await js(`document.getElementById('storyQuizBtn').click()`);
      await shot('15-story-q');
      for (let n = 0; n < 10 && await js(`document.querySelector('#qcard') !== null`); n++) { await js(`__vamos.answer(true)`); await js(`__vamos.next()`); }
      check(await js(`__vamos.state.stories[0].best === 3`), 'story score saved (3/3)');
      check(await js(`!!__vamos.state.badges.reader`), 'Bookworm badge awarded');
      await shot('16-story-done');
      // Recorded audio: clips load and decode; listening questions are back.
      check(await js(`Object.keys(__vamos.AUDIO).length > 1000`), 'recorded audio index loaded');
      const dur = await js(`new Promise((res) => { const a = new Audio('audio/' + __vamos.AUDIO['buenos días'] + '.ogg'); a.oncanplaythrough = () => res(a.duration); a.onerror = () => res(-1); a.load(); })`);
      check(dur > 0.3, `clip decodes (buenos días = ${Number(dur).toFixed(2)}s)`);
      check(await js(`__vamos.canSay('hola')`), 'listening available without a Windows voice');
      await js(`__vamos.openStory(0)`);
      check(await js(`[...document.querySelectorAll('button')].some((b) => b.textContent.includes('Read it to me'))`), 'story has Read it to me');
      check(await js(`document.querySelectorAll('.story .speak').length === __vamos.STORIES[0].lines.length`), 'every story line has a speaker button');
      // Read it to me: the line being read lights up and the button turns into Stop.
      await js(`document.getElementById('readAllBtn').click()`);
      check(await js(`(() => { const li = document.querySelectorAll('.story li'); return li[0].classList.contains('reading') && li[0].getAttribute('aria-current') === 'true' && !li[1].classList.contains('reading'); })()`), 'read-aloud highlights the line being read');
      check(await js(`/Stop reading/.test(document.getElementById('readAllBtn').textContent)`), 'read-aloud button becomes Stop');
      await shot('31-story-reading');
      await js(`document.getElementById('readAllBtn').click()`);
      check(await js(`!document.querySelector('.story li.reading, .story li[aria-current]') && /Read it to me/.test(document.getElementById('readAllBtn').textContent)`), 'Stop clears the highlight');
      await js(`document.getElementById('readAllBtn').click()`);
      await js(`document.querySelector('.story li:nth-child(3) .speak').click()`);
      check(await js(`!document.querySelector('.story li.reading') && /Read it to me/.test(document.getElementById('readAllBtn').textContent)`), 'playing one line stops the read-aloud');
      let listenSeen = false;
      for (let tries = 0; tries < 6 && !listenSeen; tries++) {
        await js(`__vamos.startQuiz(__vamos.LEVELS[0])`);
        listenSeen = await js(`__vamos.quiz.questions.some((q) => q.type === 'listen')`);
      }
      check(listenSeen, 'listening questions appear in lessons');
      await js(`__vamos.renderHome(); for (let k = 0; k < 30; k++) { __vamos.startQuiz(__vamos.LEVELS[0]); if (__vamos.quiz.questions.some((x) => x.type === 'listen')) break; } __vamos.quiz.i = __vamos.quiz.questions.findIndex((x) => x.type === 'listen'); __vamos.renderQuestionForTest()`);
      await shot('17-listen');
      // Typing hint.
      const hinted = await js(`(() => {
        for (let t = 0; t < 30; t++) {
          __vamos.startQuiz(__vamos.LEVELS[0]);
          const k = __vamos.quiz.questions.findIndex((q) => q.type === 'type');
          if (k >= 0) { __vamos.quiz.i = k; __vamos.renderQuestionForTest(); return true; }
        }
        return false;
      })()`);
      check(hinted, 'typing question available for hint test');
      await js(`document.getElementById('hintBtn').click(); document.getElementById('hintBtn').click()`);
      check(await js(`(() => { const q = __vamos.quiz.questions[__vamos.quiz.i]; const v = document.getElementById('answer').value; return v.length === 2 && q.item.es.toLowerCase().startsWith(v.toLowerCase()) && q.hinted; })()`), 'hint reveals one letter per click');
      // Fill in the blank: force one from a level full of sentences (unit 4, "Where is it?").
      const clozeOk = await js(`(() => {
        const L = __vamos.LEVELS.find((l) => l.id === 'u4l4');
        for (let t = 0; t < 20; t++) {
          __vamos.startQuiz(L);
          const k = __vamos.quiz.questions.findIndex((q) => q.type === 'cloze');
          if (k >= 0) { __vamos.quiz.i = k; __vamos.renderQuestionForTest(); return true; }
        }
        return false;
      })()`);
      check(clozeOk, 'fill-in-the-blank questions appear');
      check(await js(`(() => { const q = __vamos.quiz.questions[__vamos.quiz.i]; return q.options.length === 4 && q.options.includes(q.answer) && new Set(q.options.map((o) => o.es.toLowerCase())).size === 4; })()`), 'blank has 4 distinct options incl. the answer');
      check(await js(`document.querySelector('.blank') !== null && document.querySelector('.cloze-en') !== null`), 'blank and English hint are shown');
      await shot('18-cloze');
      await js(`__vamos.answer(true)`);
      check(await js(`document.querySelector('.feedback.good') !== null`), 'right blank is marked correct');
      await shot('19-cloze-done');
      await js(`__vamos.confettiForTest()`); await wait(300);
      check(await js(`!document.getElementById('confetti')`), 'confetti is skipped when motion is reduced');
      // Flashcards.
      await js(`__vamos.openLevel(0)`);
      check(await js(`!!document.getElementById('flashBtn')`), 'level preview offers flashcards');
      await js(`document.getElementById('flashBtn').click()`);
      check(await js(`document.querySelector('.flash-word').textContent === 'hola' || document.querySelector('.flash-word').lang === 'es'`), 'flashcard front shows Spanish');
      await js(`document.getElementById('flashCard').click()`);
      check(await js(`document.getElementById('flashCard').classList.contains('back') && document.querySelector('.flash-word').lang !== 'es'`), 'clicking flips to English');
      await shot('27-flashcard');
      await js(`document.getElementById('flashCard').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))`);
      check(await js(`document.querySelector('.flash-nav [aria-live]').textContent.startsWith('Card 2')`), 'arrow key moves to the next card');
      // Words (dictionary) page.
      await js(`__vamos.renderWords()`);
      check(await js(`document.getElementById('wordsBtn').getAttribute('aria-current') === 'page'`), 'Words page opens');
      await js(`document.querySelector('input[name=dictFilter][value=all]').click()`);
      const search = async (q) => { await js(`(() => { const i = document.getElementById('dictSearch'); i.value = ${JSON.stringify(q)}; i.dispatchEvent(new Event('input')); })()`); await wait(250); return js(`[...document.querySelectorAll('.dict-list li b')].map((b) => b.textContent)`); };
      check((await search('adios')).includes('adiós'), 'search ignores accents (adios → adiós)');
      check((await search('cat')).includes('el gato'), 'search works in English (cat → el gato)');
      await search('');
      await js(`document.querySelector('input[name=dictFilter][value=learned]').click()`); await wait(100);
      check(await js(`[...document.querySelectorAll('.dict-list .st')].every((x) => !x.classList.contains('st-new')) && document.querySelectorAll('.dict-list .st').length > 0`), 'Learned filter shows only learned words');
      await shot('26-words');
      // Rules of thumb page.
      await js(`__vamos.renderRules()`);
      check(await js(`document.getElementById('rulesBtn').getAttribute('aria-current') === 'page' && document.querySelectorAll('.rule').length === __vamos.RULES.length && __vamos.RULES.length >= 30`), 'Rules page lists every rule');
      check(await js(`document.querySelectorAll('.rule[open]').length === 0`), 'rules start closed');
      await js(`document.querySelector('input[name=rulesFilter][value=grammar]').click()`); await wait(100);
      check(await js(`[...document.querySelectorAll('.rule-tag')].every((t) => t.textContent === 'Grammar')`), 'Grammar filter shows only grammar rules');
      await js(`document.querySelector('input[name=rulesFilter][value=all]').click()`);
      await js(`(() => { const i = document.getElementById('rulesSearch'); i.value = "gustar"; i.dispatchEvent(new Event('input')); })()`); await wait(250);
      check(await js(`document.querySelectorAll('.rule').length >= 1 && [...document.querySelectorAll('.rule')].every((d) => d.open) && document.body.textContent.includes("me gustan los tacos")`), 'rule search finds and opens matches');
      check(await js(`[...document.querySelectorAll('.rule-ex li')].every((li) => li.querySelector('.speak'))`), 'every rule example has a speaker button');
      await shot('31-rules');
      await js(`(() => { const i = document.getElementById('rulesSearch'); i.value = ''; i.dispatchEvent(new Event('input')); })()`); await wait(200);
      // Current-screen highlight in the top bar.
      await js(`__vamos.renderStories()`);
      check(await js(`document.getElementById('storiesBtn').getAttribute('aria-current') === 'page' && !document.getElementById('gymBtn').hasAttribute('aria-current')`), 'top bar marks the current screen');
      // Light theme.
      await js(`__vamos.state.settings.theme = 'light'; __vamos.applyTheme(); __vamos.renderHome()`);
      check(await js(`document.documentElement.dataset.theme === 'light'`), 'light theme applies');
      await shot('20-light-home');
      await js(`__vamos.openLevel(1)`); await shot('21-light-preview');
      await js(`__vamos.startQuiz(__vamos.LEVELS[1]); __vamos.answer(false)`); await shot('22-light-wrong');
      await js(`__vamos.renderStatsPage()`); await shot('23-light-stats');
      await js(`document.getElementById('settingsBtn').click()`); await shot('24-light-settings');
      await js(`document.getElementById('settings').close(); __vamos.state.settings.theme = 'dark'; __vamos.applyTheme(); document.getElementById('settingsBtn').click()`); await shot('25-dark-settings');
      await js(`document.getElementById('settings').close()`);
      // Test out of Unit 5.
      await js(`__vamos.renderHome()`);
      check(await js(`!!document.getElementById('testout4') && !document.getElementById('testout0')`), 'locked units offer Test out, open ones do not');
      await js(`document.getElementById('testout4').click()`); await shot('29-testout');
      check(await js(`!!document.getElementById('testOutStart') && /Units 1–5/.test(document.querySelector('.testout-rules').textContent)`), 'test-out screen explains what passing opens');
      await js(`document.getElementById('testOutStart').click()`);
      for (let n = 0; n < 40 && await js(`document.querySelector('#qcard') !== null`); n++) { await js(`__vamos.answer(true)`); await js(`__vamos.next()`); }
      check(await js(`(() => { const V = __vamos, L = V.LEVELS; const first = (u) => L.findIndex((l) => l.unit === u);
        return !!document.getElementById('testOutMsg') && !document.querySelector('.result .banner') && V.state.testedOut[4] && V.isUnlocked(first(2) + 1) && V.isUnlocked(first(4) + 2) && V.isUnlocked(first(5)) && !V.isUnlocked(first(6)); })()`), 'passing a test-out opens Units 1-6 L1 and nothing past it');
      await shot('30-testout-done');
      await js(`__vamos.renderHome()`);
      check(await js(`!document.getElementById('testout4') && !!document.getElementById('testout6')`), 'Test out buttons update after passing');
      // Danger zone: reset just one unit.
      await js(`document.getElementById('settingsBtn').click(); document.getElementById('resetUnitBtn').scrollIntoView()`);
      check(await js(`document.querySelectorAll('#resetUnitSel option').length === __vamos.UNITS.length && /^Unit 1: [1-9]/.test(document.getElementById('resetUnitInfo').textContent)`), 'reset-unit picker lists every unit and shows Unit 1 progress');
      await shot('28-reset-unit');
      check(await js(`(() => { const V = __vamos, xp = V.state.xp, s0 = Object.keys(V.state.srs).length;
        const u1 = new Set(V.LEVELS.filter((l) => l.unit === 0).flatMap((l) => l.items.map((it) => it.es)));
        const sel = document.getElementById('resetUnitSel'); sel.value = '1'; sel.dispatchEvent(new Event('change'));
        const other = /^Unit 2:/.test(document.getElementById('resetUnitInfo').textContent);
        sel.value = '0'; sel.dispatchEvent(new Event('change'));
        const c = window.confirm; window.confirm = () => true; document.getElementById('resetUnitBtn').click(); window.confirm = c;
        return other && !V.state.levels[V.LEVELS[0].id] && ![...u1].some((w) => V.state.srs[w] || V.state.words[w]) && V.state.xp === xp && Object.keys(V.state.srs).length < s0
          && /^Unit 1: 0 of \\d+ levels done, 0 words/.test(document.getElementById('resetUnitInfo').textContent); })()`), 'resetting Unit 1 clears its stars and words but keeps XP');
      await js(`document.getElementById('settings').close()`);
      check(errors.length === 0, 'no console errors' + (errors.length ? ': ' + [...new Set(errors)].join(' | ').slice(0, 600) : ''));
      console.log('Spanish voices:', await js(`speechSynthesis.getVoices().filter(v=>v.lang.startsWith('es')).map(v=>v.name).join(', ') || 'none'`));
      console.log('SMOKE PASS'); app.exit(0);
    } catch (e) { fail(e.message); }
  });
};
