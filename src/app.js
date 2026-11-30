'use strict';
(() => {
  // ---------- Course ----------
  const UNITS = window.VAMOS_UNITS;
  const LEVELS = [];
  UNITS.forEach((u, ui) => {
    u.levels.forEach((l, li) => LEVELS.push({
      id: `u${ui + 1}l${li + 1}`, unit: ui, kind: 'lesson', title: l.title, tip: l.tip,
      items: l.items.map(([es, en]) => ({ es, en })),
    }));
    LEVELS.push({
      id: `u${ui + 1}test`, unit: ui, kind: 'test', title: `Unit ${ui + 1} test`,
      tip: 'A mix of everything in this unit. Score 80% or better to pass and unlock the next unit.',
      items: u.levels.flatMap((l) => l.items.map(([es, en]) => ({ es, en }))),
    });
  });
  const LESSON_COUNT = LEVELS.length;
  // Each unit gets its own icon and color (used for decoration only; text stays high-contrast).
  const UNIT_META = [['👋', '#fbbf24'], ['👪', '#fb7185'], ['🍎', '#34d399'], ['🏠', '#38bdf8'], ['⏰', '#a78bfa'],
    ['🏙️', '#fb923c'], ['⚡', '#f472b6'], ['☀️', '#2dd4bf'], ['✈️', '#818cf8'], ['📜', '#a3e635'],
    ['🔮', '#c084fc'], ['💬', '#fbbf24'], ['📣', '#fb7185'], ['⚖️', '#38bdf8'], ['👉', '#34d399'],
    ['⏳', '#fb923c'], ['🩺', '#f472b6'], ['💼', '#2dd4bf'], ['🎉', '#a78bfa'], ['📖', '#818cf8'],
    ['📏', '#a3e635'], ['💞', '#fb7185'], ['🧹', '#38bdf8'], ['🍳', '#fb923c'], ['🌎', '#34d399'],
    ['🚗', '#f472b6'], ['📱', '#818cf8'], ['💡', '#fbbf24'], ['🤔', '#c084fc'], ['🗣️', '#2dd4bf'],
    ['🎒', '#38bdf8'], ['🔢', '#a3e635'], ['🗺️', '#34d399'], ['👃', '#fb923c'], ['🏛️', '#a78bfa'],
    ['🏅', '#fbbf24'], ['👗', '#f472b6'], ['⛪', '#818cf8'], ['📢', '#fb7185'], ['🧩', '#2dd4bf'],
    ['🐶', '#fb923c'], ['📋', '#38bdf8'], ['🥞', '#fbbf24'], ['📅', '#34d399'], ['🎸', '#f472b6'],
    ['🦷', '#2dd4bf'], ['📦', '#a78bfa'], ['👔', '#818cf8'], ['🚆', '#fb7185'], ['🎬', '#c084fc'],
    ['🍼', '#f472b6'], ['💀', '#fb923c'], ['🚀', '#818cf8'], ['🌟', '#fbbf24'], ['🦉', '#a3e635'],
    ['🧼', '#38bdf8'], ['🛎️', '#2dd4bf'], ['🏥', '#fb7185'], ['🔗', '#c084fc'], ['⚠️', '#fbbf24'],
    ['🎺', '#fb923c'], ['🚓', '#38bdf8'], ['🌻', '#a3e635'], ['🗨️', '#c084fc'], ['❤️', '#fb7185'],
    ['🐣', '#fbbf24'], ['🧮', '#2dd4bf'], ['💰', '#34d399'], ['🎭', '#f472b6'], ['🖼️', '#818cf8'],
    ['🐄', '#a3e635'], ['🔨', '#fb923c'], ['💻', '#38bdf8'], ['🚨', '#f87171'], ['🏕️', '#34d399'],
    ['🔧', '#94a3b8'], ['⚔️', '#fbbf24'], ['🗳️', '#818cf8'], ['🤲', '#f472b6'], ['📮', '#2dd4bf'],
    ['🎨', '#f472b6'], ['💇', '#c084fc'], ['📕', '#fb923c'], ['📺', '#38bdf8'], ['🐋', '#2dd4bf'],
    ['🐞', '#f87171'], ['😴', '#818cf8'], ['🌠', '#fbbf24'], ['🧷', '#94a3b8'], ['🕊️', '#a3e635'],
    ['🤸', '#fb923c'], ['🏘️', '#34d399'], ['💍', '#f472b6'], ['🙇', '#818cf8'], ['🎩', '#c084fc'],
    ['🏔️', '#38bdf8'], ['🔷', '#2dd4bf'], ['🔁', '#fbbf24'], ['🛋️', '#f87171'], ['🙌', '#a3e635'],
    ['🦜', '#34d399'], ['👻', '#c084fc'], ['🔀', '#38bdf8'], ['🏦', '#94a3b8'], ['☕', '#fb923c'],
    ['🌵', '#a3e635'], ['🧸', '#f472b6'], ['🤝', '#2dd4bf'], ['👆', '#fbbf24'], ['🙏', '#818cf8'],
    ['🌦️', '#7dd3fc'], ['⛺', '#86efac'], ['🤷', '#fca5a5'], ['🎲', '#a78bfa'], ['✉️', '#fde047'],
    ['🧾', '#cbd5e1'], ['🫔', '#facc15'], ['👴', '#d6d3d1'], ['⌛', '#fdba74'], ['🐑', '#e9d5ff'],
    ['📝', '#fbbf24'], ['🔑', '#fb7185'], ['☂️', '#34d399'], ['🍔', '#38bdf8'], ['🚌', '#a78bfa'],
    ['💭', '#fb923c'], ['👓', '#f472b6'], ['🏪', '#2dd4bf'], ['🦺', '#818cf8'], ['🧽', '#a3e635'],
    ['🦁', '#c084fc'], ['⚽', '#fbbf24'], ['👍', '#fb7185'], ['🕯️', '#34d399'], ['🎼', '#38bdf8'],
    ['↔️', '#a78bfa'], ['💊', '#fb923c'], ['🚦', '#f472b6'], ['👷', '#2dd4bf'], ['🍽️', '#818cf8'],
    ['🌳', '#a3e635'], ['☎️', '#c084fc'], ['📆', '#fbbf24'], ['💳', '#fb7185'], ['✝️', '#34d399'],
    ['💐', '#38bdf8'], ['🐭', '#a78bfa'], ['🌐', '#fb923c'], ['🏨', '#f472b6'], ['🌍', '#2dd4bf'],
    ['🖍️', '#818cf8'], ['🤗', '#a3e635'], ['🔤', '#c084fc']];
  const unitMeta = (ui) => { const m = UNIT_META[ui % UNIT_META.length]; return { icon: m[0], color: m[1] }; };
  const SMOKE = new URLSearchParams(location.search).get('smoke') === '1';
  if (SMOKE) document.documentElement.classList.add('still'); // hidden test window can't run CSS animations
  const reducedMotion = () => SMOKE || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lightQuery = matchMedia('(prefers-color-scheme: light)');
  function applyTheme() {
    const t = state.settings.theme === 'system' ? (lightQuery.matches ? 'light' : 'dark') : state.settings.theme;
    document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark';
  }
  lightQuery.addEventListener('change', () => { if (state.settings.theme === 'system') applyTheme(); });
  // Which top-bar section is showing (aria-current), and how to redraw it after Settings closes.
  let redraw = null;
  function setScreen(navId, fn) {
    if (seqDone) stopSpeech();
    redraw = fn;
    document.querySelectorAll('.actions .btn').forEach((b) => { if (b.id === navId) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  }
  const ITEM_BY_ES = new Map(LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => [it.es, it])));
  // Spaced repetition: after each correct review a word waits longer before it comes back.
  const SRS_DAYS = [0, 1, 3, 7, 14, 30, 60, 120];

  // ---------- Saved progress ----------
  const DEFAULT = {
    version: 2, xp: 0, levels: {}, words: {}, srs: {}, badges: {},
    stats: { questions: 0, correct: 0, bestStreak: 0, reviews: 0, gym: 0, perfectTyped: 0 },
    streak: { count: 0, last: null }, daily: { date: null, xp: 0 }, history: {}, testedOut: {},
    settings: { sound: true, rate: 0.9, voice: '', unlockAll: false, goal: 50, theme: 'dark' },
  };
  let state = structuredClone(DEFAULT);
  let saveTimer = null;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => window.vamos.save(state), 150); };

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  const stars = (id) => (state.levels[id] && state.levels[id].stars) || 0;
  // Highest unit you tested out of (-1 = none). Everything up to and including it is open.
  const testedOutTo = () => Math.max(-1, ...Object.keys(state.testedOut || {}).map(Number));
  const isUnlocked = (i) => state.settings.unlockAll || i === 0 || stars(LEVELS[i - 1].id) >= 1 || LEVELS[i].unit <= testedOutTo();
  const todayXp = () => (state.daily.date === dayKey() ? state.daily.xp : 0);
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
  const dueItems = () => Object.entries(state.srs).filter(([, r]) => r.due <= dayKey()).map(([k]) => ITEM_BY_ES.get(k)).filter(Boolean);
  function srsGrade(item, ok) {
    if (!ITEM_BY_ES.has(item.es)) return;
    const r = state.srs[item.es];
    if (!r) { if (ok) state.srs[item.es] = { box: 1, due: addDays(1) }; return; }
    r.box = ok ? Math.min(r.box + 1, SRS_DAYS.length - 1) : 1;
    r.due = addDays(SRS_DAYS[r.box]);
  }
  const streakNow = () => (state.streak.last === dayKey() || state.streak.last === yesterdayKey() ? state.streak.count : 0);

  // ---------- Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const main = $('#main');
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = (es) => es.split('/')[0];
  const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const norm = (s) => s.toLowerCase().replace(/[¿?¡!.,;:"“”'«»()…]/g, ' ').replace(/\s+/g, ' ').trim();
  function checkSpanish(input, target) {
    const alts = target.split('/').map(norm);
    const n = norm(input);
    if (!n) return 'wrong';
    if (alts.includes(n)) return 'exact';
    if (alts.some((a) => stripAccents(a) === stripAccents(n))) return quiz && quiz.strict ? 'wrong' : 'accent';
    return 'wrong';
  }
  const announce = (msg) => { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); };
  const es = (text) => h('span', { lang: 'es' }, text);

  // ---------- Speech ----------
  // Default: the built-in recorded voice (src/audio, made by scripts/make-audio.js).
  // A Windows Spanish voice can be picked in Settings, and is the fallback for text with no recording.
  const AUDIO = window.VAMOS_AUDIO || {};
  let voices = [];
  // One shared audio element for every clip. Making a new Audio() per clip eventually hits Chromium's
  // player limit in a long session and sound stops.
  const clip = new Audio(); clip.preservesPitch = true;
  let player = null;
  let seqToken = 0;
  let seqDone = null; // cleanup for a running read-aloud sequence (runs when it ends or is stopped)
  const endSeq = () => { const f = seqDone; seqDone = null; if (f) f(); };
  function loadVoices() {
    voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('es'));
    fillVoiceSelect();
  }
  const systemVoice = () => voices.find((x) => x.name === state.settings.voice) || null;
  const canSay = (text) => !!AUDIO[show(text)] || voices.length > 0;
  const hasVoice = () => Object.keys(AUDIO).length > 0 || voices.length > 0;
  function stopSpeech() {
    seqToken++;
    endSeq();
    if (player) { player.onended = null; player.onerror = null; player.pause(); player = null; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  function playClip(t, onend, rate) {
    player = clip;
    clip.onended = onend || null; clip.onerror = onend || null; // a missing clip must not stall a read-aloud
    clip.src = `audio/${AUDIO[t]}.ogg`;
    clip.defaultPlaybackRate = rate; clip.playbackRate = rate;
    clip.play().catch(() => {});
  }
  function playOne(text, onend) {
    const t = show(text);
    const sys = systemVoice();
    if (AUDIO[t] && !sys) {
      playClip(t, onend, state.settings.rate);
      return;
    }
    const v = sys || voices[0];
    if (!v) { if (AUDIO[t]) playClip(t, onend, 1); return; }
    const u = new SpeechSynthesisUtterance(t);
    u.voice = v; u.lang = v.lang; u.rate = state.settings.rate;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u);
  }
  function speak(text) { stopSpeech(); playOne(text); }
  // Play texts one after another. onStep(i) runs as line i starts; onDone runs when it finishes or is stopped.
  function speakSeq(texts, onStep, onDone) {
    stopSpeech();
    const tok = seqToken; let i = 0;
    seqDone = onDone || null;
    const next = () => {
      if (tok !== seqToken) return;
      if (i >= texts.length) { endSeq(); return; }
      if (onStep) onStep(i);
      playOne(texts[i++], () => setTimeout(next, 350));
    };
    next();
  }
  const speakBtn = (text, cls = '') => canSay(text)
    ? h('button', { type: 'button', class: `speak ${cls}`, 'aria-label': `Listen: ${show(text)}`, onclick: () => speak(text) }, '🔊')
    : null;

  // ---------- Sound effects ----------
  let actx = null;
  function beep(good) {
    if (!state.settings.sound) return;
    actx = actx || new AudioContext();
    const notes = good ? [660, 880] : [300, 220];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(); const g = actx.createGain();
      o.frequency.value = f; o.type = 'sine';
      const t = actx.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
    });
  }

  // ---------- Header ----------
  function renderStats() {
    const done = LEVELS.filter((l) => stars(l.id) > 0).length;
    $('#streakStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '🔥 '), h('b', {}, streakNow()), h('span', { class: 'sr-only' }, ' day streak'));
    $('#xpStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '⭐ '), h('b', {}, state.xp), ' XP');
    $('#levelStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '🏁 '), h('b', {}, done), ` / ${LESSON_COUNT}`, h('span', { class: 'sr-only' }, ' levels done'));
    const due = dueItems().length;
    $('#reviewBtn').textContent = due ? `Review (${due})` : 'Review';
  }

  // ---------- Home ----------
  let lastFocusId = null;
  function goalRing(tx, goal) {
    const pct = Math.min(1, tx / goal);
    const C = 2 * Math.PI * 58;
    const ring = h('div', { class: 'ring', role: 'progressbar', 'aria-label': 'Daily goal', 'aria-valuemin': 0, 'aria-valuemax': goal, 'aria-valuenow': Math.min(tx, goal), 'aria-valuetext': `${tx} of ${goal} XP today` });
    // Numbers only go into this markup, so innerHTML is safe here.
    ring.innerHTML = `<svg viewBox="0 0 140 140" aria-hidden="true"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>`
      + `<circle class="track" cx="70" cy="70" r="58" fill="none" stroke-width="14"/>`
      + `<circle class="fill" cx="70" cy="70" r="58" fill="none" stroke-width="14" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}"/></svg>`;
    ring.append(h('div', { class: 'center', 'aria-hidden': 'true' }, h('b', {}, tx), h('span', {}, `of ${goal} XP`)));
    requestAnimationFrame(() => requestAnimationFrame(() => { const f = ring.querySelector('.fill'); if (f) f.setAttribute('stroke-dashoffset', (C * (1 - pct)).toFixed(1)); }));
    return ring;
  }
  const unitOpen = new Map(); // remembers Show/Hide choices while the app is open
  function setUnitOpen(ui, open) {
    unitOpen.set(ui, open);
    const body = document.getElementById(`unitbody${ui}`); const t = document.getElementById(`unittoggle${ui}`);
    if (!body || !t) return;
    body.hidden = !open;
    body.parentElement.classList.toggle('collapsed', !open);
    t.setAttribute('aria-expanded', String(open));
    t.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} levels for unit ${ui + 1}`);
    t.textContent = open ? 'Hide' : 'Show';
  }
  function starRow(s) {
    return h('span', { class: 'stars', 'aria-hidden': 'true' }, [0, 1, 2].map((k) => h('span', { class: k < s ? '' : 'off' }, k < s ? '★' : '☆')));
  }
  // ---------- Word of the day ----------
  // The same word all day, a new one tomorrow (picked from the whole course by the date).
  function wordOfDay(d = new Date()) {
    const all = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => ({ es: it.es, en: it.en, unit: l.unit, title: l.title })));
    let x = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x ^= x >>> 16;
    return all[(x >>> 0) % all.length];
  }
  function wordOfDayCard() {
    const w = wordOfDay(); const m = unitMeta(w.unit);
    const known = !!state.words[w.es];
    return h('section', { class: 'card wotd rise', id: 'wotd', style: `--u:${m.color}`, 'aria-label': 'Word of the day' },
      h('span', { class: 'wotd-ico', 'aria-hidden': 'true' }, m.icon),
      h('div', { class: 'wotd-text' },
        h('span', { class: 'kind' }, 'Palabra del día · Word of the day'),
        h('b', { lang: 'es', class: 'wotd-es' }, show(w.es)),
        h('span', { class: 'wotd-en' }, w.en),
        h('span', { class: 'note' }, `From Unit ${w.unit + 1}: ${UNITS[w.unit].title} · ${w.title}${known ? ' · you\'ve practiced this one' : ''}`)),
      speakBtn(w.es));
  }

  function renderHome() {
    quiz = null;
    setScreen(null, renderHome);
    renderStats();
    const nextIdx = LEVELS.findIndex((l, i) => isUnlocked(i) && stars(l.id) === 0);
    const goal = state.settings.goal;
    const tx = todayXp();
    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Buenos días' : hr < 19 ? 'Buenas tardes' : 'Buenas noches';
    const streak = streakNow();
    const due = dueItems().length;
    const nl = nextIdx >= 0 ? LEVELS[nextIdx] : null;
    const nm = nl ? unitMeta(nl.unit) : null;
    const hero = h('section', { class: 'hero', 'aria-label': 'Today' },
      h('div', { class: 'card hello rise' },
        h('div', { class: 'kicker' }, streak ? `🔥 Day ${streak} of your streak` : '¡Vamos! Let\'s learn some Spanish'),
        h('h1', { lang: 'es' }, `¡${greet}!`),
        h('p', {}, nl ? 'Ready for a little Spanish today? Pick up right where you left off.' : '¡Felicidades! You finished every level. Keep sharp with Review, Stories and the Verb Gym.'),
        nl ? h('div', { class: 'next-card', style: `--u:${nm.color}` },
          h('span', { class: 'ico', 'aria-hidden': 'true' }, nl.kind === 'test' ? '🏆' : nm.icon),
          h('div', { class: 'what' }, h('span', {}, `Unit ${nl.unit + 1} · ${nl.kind === 'test' ? 'Unit test' : `Level ${nextIdx + 1}`}`), h('b', {}, nl.title)),
          h('button', { type: 'button', class: 'btn primary big', id: 'continueBtn', onclick: () => openLevel(nextIdx), 'aria-label': `Continue: ${nl.title}` }, 'Continue →')) : null),
      h('div', { class: 'card goal-card rise' },
        h('div', { class: 'kind' }, 'Daily goal'),
        goalRing(tx, goal),
        h('div', { class: 'chips' },
          tx >= goal ? h('span', { class: 'chip hot' }, 'Goal reached ✅') : null,
          due ? h('button', { type: 'button', class: 'chip hot', id: 'reviewHeroBtn', onclick: startReview }, `🔁 ${due} to review`) : null,
          h('span', { class: 'chip' }, `🔥 ${streak} day${streak === 1 ? '' : 's'}`))));

    const backLevel = LEVELS.find((l) => `tile-${l.id}` === lastFocusId);
    const units = UNITS.map((u, ui) => {
      const m = unitMeta(ui);
      const lv = LEVELS.map((l, i) => ({ l, i })).filter((x) => x.l.unit === ui);
      const doneN = lv.filter((x) => stars(x.l.id) > 0).length;
      const anyOpenU = lv.some((x) => isUnlocked(x.i));
      // Open by default: the current unit, units in progress, and the one you just came back from.
      const def = (nl && nl.unit === ui) || (doneN > 0 && doneN < lv.length) || (backLevel && backLevel.unit === ui);
      const expanded = unitOpen.has(ui) ? unitOpen.get(ui) : !!def;
      const body = h('div', { class: 'unit-body', id: `unitbody${ui}`, hidden: !expanded });
      const toggle = h('button', { type: 'button', class: 'btn ghost small unit-toggle', id: `unittoggle${ui}`, 'aria-expanded': String(expanded), 'aria-controls': `unitbody${ui}`,
        'aria-label': `${expanded ? 'Hide' : 'Show'} levels for unit ${ui + 1}`,
        onclick: () => setUnitOpen(ui, body.hidden) }, expanded ? 'Hide' : 'Show');
      const sec = h('section', { class: `unit ${expanded ? '' : 'collapsed'}`, id: `unitsec${ui}`, style: `--u:${m.color}`, 'aria-labelledby': `unit${ui}` },
        h('div', { class: 'unit-head' },
          h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, m.icon),
          h('div', { class: 'unit-titles' },
            h('h2', { id: `unit${ui}`, tabindex: '-1' }, `Unit ${ui + 1}: ${u.title}`),
            h('span', { class: 'es', lang: 'es' }, u.es)),
          h('div', { class: 'unit-count' },
            h('b', {}, `${doneN} / ${lv.length}`), h('span', { class: 'note' }, ' done'),
            doneN === lv.length ? h('div', {}, h('span', { class: 'done-chip' }, '✓ Complete')) : null,
            h('div', { class: 'mini-bar', 'aria-hidden': 'true' }, h('span', { style: `width:${Math.round((doneN / lv.length) * 100)}%` }))),
          !anyOpenU ? h('button', { type: 'button', class: 'btn ghost small testout-btn', id: `testout${ui}`, 'aria-label': `Test out of unit ${ui + 1}`, onclick: () => openTestOut(ui) }, '⏩ Test out') : null,
          toggle),
        body);
      body.append(h('p', { class: 'desc' }, u.desc), h('div', { class: 'tiles' }, lv.map(({ l, i }) => {
          const open = isUnlocked(i);
          const s = stars(l.id);
          const label = `${l.kind === 'test' ? 'Unit test' : `Level ${i + 1}`}: ${l.title}. ${open ? (s ? `${s} of 3 stars` : 'Not done yet') : 'Locked'}`;
          const node = !open ? '🔒' : s > 0 ? '✓' : l.kind === 'test' ? '🏆' : String(i + 1);
          return h('button', {
            type: 'button', id: `tile-${l.id}`, class: ['tile', l.kind === 'test' ? 'test' : '', s > 0 ? 'done' : '', i === nextIdx ? 'next' : ''].join(' ').trim(),
            disabled: !open, 'aria-label': label, onclick: () => openLevel(i),
          },
          h('span', { class: 'node', 'aria-hidden': 'true' }, node),
          h('span', { class: 'name', 'aria-hidden': 'true' }, l.kind === 'test' ? 'Unit test' : l.title),
          starRow(s));
        })));
      return sec;
    });
    const jump = h('nav', { class: 'card unit-jump', 'aria-label': 'Jump to a unit' },
      h('div', { class: 'kind' }, `Your path · ${UNITS.length} units`),
      h('div', { class: 'jump-row' }, UNITS.map((u, ui) => {
        const lv = LEVELS.map((l, i) => ({ l, i })).filter((x) => x.l.unit === ui);
        const doneN = lv.filter((x) => stars(x.l.id) > 0).length;
        const anyOpen = lv.some((x) => isUnlocked(x.i));
        const cur = nl && nl.unit === ui;
        const m = unitMeta(ui);
        const jst = doneN === lv.length ? 'done' : cur ? 'current' : anyOpen ? '' : 'locked';
        return h('button', {
          type: 'button', class: `jump ${jst}`, style: `--u:${m.color}`,
          'aria-label': `Unit ${ui + 1}: ${u.title}. ${doneN} of ${lv.length} done${cur ? ', you are here' : ''}${jst === 'locked' ? ', locked' : ''}`,
          title: `Unit ${ui + 1}: ${u.title}`,
          onclick: () => {
            setUnitOpen(ui, true);
            document.getElementById(`unitsec${ui}`).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
            document.getElementById(`unit${ui}`).focus({ preventScroll: true });
          },
        }, h('span', { 'aria-hidden': 'true' }, m.icon));
      })));
    main.replaceChildren(h('div', { class: 'wrap' }, hero, wordOfDayCard(), jump, units));
    const back = lastFocusId && document.getElementById(lastFocusId);
    if (back) { back.focus(); back.scrollIntoView({ block: 'center' }); } else main.focus();
  }

  // ---------- Level preview ----------
  function openLevel(i) {
    const l = LEVELS[i];
    setScreen(null, () => openLevel(i));
    lastFocusId = `tile-${l.id}`;
    const list = l.kind === 'lesson'
      ? h('ul', { class: 'vocab', 'aria-label': 'Words in this level' }, l.items.map((it) =>
        h('li', {}, speakBtn(it.es), h('div', {}, h('div', { lang: 'es' }, h('b', {}, show(it.es))), h('div', { class: 'en' }, it.en)))))
      : h('p', {}, `${l.items.length} words and phrases from Unit ${l.unit + 1}. You get 15 questions.`);
    const um = unitMeta(l.unit);
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, l.kind === 'test' ? '🏆' : um.icon),
        h('div', {},
          h('div', { class: 'kind' }, l.kind === 'test' ? `Unit ${l.unit + 1} · Test` : `Unit ${l.unit + 1} · Level ${i + 1}`),
          h('h1', { style: 'margin:0' }, l.title))),
      h('div', { class: 'tip' }, h('strong', {}, 'Tip: '), l.tip),
      list,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Back'),
        h('div', { class: 'btn-row' },
          l.kind === 'lesson' ? h('button', { type: 'button', class: 'btn', id: 'flashBtn', onclick: () => renderFlashcards(i) }, '🃏 Flashcards') : null,
          h('button', { type: 'button', class: 'btn primary big', id: 'startBtn', onclick: () => startQuiz(l) }, 'Start'))))));
    main.focus();
    $('#startBtn').focus();
  }

  // ---------- Test out of a unit ----------
  function openTestOut(ui) {
    const test = LEVELS.find((l) => l.unit === ui && l.kind === 'test');
    const um = unitMeta(ui);
    setScreen(null, () => openTestOut(ui));
    lastFocusId = `testout${ui}`;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '⏩'),
        h('div', {},
          h('div', { class: 'kind' }, `Unit ${ui + 1} · Test out`),
          h('h1', { style: 'margin:0' }, UNITS[ui].title))),
      h('p', {}, 'Already know some Spanish? Skip ahead by passing this unit\'s test.'),
      h('ul', { class: 'testout-rules' },
        h('li', {}, `15 questions from all of Unit ${ui + 1}.`),
        h('li', {}, 'Get 80% or more to pass.'),
        h('li', {}, ui ? `Pass and every level in Units 1–${ui + 1} opens up.` : 'Pass and every level in Unit 1 opens up.'),
        h('li', {}, 'You keep all the progress you already have. Skipped levels are still there to play any time.')),
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Back'),
        h('button', { type: 'button', class: 'btn primary big', id: 'testOutStart', onclick: () => startTestOut(ui) }, 'Start the test')))));
    main.focus();
    $('#testOutStart').focus();
    return test;
  }
  function startTestOut(ui) {
    const test = LEVELS.find((l) => l.unit === ui && l.kind === 'test');
    startQuiz(test);
    quiz.testOut = ui;
    quiz.again = () => startTestOut(ui);
  }

  // ---------- Flashcards ----------
  const flash = { enFirst: false };
  function renderFlashcards(i, order) {
    const l = LEVELS[i];
    const um = unitMeta(l.unit);
    setScreen(null, () => renderFlashcards(i));
    const cards = order || l.items.slice();
    let k = 0; let flipped = false;
    const face = h('div', { class: 'flash-face' });
    const counter = h('span', { class: 'note', 'aria-live': 'polite' });
    const card = h('button', { type: 'button', class: 'flash-card', id: 'flashCard', 'aria-describedby': 'flashHelp', onclick: () => { flipped = !flipped; draw(true); } }, face);
    const draw = (spoke) => {
      const it = cards[k];
      const showEs = flash.enFirst ? flipped : !flipped;
      card.classList.toggle('back', flipped);
      face.replaceChildren(
        h('span', { class: 'flash-side' }, flipped ? 'Answer' : (flash.enFirst ? 'English' : 'Español')),
        showEs ? h('span', { class: 'flash-word', lang: 'es' }, show(it.es)) : h('span', { class: 'flash-word' }, it.en),
        flipped ? (showEs ? h('span', { class: 'flash-sub' }, it.en) : h('span', { class: 'flash-sub', lang: 'es' }, show(it.es))) : h('span', { class: 'flash-sub note' }, 'Click or press Space to flip'));
      counter.textContent = `Card ${k + 1} of ${cards.length}`;
      if (spoke !== false && showEs) speak(it.es);
    };
    const go = (d) => { k = (k + d + cards.length) % cards.length; flipped = false; draw(); card.focus(); };
    const wrap = h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '🃏'),
        h('div', {}, h('div', { class: 'kind' }, `Flashcards · Unit ${l.unit + 1}`), h('h1', { style: 'margin:0' }, l.title))),
      card,
      h('p', { id: 'flashHelp', class: 'note flash-help' }, 'Space or Enter flips the card · ← → move between cards'),
      h('div', { class: 'flash-nav' },
        h('button', { type: 'button', class: 'btn', onclick: () => go(-1), 'aria-label': 'Previous card' }, '← Back'),
        counter,
        h('button', { type: 'button', class: 'btn', onclick: () => go(1), 'aria-label': 'Next card' }, 'Next →')),
      h('div', { class: 'controls' },
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn ghost', onclick: () => renderFlashcards(i, shuffle(l.items.slice())) }, '🔀 Shuffle'),
          h('button', { type: 'button', class: 'btn ghost', 'aria-pressed': String(flash.enFirst), onclick: (e) => { flash.enFirst = !flash.enFirst; e.currentTarget.setAttribute('aria-pressed', String(flash.enFirst)); flipped = false; draw(false); } }, 'English first')),
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn ghost', onclick: () => openLevel(i) }, 'Done'),
          h('button', { type: 'button', class: 'btn primary big', onclick: () => startQuiz(l) }, 'Start the level')))));
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    main.replaceChildren(wrap);
    draw(false);
    card.focus();
  }

  // ---------- Quiz building ----------
  let quiz = null;
  const inLesson = () => !!quiz && !quiz.finished;
  function distractors(item, pool, key, n = 3) {
    const seen = new Set([key === 'es' ? show(item.es) : item.en]);
    const out = [];
    for (const src of pool) {
      for (const it of shuffle(src.slice())) {
        const v = key === 'es' ? show(it.es) : it.en;
        if (!seen.has(v)) { seen.add(v); out.push(it); }
        if (out.length >= n) return out;
      }
    }
    return out;
  }
  function makeQuestion(type, item, pools) {
    const q = { type, item };
    if (type === 'mc_es_en' || type === 'listen') q.options = shuffle([item, ...distractors(item, pools, 'en')]);
    if (type === 'mc_en_es') q.options = shuffle([item, ...distractors(item, pools, 'es')]);
    if (type === 'build') {
      const words = show(item.es).replace(/[¿?¡!.,]/g, '').split(/\s+/).filter(Boolean);
      const extra = shuffle(pools[0].filter((x) => x !== item).flatMap((x) => show(x.es).replace(/[¿?¡!.,]/g, '').split(/\s+/)))
        .filter((w) => !words.includes(w)).filter((w, i, a) => a.indexOf(w) === i).slice(0, 2);
      let bank = shuffle([...words, ...extra]);
      for (let tries = 0; tries < 5 && bank.join(' ') === words.join(' '); tries++) bank = shuffle(bank);
      q.bank = bank;
    }
    if (type === 'cloze') {
      // Blank out one word (3+ letters when possible); options are that word plus 3 real words from the course.
      const strip = (w) => w.replace(/[¿?¡!.,]/g, '');
      const toks = show(item.es).split(/\s+/);
      let cand = toks.map((w, i) => ({ w: strip(w), i })).filter((x) => x.w.length >= 3);
      if (!cand.length) cand = toks.map((w, i) => ({ w: strip(w), i })).filter((x) => x.w);
      const pick = cand[Math.floor(Math.random() * cand.length)];
      q.toks = toks; q.blank = pick.i;
      q.answer = { es: pick.w, en: pick.w };
      const seen = new Set([pick.w.toLowerCase()]); const others = [];
      for (const pool of pools) {
        for (const w of shuffle(pool.flatMap((x) => show(x.es).split(/\s+/).map(strip)))) {
          const k = w.toLowerCase();
          if (w.length >= 2 && !seen.has(k)) { seen.add(k); others.push({ es: w, en: w }); }
          if (others.length >= 3) break;
        }
        if (others.length >= 3) break;
      }
      q.options = shuffle([q.answer, ...others]);
    }
    return q;
  }
  function allowedTypes(item) {
    const t = ['mc_es_en', 'mc_en_es', 'type'];
    if (canSay(item.es)) t.push('listen');
    if (show(item.es).split(/\s+/).length >= 3) t.push('build', 'build', 'cloze', 'cloze');
    return t;
  }
  function startQuiz(level, practiceItems) {
    const practice = !!practiceItems;
    const unitItems = practice ? practiceItems : LEVELS.filter((l) => l.unit === level.unit && l.kind === 'lesson').flatMap((l) => l.items);
    const allItems = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items);
    const base = practice ? practiceItems : level.items;
    const picked = shuffle(base.slice()).slice(0, level && level.kind === 'test' ? 15 : 12);
    const pools = [base, unitItems, allItems];
    const questions = picked.map((item, i) => {
      // Ease in: the first two questions are always multiple choice.
      const types = i < 2 ? ['mc_es_en', 'mc_en_es'] : allowedTypes(item);
      return makeQuestion(types[Math.floor(Math.random() * types.length)], item, pools);
    });
    // One matching round in every lesson/test.
    const pairPool = [];
    for (const it of shuffle(base.slice())) {
      if (!pairPool.some((p) => p.en === it.en || show(p.es) === show(it.es))) pairPool.push(it);
      if (pairPool.length === 5) break;
    }
    if (pairPool.length >= 4) questions.splice(Math.min(3, questions.length), 0, { type: 'match', items: pairPool });
    runQuiz(level, questions, { practice, pools });
  }
  function runQuiz(level, questions, opts) {
    quiz = Object.assign({ level, practice: false, questions, i: 0, total: 0, correct: 0, retried: new Set(), missed: [], xp: 0, answered: false }, opts);
    renderQuestion();
  }

  // ---------- Quiz rendering ----------
  const KIND_LABEL = {
    cloze: 'Fill in the blank', mc_es_en: 'What does this mean?', mc_en_es: 'Pick the Spanish', listen: 'Listen and pick the meaning',
    type: 'Type it in Spanish', build: 'Build the sentence in Spanish', match: 'Match the pairs',
  };
  let ui = {};
  function renderQuestion() {
    stopSpeech();
    const q = quiz.questions[quiz.i];
    quiz.answered = false;
    ui = { selected: null };
    const pct = Math.round((quiz.i / quiz.questions.length) * 100);
    const top = h('div', { class: 'lesson-top' },
      h('button', { type: 'button', class: 'btn ghost', onclick: quitQuiz, 'aria-label': 'Quit lesson' }, '✕ Quit'),
      h('div', { class: 'bar', role: 'progressbar', 'aria-label': 'Lesson progress', 'aria-valuemin': 0, 'aria-valuemax': quiz.questions.length, 'aria-valuenow': quiz.i, 'aria-valuetext': `Question ${quiz.i + 1} of ${quiz.questions.length}` },
        h('span', { style: `width:${pct}%` })),
      h('span', { class: `combo ${(quiz.combo || 0) >= 3 ? 'pop' : ''}`, 'aria-hidden': 'true' }, (quiz.combo || 0) >= 3 ? `🔥 ${quiz.combo} in a row` : ''),
      h('span', { class: 'note' }, `${quiz.i + 1} / ${quiz.questions.length}`));
    const card = h('div', { class: 'card rise', id: 'qcard' },
      h('div', { class: 'kind' }, (q.retry ? 'Try again · ' : '') + (q.kindLabel || KIND_LABEL[q.type])));
    const controls = h('div', { class: 'controls', id: 'controls' });
    const checkBtn = h('button', { type: 'button', class: 'btn primary big', id: 'checkBtn', onclick: check, disabled: q.type !== 'type' }, 'Check');

    if (q.type === 'mc_es_en' || q.type === 'mc_en_es' || q.type === 'listen' || q.type === 'cloze') {
      if (q.type === 'cloze') {
        const strip = (w) => w.replace(/[¿?¡!.,]/g, '');
        const sentence = h('span', { lang: 'es', class: 'cloze' }, q.toks.map((w, i) => {
          if (i !== q.blank) return w + ' ';
          const word = strip(w); const at = w.indexOf(word);
          return h('span', {}, w.slice(0, at), h('span', { class: 'blank' }, h('span', { class: 'sr-only' }, ' blank '), ' '.repeat(Math.max(4, word.length))), w.slice(at + word.length), ' ');
        }));
        card.append(h('h1', { class: 'prompt' }, sentence), h('p', { class: 'cloze-en' }, q.item.en));
      }
      if (q.type === 'mc_es_en') card.append(q.prompt ? h('h1', { class: 'prompt' }, q.prompt()) : h('h1', { class: 'prompt' }, speakBtn(q.item.es), es(show(q.item.es))));
      if (q.type === 'mc_en_es') card.append(h('h1', { class: 'prompt' }, q.prompt ? q.prompt() : q.item.en));
      if (q.type === 'listen') {
        card.append(h('div', { class: 'prompt' }, speakBtn(q.item.es, 'huge'), h('span', { class: 'note' }, 'Press the speaker (or Space) to hear it again.')));
        setTimeout(() => speak(q.item.es), 250);
      }
      const opts = h('div', { class: 'options', role: 'group', 'aria-label': 'Answers' }, q.options.map((o, idx) => {
        const label = q.type === 'mc_en_es' || q.type === 'cloze' ? show(o.es) : o.en;
        return h('button', {
          type: 'button', class: 'opt', 'aria-pressed': 'false', 'data-idx': idx, lang: q.type === 'mc_en_es' || q.type === 'cloze' ? 'es' : null,
          onclick: (e) => selectOption(idx, e.currentTarget),
        }, h('span', { class: 'key', 'aria-hidden': 'true' }, idx + 1), label);
      }));
      card.append(opts);
      if (q.type === 'listen') controls.append(h('button', { type: 'button', class: 'btn ghost', onclick: cantListen }, "Can't listen now"));
      else controls.append(h('span'));
      controls.append(checkBtn);
    } else if (q.type === 'type') {
      card.append(h('h1', { class: 'prompt', id: 'typePrompt' }, q.prompt ? q.prompt() : q.item.en));
      const input = h('input', { class: 'answer-input', id: 'answer', lang: 'es', autocomplete: 'off', spellcheck: 'false', 'aria-labelledby': 'typePrompt', placeholder: 'Escribe en español…' });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); quiz.answered ? next() : check(); } });
      card.append(input, h('div', { class: 'accents', role: 'group', 'aria-label': 'Insert special letter' },
        ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map((ch) => h('button', { type: 'button', onclick: () => insertChar(input, ch), 'aria-label': `Insert ${ch}` }, ch))));
      const hintBtn = h('button', { type: 'button', class: 'btn ghost small', id: 'hintBtn', onclick: () => {
        if (quiz.answered) return;
        const target = show(q.item.es); const cur = input.value;
        let n = 0; while (n < cur.length && n < target.length && cur[n].toLowerCase() === target[n].toLowerCase()) n++;
        input.value = target.slice(0, Math.min(target.length, n + 1));
        q.hinted = true; input.focus();
        announce(`Hint: ${input.value}`);
      } }, '💡 Hint');
      card.append(h('div', { class: 'hint-row' }, hintBtn, h('span', { class: 'note' }, 'Each hint shows one more letter. A hinted answer earns half XP.')));
      controls.append(h('span', { class: 'note' }, quiz.strict ? 'In Verb Gym accents count: hablo (I speak) and habló (he spoke) are different words.' : 'Accents count — but a missing accent only costs you a warning.'), checkBtn);
      setTimeout(() => input.focus(), 0);
    } else if (q.type === 'build') {
      card.append(h('h1', { class: 'prompt' }, q.item.en));
      ui.chosen = [];
      const row = h('div', { class: 'build-row', id: 'buildRow', 'aria-label': 'Your sentence', role: 'group' });
      const bank = h('div', { class: 'bank', id: 'bank', 'aria-label': 'Word bank', role: 'group' });
      q.bank.forEach((w, idx) => bank.append(wordBtn(w, idx)));
      card.append(row, bank);
      controls.append(h('span', { class: 'note' }, 'Tap words in order. Tap a placed word to take it back.'), checkBtn);
    } else if (q.type === 'match') {
      renderMatch(q, card);
      controls.append(h('span', { class: 'note' }, 'Pick a Spanish word, then its English meaning.'), h('span'));
    }
    card.append(controls);
    main.replaceChildren(h('div', { class: 'wrap' }, top, card));
    if (q.type !== 'type') { main.focus(); const first = card.querySelector('.opt, .word'); if (first) first.focus(); }
  }
  function insertChar(input, ch) {
    const s = input.selectionStart ?? input.value.length; const e = input.selectionEnd ?? s;
    input.value = input.value.slice(0, s) + ch + input.value.slice(e);
    input.focus(); input.setSelectionRange(s + ch.length, s + ch.length);
  }
  function selectOption(idx, btn) {
    if (quiz.answered) return;
    ui.selected = idx;
    document.querySelectorAll('#qcard .options .opt').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $('#checkBtn').disabled = false;
  }
  function wordBtn(w, idx) {
    return h('button', { type: 'button', class: 'word', lang: 'es', 'data-idx': idx, onclick: (e) => moveWord(e.currentTarget) }, w);
  }
  function moveWord(btn) {
    if (quiz.answered) return;
    const row = $('#buildRow'); const bank = $('#bank');
    const toRow = btn.parentElement === bank;
    (toRow ? row : bank).append(btn);
    btn.focus();
    $('#checkBtn').disabled = row.children.length === 0;
  }
  function cantListen() {
    const q = quiz.questions[quiz.i];
    quiz.questions[quiz.i] = Object.assign(makeQuestion('mc_es_en', q.item, quiz.pools), { retry: q.retry });
    renderQuestion();
  }

  function renderMatch(q, card) {
    ui.match = { left: null, right: null, done: 0, mistakes: 0 };
    const leftItems = shuffle(q.items.slice()); const rightItems = shuffle(q.items.slice());
    const left = h('div', { class: 'col', role: 'group', 'aria-label': 'Spanish' });
    const right = h('div', { class: 'col', role: 'group', 'aria-label': 'English' });
    const pick = (side, it, btn) => {
      const m = ui.match;
      if (btn.classList.contains('done')) return;
      card.querySelectorAll(`.match .col:${side === 'left' ? 'first' : 'last'}-child .opt`).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      m[side] = { it, btn };
      if (side === 'left') speak(it.es);
      if (m.left && m.right) {
        const L = m.left; const R = m.right;
        m.left = m.right = null;
        L.btn.setAttribute('aria-pressed', 'false'); R.btn.setAttribute('aria-pressed', 'false');
        if (L.it === R.it) {
          [L.btn, R.btn].forEach((b) => { b.classList.add('done'); b.disabled = true; b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr-only' }, ' matched'))); });
          m.done++; beep(true); announce(`Match: ${show(L.it.es)} means ${L.it.en}`);
          const nextBtn = card.querySelector('.match .opt:not(.done)');
          if (nextBtn) nextBtn.focus();
          if (m.done === q.items.length) finishAnswer(m.mistakes === 0, null, m.mistakes === 0 ? 'All pairs matched!' : `All matched — ${m.mistakes} mistake${m.mistakes > 1 ? 's' : ''}.`);
        } else {
          m.mistakes++; beep(false); announce('Not a match. Try again.');
          [L.btn, R.btn].forEach((b) => { b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 500); });
        }
      }
    };
    leftItems.forEach((it) => left.append(h('button', { type: 'button', class: 'opt', lang: 'es', 'aria-pressed': 'false', onclick: (e) => pick('left', it, e.currentTarget) }, show(it.es))));
    rightItems.forEach((it) => right.append(h('button', { type: 'button', class: 'opt', 'aria-pressed': 'false', onclick: (e) => pick('right', it, e.currentTarget) }, it.en)));
    card.append(h('div', { class: 'match' }, left, right));
  }

  // ---------- Grading ----------
  function check() {
    if (quiz.answered) return;
    const q = quiz.questions[quiz.i];
    let result = 'wrong';
    if (q.options) {
      if (ui.selected == null) return;
      result = q.options[ui.selected] === (q.answer || q.item) ? 'exact' : 'wrong';
      document.querySelectorAll('#qcard .options .opt').forEach((b, idx) => {
        b.disabled = true;
        if (q.options[idx] === (q.answer || q.item)) { b.classList.add('right'); b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✓ '), 'Correct')); }
        else if (idx === ui.selected) { b.classList.add('wrong'); b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✗ '), 'Your answer')); }
      });
    } else if (q.type === 'type') {
      const input = $('#answer');
      if (!input.value.trim()) { input.focus(); return; }
      result = checkSpanish(input.value, q.item.es);
      input.readOnly = true;
    } else if (q.type === 'build') {
      const said = [...$('#buildRow').children].map((b) => b.textContent).join(' ');
      result = checkSpanish(said, q.item.es) === 'wrong' ? 'wrong' : 'exact';
    }
    const ok = result !== 'wrong';
    let note = null;
    if (result === 'accent') note = 'Almost perfect — watch the accents:';
    finishAnswer(ok, q.item, note, result === 'accent');
  }

  function finishAnswer(ok, item, note, accentWarn) {
    const q = quiz.questions[quiz.i];
    quiz.answered = true;
    beep(ok);
    quiz.combo = ok ? (quiz.combo || 0) + 1 : 0;
    if (!ok) { const c = $('#qcard'); if (c) { c.classList.remove('rise', 'shake'); void c.offsetWidth; c.classList.add('shake'); } }
    if (!q.retry) { quiz.total++; if (ok) quiz.correct++; state.stats.questions++; if (ok) state.stats.correct++; }
    if (ok && q.type === 'type' && !accentWarn) state.stats.perfectTyped++;
    if (item && !quiz.noWords) srsGrade(item, ok);
    if (item && !quiz.noWords) {
      const w = state.words[item.es] || (state.words[item.es] = { r: 0, w: 0 });
      if (ok) w.r++; else w.w++;
      if (!ok) {
        if (!quiz.missed.includes(item)) quiz.missed.push(item);
        if (!quiz.retried.has(item)) {
          quiz.retried.add(item);
          const t = show(item.es).split(/\s+/).length >= 3 ? 'build' : 'mc_en_es';
          quiz.questions.push(Object.assign(makeQuestion(t, item, quiz.pools), { retry: true }));
        }
      }
    }
    quiz.xp += ok ? (q.retry ? 3 : quiz.practice || q.hinted ? 5 : 10) : 0;
    const shownMeaning = q.meaning || item;

    const fb = h('div', { class: `feedback ${ok ? 'good' : 'bad'}`, role: 'status' });
    const text = h('div', {});
    let spoken;
    if (q.type === 'match') {
      text.append(h('div', { class: 'title' }, ok ? '¡Perfecto!' : 'Done!'), h('div', {}, note));
      spoken = note;
    } else if (q.story) {
      const title = ok ? pickPraise() : 'Not quite.';
      text.append(h('div', { class: 'title' }, title));
      if (!ok) text.append(h('div', {}, 'Correct answer: ', h('b', {}, item.en)));
      spoken = ok ? title : `Not quite. The answer is ${item.en}`;
    } else {
      const title = ok ? (accentWarn ? 'Correct!' : pickPraise()) : 'Not quite.';
      text.append(h('div', { class: 'title' }, title));
      if (accentWarn) text.append(h('div', {}, note, ' ', es(h('b', {}, show(item.es)))));
      if (!ok) text.append(h('div', {}, 'Correct answer: ', es(h('b', {}, show(item.es))), ` — ${shownMeaning.en}`));
      else if (!accentWarn) text.append(h('div', {}, es(show(item.es)), ` = ${shownMeaning.en}`));
      spoken = ok ? `${title} ${show(item.es)} means ${shownMeaning.en}` : `Not quite. The answer is ${show(item.es)}, ${shownMeaning.en}`;
      if (ok || q.type !== 'listen') setTimeout(() => speak(item.es), 150);
    }
    fb.append(text, h('button', { type: 'button', class: 'btn primary big', id: 'nextBtn', onclick: next }, 'Continue'));
    const controls = $('#controls');
    controls.replaceWith(fb);
    announce(spoken);
    $('#nextBtn').focus();
  }
  const PRAISE = ['¡Muy bien!', '¡Excelente!', '¡Perfecto!', '¡Eso es!', '¡Bien hecho!', '¡Genial!'];
  const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

  function next() {
    if (!quiz || !quiz.answered) return;
    quiz.i++;
    if (quiz.i >= quiz.questions.length) finishQuiz(); else renderQuestion();
  }
  function quitQuiz() {
    if (quiz && quiz.i > 0 && !confirm('Quit this lesson? Your progress in it will be lost.')) return;
    renderHome();
  }

  // ---------- Results ----------
  function finishQuiz() {
    quiz.finished = true;
    const acc = quiz.total ? quiz.correct / quiz.total : 0;
    const L = quiz.level;
    let s = 0;
    if (!quiz.practice) {
      if (L.kind === 'test') s = acc >= 0.95 ? 3 : acc >= 0.88 ? 2 : acc >= 0.8 ? 1 : 0;
      else s = acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : acc >= 0.6 ? 1 : 0;
    }
    if (quiz.mode === 'review') state.stats.reviews++;
    if (quiz.mode === 'gym') state.stats.gym++;
    if (quiz.mode === 'story') {
      state.stories = state.stories || {};
      const rec = state.stories[quiz.storyIdx] || { best: 0, reads: 0 };
      rec.best = Math.max(rec.best, quiz.correct); rec.reads++;
      state.stories[quiz.storyIdx] = rec;
      quiz.xp += 10; // reading bonus
    }
    let xp = quiz.xp + s * 5;
    if (L && L.kind === 'test' && s) xp = Math.round(xp * 1.5);
    const prev = L ? stars(L.id) : 0;
    if (L && !quiz.practice) {
      const rec = state.levels[L.id] || { stars: 0, best: 0, plays: 0 };
      rec.stars = Math.max(rec.stars, s); rec.best = Math.max(rec.best, Math.round(acc * 100)); rec.plays++;
      state.levels[L.id] = rec;
    }
    state.xp += xp;
    const today = dayKey();
    if (state.daily.date !== today) state.daily = { date: today, xp: 0 };
    state.daily.xp += xp;
    state.history[today] = (state.history[today] || 0) + xp;
    if (state.streak.last !== today) {
      state.streak.count = state.streak.last === yesterdayKey() ? state.streak.count + 1 : 1;
      state.streak.last = today;
    }
    state.stats.bestStreak = Math.max(state.stats.bestStreak, state.streak.count);
    const testOutPassed = quiz.testOut != null && s > 0;
    if (testOutPassed) { state.testedOut = state.testedOut || {}; state.testedOut[quiz.testOut] = today; }
    const newBadges = awardBadges();
    save();
    renderStats();

    const idx = L ? LEVELS.indexOf(L) : -1;
    const passed = quiz.practice || s >= 1;
    const nextIdx = idx >= 0 && idx + 1 < LEVELS.length && isUnlocked(idx + 1) ? idx + 1 : -1;
    const headline = quiz.mode === 'story' ? (quiz.correct === quiz.total ? '¡Perfecto! You understood the whole story.' : 'Story finished!') : quiz.mode === 'review' ? 'Daily review done!' : quiz.mode === 'gym' ? 'Verb Gym workout done!' : quiz.practice ? 'Practice complete!'
      : s === 3 ? '¡Perfecto! Three stars!' : s >= 1 ? '¡Bien hecho! Level passed.'
        : L.kind === 'test' ? 'Not passed yet — you need 80%.' : 'Not passed yet — you need 60%.';
    const xpEl = h('b', {}, `+${xp}`);
    const unitDone = !!L && L.kind === 'test' && prev === 0 && s > 0 && !testOutPassed;
    const card = h('div', { class: 'card result rise' },
      h('h1', {}, headline),
      quiz.practice ? null : h('div', { class: 'result-stars', role: 'img', 'aria-label': `${s} of 3 stars` }, [0, 1, 2].map((k) => h('span', { class: k < s ? 'on' : '' }, k < s ? '★' : '☆'))),
      h('div', { class: 'result-grid' },
        h('div', {}, h('b', {}, `${Math.round(acc * 100)}%`), 'accuracy'),
        h('div', {}, xpEl, 'XP earned'),
        h('div', {}, h('b', {}, streakNow()), 'day streak')),
      unitDone ? h('div', { class: 'banner', style: `--u:${unitMeta(L.unit).color}` },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, unitMeta(L.unit).icon),
        h('div', {}, `Unit ${L.unit + 1} complete! 🎉`, L.unit + 1 < UNITS.length ? h('div', { class: 'note' }, `Next up: Unit ${L.unit + 2} — ${UNITS[L.unit + 1].title}`) : h('div', { class: 'note' }, 'That was the final unit. ¡Increíble!'))) : null,
      testOutPassed ? h('p', { class: 'unlock', id: 'testOutMsg' }, '⏩ You tested out! ', h('b', {}, L.unit ? `Units 1–${L.unit + 1} are now open.` : 'Unit 1 is now open.')) : null,
      !quiz.practice && prev === 0 && s > 0 && nextIdx > 0 ? h('p', { class: 'unlock' }, '🔓 New level unlocked: ', h('b', {}, LEVELS[nextIdx].title)) : null,
      newBadges.length ? h('div', { class: 'tip' }, h('strong', {}, '🏅 New badge' + (newBadges.length > 1 ? 's' : '') + ': '), newBadges.map((b) => `${b.icon} ${b.name}`).join(', ')) : null,
      quiz.missed.length ? h('div', { class: 'missed-box' }, h('h2', {}, 'Words to review'),
        h('ul', { class: 'vocab missed' }, quiz.missed.map((it) => h('li', {}, speakBtn(it.es), h('div', {}, h('div', { lang: 'es' }, h('b', {}, show(it.es))), h('div', { class: 'en' }, it.en)))))) : null,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, 'Home'),
        h('div', { style: 'display:flex;gap:10px' },
          h('button', { type: 'button', class: 'btn', onclick: quiz.again || (() => startQuiz(L)) }, quiz.mode === 'story' ? 'Read again' : quiz.practice ? 'Go again' : 'Try again'),
          quiz.mode === 'story' ? h('button', { type: 'button', class: 'btn primary big', id: 'allStoriesBtn', onclick: renderStories }, 'All stories →') : null,
          passed && nextIdx > 0 ? h('button', { type: 'button', class: 'btn primary big', id: 'nextLevelBtn', onclick: () => openLevel(nextIdx) }, 'Next level →') : null)));
    main.replaceChildren(h('div', { class: 'wrap' }, card));
    countUp(xpEl, xp);
    if (s === 3 || unitDone || (quiz.practice && quiz.total > 0 && quiz.correct === quiz.total)) confetti();
    announce(`${headline} ${Math.round(acc * 100)} percent. ${xp} XP earned.`);
    main.focus();
    const nb = $('#nextLevelBtn'); if (nb) nb.focus();
  }

  // ---------- Celebration ----------
  function countUp(el, to) {
    if (reducedMotion() || to <= 0) return;
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / 700); el.textContent = '+' + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function confetti() {
    if (reducedMotion()) return;
    const old = document.getElementById('confetti'); if (old) old.remove();
    const c = h('canvas', { id: 'confetti', 'aria-hidden': 'true' }); document.body.append(c);
    const ctx = c.getContext('2d'); const W = (c.width = innerWidth); const H = (c.height = innerHeight);
    const colors = ['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#a78bfa', '#f472b6'];
    const ps = Array.from({ length: 90 }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.35, y: H * 0.32, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 10 - 3,
      r: Math.random() * 7 + 5, c: colors[Math.floor(Math.random() * colors.length)], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    const t0 = performance.now();
    const step = (t) => {
      const k = (t - t0) / 1800; ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      }
      if (k < 1 && c.isConnected) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }

  // ---------- Practice ----------
  function startPractice() {
    setScreen('practiceBtn', startPractice);
    const played = LEVELS.filter((l) => l.kind === 'lesson' && state.levels[l.id]).flatMap((l) => l.items);
    if (played.length < 4) {
      main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card empty rise' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, '🎯'),
        h('h1', {}, 'Nothing to practice yet'),
        h('p', {}, 'Finish a level or two first. Practice mixes the words you have missed most.'),
        h('button', { type: 'button', class: 'btn primary', onclick: renderHome }, 'Back home'))));
      main.focus();
      return;
    }
    const score = (it) => { const w = state.words[it.es] || { r: 0, w: 0 }; return w.w * 2 - w.r + Math.random() * 1.5; };
    const items = played.slice().sort((a, b) => score(b) - score(a)).slice(0, 10);
    startQuiz({ id: 'practice', unit: -1, kind: 'practice', title: 'Practice' }, items);
    quiz.again = startPractice;
  }

  // ---------- Daily review (spaced repetition) ----------
  function startReview() {
    setScreen('reviewBtn', startReview);
    const due = shuffle(dueItems()).slice(0, 15);
    if (!due.length) {
      const total = Object.keys(state.srs).length;
      quiz = null;
      main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card empty rise' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, total ? '🎉' : '🧠'),
        h('h1', {}, total ? 'All caught up!' : 'Nothing to review yet'),
        h('p', {}, total
          ? `You have ${total} words in your memory bank. Each one comes back on a schedule — 1 day, 3 days, a week, 2 weeks, a month — so it sticks for good. Check back tomorrow.`
          : 'Words you get right in lessons go into your memory bank, then come back here on a schedule so you never forget them.'),
        h('button', { type: 'button', class: 'btn primary', onclick: renderHome }, 'Back home'))));
      main.focus();
      return;
    }
    const all = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items);
    const questions = due.map((item) => {
      const types = allowedTypes(item).filter((t) => t !== 'mc_es_en');
      return makeQuestion(types[Math.floor(Math.random() * types.length)], item, [due, all]);
    });
    runQuiz({ id: 'review', unit: -1, kind: 'practice', title: 'Daily review' }, questions, { practice: true, pools: [due, all], mode: 'review', again: startReview });
  }

  // ---------- Verb Gym ----------
  const VB = window.VAMOS_VERBS;
  const gymPrefs = () => (state.gymPrefs = state.gymPrefs || { tenses: ['present'], set: 'all' });
  function renderGym() {
    quiz = null;
    setScreen('gymBtn', renderGym);
    const p = gymPrefs();
    const tenseBoxes = Object.entries(VB.TENSES).map(([k, label]) => h('label', { class: 'row' },
      h('input', { type: 'checkbox', value: k, checked: p.tenses.includes(k), onchange: (e) => {
        p.tenses = e.target.checked ? [...new Set([...p.tenses, k])] : p.tenses.filter((t) => t !== k); save();
        $('#gymStart').disabled = p.tenses.length === 0;
      } }), label));
    const setRadios = [['all', 'All verbs'], ['regular', 'Regular verbs only'], ['irregular', 'Irregular verbs only']].map(([k, label]) =>
      h('label', { class: 'row' }, h('input', { type: 'radio', name: 'gymset', value: k, checked: p.set === k, onchange: () => { p.set = k; save(); } }), label));
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card' },
      h('h1', {}, '🏋️ Verb Gym'),
      h('p', {}, `Drill verb endings until they're automatic. ${VB.verbs.length} verbs, 5 tenses. 15 reps per workout — half typed, half multiple choice. Accents count here.`),
      h('fieldset', { class: 'gym-set' }, h('legend', {}, 'Tenses'), tenseBoxes),
      h('fieldset', { class: 'gym-set' }, h('legend', {}, 'Verbs'), setRadios),
      h('details', { class: 'gym-table' }, h('summary', {}, 'Show the ending charts'),
        h('p', { class: 'note' }, 'Regular endings (yo, tú, él, nosotros, ellos):'),
        h('ul', {},
          h('li', {}, 'Present: -ar o, as, a, amos, an · -er o, es, e, emos, en · -ir o, es, e, imos, en'),
          h('li', {}, 'Past (preterite): -ar é, aste, ó, amos, aron · -er/-ir í, iste, ió, imos, ieron'),
          h('li', {}, 'Used to (imperfect): -ar aba, abas, aba, ábamos, aban · -er/-ir ía, ías, ía, íamos, ían'),
          h('li', {}, 'Future: whole verb + é, ás, á, emos, án'),
          h('li', {}, 'Conditional: whole verb + ía, ías, ía, íamos, ían'))),
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Back'),
        h('button', { type: 'button', class: 'btn primary big', id: 'gymStart', disabled: p.tenses.length === 0, onclick: startGym }, 'Start workout')))));
    main.focus();
  }
  function startGym() {
    const p = gymPrefs();
    const verbs = VB.verbs.filter((v) => p.set === 'all' || (p.set === 'irregular' ? v.irregular : !v.irregular));
    const questions = [];
    for (let n = 0; n < 15; n++) {
      const v = verbs[Math.floor(Math.random() * verbs.length)];
      const tense = p.tenses[Math.floor(Math.random() * p.tenses.length)];
      const pi = Math.floor(Math.random() * 5);
      const form = v.forms[tense][pi];
      const item = { es: form, en: `${v.inf} · ${VB.PERSONS[pi]} · ${VB.TENSES[tense]}` };
      const prompt = () => h('span', {}, es(h('span', {}, v.inf)), h('span', { class: 'note gym-en' }, ` (${v.en})`), h('br'),
        h('span', { class: 'gym-who' }, VB.PERSONS[pi]), ' · ', h('span', { class: 'gym-tense' }, VB.TENSES[tense]));
      const base = { item, prompt, kindLabel: 'Verb Gym · conjugate', meaning: { en: `${v.inf}, ${VB.PERSONS[pi]}, ${VB.TENSES[tense]}` } };
      if (n % 2 === 0) questions.push(Object.assign(base, { type: 'type' }));
      else {
        // Distractors: same verb, other people or other tenses — the mistakes people really make.
        const pool = [...new Set([...v.forms[tense], ...Object.values(v.forms).map((f) => f[pi])])].filter((f) => f !== form);
        const opts = shuffle(pool).slice(0, 3).map((f) => ({ es: f, en: '' }));
        questions.push(Object.assign(base, { type: 'mc_en_es', options: shuffle([item, ...opts]) }));
      }
    }
    runQuiz({ id: 'gym', unit: -1, kind: 'practice', title: 'Verb Gym' }, questions, { practice: true, gym: true, noWords: true, strict: true, mode: 'gym', pools: [[]], again: startGym });
  }

  // ---------- Stories ----------
  const STORIES = window.VAMOS_STORIES;
  const storyUnlocked = (st) => state.settings.unlockAll || LEVELS.some((l) => l.unit === st.unit - 1 && stars(l.id) > 0);
  const storiesRead = () => Object.keys(state.stories || {}).length;
  function renderStories() {
    quiz = null;
    setScreen('storiesBtn', renderStories);
    main.replaceChildren(h('div', { class: 'wrap' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '📖'), h('h1', { style: 'margin:0' }, 'Stories')),
      h('p', { class: 'note' }, 'Short stories that use the words from each unit. A story opens once you finish a level in its unit. Read it, tap "English" on any line you get stuck on, then answer 3 questions.'),
      h('div', { class: 'tiles story-tiles' }, STORIES.map((st, i) => {
        const sm = unitMeta(st.unit - 1);
        const open = storyUnlocked(st);
        const rec = (state.stories || {})[i];
        const label = `Story ${i + 1}, unit ${st.unit}: ${st.title}. ${open ? (rec ? `Best score ${rec.best} of ${st.questions.length}` : 'Not read yet') : 'Locked — finish a level in unit ' + st.unit}`;
        return h('button', { type: 'button', id: `story-${i}`, class: `tile ${rec ? 'done' : ''}`, style: `--u:${sm.color}`, disabled: !open, 'aria-label': label, onclick: () => openStory(i) },
          h('span', { class: 'node', 'aria-hidden': 'true' }, open ? (rec ? '✓' : sm.icon) : '🔒'),
          h('span', { class: 'es-title', lang: 'es', 'aria-hidden': 'true' }, st.es),
          h('span', { class: 'note', 'aria-hidden': 'true' }, st.title),
          h('span', { class: 'stars', 'aria-hidden': 'true' }, rec ? `✓ ${rec.best}/${st.questions.length}` : ''));
      }))));
    main.focus();
  }
  function openStory(i) {
    quiz = null;
    setScreen('storiesBtn', () => openStory(i));
    lastFocusId = `story-${i}`;
    const st = STORIES[i];
    const lines = h('ol', { class: 'story' }, st.lines.map(([sp, en], n) => {
      const tid = `tr-${i}-${n}`;
      const tr = h('p', { class: 'story-en', id: tid, hidden: true }, en);
      const toggle = h('button', { type: 'button', class: 'btn ghost small', 'aria-expanded': 'false', 'aria-controls': tid, onclick: (e) => {
        const openNow = tr.hidden; tr.hidden = !openNow; e.currentTarget.setAttribute('aria-expanded', String(openNow));
      } }, 'English');
      return h('li', {}, h('div', { class: 'story-line' }, speakBtn(sp), h('p', { lang: 'es', class: 'story-es' }, sp), toggle), tr);
    }));
    const showAll = h('button', { type: 'button', class: 'btn ghost', 'aria-pressed': 'false', onclick: (e) => {
      const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      e.currentTarget.setAttribute('aria-pressed', String(on));
      e.currentTarget.textContent = on ? 'Hide all English' : 'Show all English';
      lines.querySelectorAll('.story-en').forEach((p) => { p.hidden = !on; });
      lines.querySelectorAll('[aria-controls]').forEach((b) => b.setAttribute('aria-expanded', String(on)));
    } }, 'Show all English');
    // Read it to me: each line lights up while it is read; the button becomes Stop.
    const lis = [...lines.children];
    const mark = (n) => lis.forEach((li, k) => {
      li.classList.toggle('reading', k === n);
      if (k === n) { li.setAttribute('aria-current', 'true'); li.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' }); } else li.removeAttribute('aria-current');
    });
    let reading = false;
    const readAll = st.lines.every((l) => canSay(l[0])) ? h('button', { type: 'button', class: 'btn ghost', id: 'readAllBtn', onclick: (e) => {
      const btn = e.currentTarget;
      if (reading) { stopSpeech(); return; }
      reading = true; btn.textContent = '⏹ Stop reading';
      speakSeq(st.lines.map((l) => l[0]), mark, () => { reading = false; btn.textContent = '🔊 Read it to me'; mark(-1); });
    } }, '🔊 Read it to me') : null;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card' },
      h('div', { class: 'kind' }, `Story ${i + 1} · Unit ${st.unit}`),
      h('h1', {}, h('span', { lang: 'es' }, st.es)),
      h('p', { class: 'note' }, st.title),
      h('div', { class: 'story-tools' }, readAll, showAll),
      lines,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderStories }, '← All stories'),
        h('button', { type: 'button', class: 'btn primary big', id: 'storyQuizBtn', onclick: () => startStoryQuiz(i) }, 'Answer the questions →')))));
    main.focus();
  }
  function startStoryQuiz(i) {
    const st = STORIES[i];
    const questions = st.questions.map(([q, opts, ans]) => {
      const items = opts.map((o) => ({ es: o, en: o }));
      return { type: 'mc_es_en', item: items[ans], options: shuffle(items.slice()), prompt: () => q, story: true, noSpeak: true, kindLabel: `Story question · ${st.es}` };
    });
    runQuiz({ id: `story${i}`, unit: -1, kind: 'practice', title: st.title }, questions,
      { practice: true, noWords: true, mode: 'story', storyIdx: i, pools: [[]], again: () => openStory(i) });
  }

  // ---------- Dictionary ----------
  const DICT = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => ({
    it, unit: l.unit, level: l.title, key: stripAccents(`${show(it.es)} ${it.en}`.toLowerCase()),
  })));
  const wordStatus = (it) => { const r = state.srs[it.es]; return !r ? 'new' : r.box >= 5 ? 'mastered' : 'learning'; };
  const STATUS_TEXT = { new: 'Not learned yet', learning: 'Learning', mastered: 'Mastered' };
  let dictQuery = ''; let dictFilter = null;
  function renderWords() {
    quiz = null;
    setScreen('wordsBtn', renderWords);
    if (!dictFilter) dictFilter = Object.keys(state.srs).length ? 'learned' : 'all';
    const counts = { learned: 0, mastered: 0 };
    for (const d of DICT) { const st = wordStatus(d.it); if (st !== 'new') counts.learned++; if (st === 'mastered') counts.mastered++; }
    const list = h('ul', { class: 'vocab dict-list', 'aria-label': 'Words' });
    const status = h('p', { class: 'note', role: 'status' });
    const draw = () => {
      const q = stripAccents(dictQuery.trim().toLowerCase());
      const hits = DICT.filter((d) => {
        const st = wordStatus(d.it);
        if (dictFilter === 'learned' && st === 'new') return false;
        if (dictFilter === 'mastered' && st !== 'mastered') return false;
        if (dictFilter === 'new' && st !== 'new') return false;
        return !q || d.key.includes(q);
      });
      const shown = hits.slice(0, 150);
      list.replaceChildren(...shown.map((d) => {
        const st = wordStatus(d.it); const m = unitMeta(d.unit);
        return h('li', { style: `--u:${m.color}` }, speakBtn(d.it.es),
          h('div', { class: 'dict-main' }, h('div', { lang: 'es' }, h('b', {}, show(d.it.es))), h('div', { class: 'en' }, d.it.en),
            h('div', { class: 'dict-meta' }, h('span', { class: `st st-${st}` }, STATUS_TEXT[st]), h('span', { class: 'note' }, ` · Unit ${d.unit + 1} · ${d.level}`))));
      }));
      status.textContent = hits.length > shown.length ? `Showing ${shown.length} of ${hits.length} matches — type more to narrow it down.` : `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}`;
      if (!hits.length) list.append(h('li', { class: 'dict-empty' }, dictFilter === 'learned' && !counts.learned ? 'No learned words yet — finish a level and they show up here.' : 'No matches. Try a different spelling or the English word.'));
    };
    let t = null;
    const input = h('input', { type: 'search', id: 'dictSearch', class: 'answer-input dict-search', value: dictQuery, placeholder: 'Search in Spanish or English…', autocomplete: 'off', spellcheck: 'false',
      oninput: (e) => { dictQuery = e.target.value; clearTimeout(t); t = setTimeout(draw, 120); } });
    const filter = h('fieldset', { class: 'seg dict-filter' }, h('legend', { class: 'sr-only' }, 'Show'),
      [['all', `All (${DICT.length})`], ['learned', `Learned (${counts.learned})`], ['mastered', `Mastered (${counts.mastered})`], ['new', 'Not learned yet']].map(([v, label]) =>
        h('label', {}, h('input', { type: 'radio', name: 'dictFilter', value: v, checked: dictFilter === v, onchange: () => { dictFilter = v; draw(); } }), label)));
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '🔎'), h('h1', { style: 'margin:0' }, 'Words')),
      h('p', { class: 'note' }, 'Every word and phrase in the course. Accents are optional when you search.'),
      h('label', { for: 'dictSearch', class: 'sr-only' }, 'Search words'), input, filter, status, list)));
    draw();
    input.focus();
  }

  // ---------- Rules of thumb ----------
  const RULES = window.VAMOS_RULES || [];
  const RULE_GROUPS = { words: 'Words', grammar: 'Grammar' };
  let rulesQuery = ''; let rulesFilter = 'all';
  function renderRules() {
    quiz = null;
    setScreen('rulesBtn', renderRules);
    const list = h('div', { class: 'rules-list', id: 'rulesList' });
    const status = h('p', { class: 'note', role: 'status' });
    const draw = () => {
      const q = stripAccents(rulesQuery.trim().toLowerCase());
      const hits = RULES.map((r, i) => [r, i]).sort((a, b) => (a[0].group === 'grammar') - (b[0].group === 'grammar')).filter(([r]) => (rulesFilter === 'all' || r.group === rulesFilter)
        && (!q || stripAccents([r.title, r.rule, r.watch || '', ...r.examples.flat()].join(' ').toLowerCase()).includes(q)));
      list.replaceChildren(...hits.map(([r, i]) => h('details', { class: 'card rule', id: `rule-${i}`, open: q ? true : null },
        h('summary', {}, h('span', { class: 'rule-tag' }, RULE_GROUPS[r.group]), h('span', { class: 'sr-only' }, ': '), h('span', { class: 'rule-title' }, r.title)),
        h('p', { class: 'rule-text' }, r.rule),
        h('ul', { class: 'vocab rule-ex', 'aria-label': 'Examples' }, r.examples.map(([es, en]) =>
          h('li', {}, speakBtn(es), h('div', {}, h('div', { lang: 'es' }, h('b', {}, es)), h('div', { class: 'en' }, en))))),
        r.watch ? h('p', { class: 'rule-watch' }, h('b', {}, 'Watch out: '), r.watch) : null)));
      status.textContent = `${hits.length} ${hits.length === 1 ? 'rule' : 'rules'}`;
      if (!hits.length) list.append(h('p', { class: 'note' }, 'No rules match. Try another word, in Spanish or English.'));
    };
    let t = null;
    const input = h('input', { type: 'search', id: 'rulesSearch', class: 'answer-input dict-search', value: rulesQuery, placeholder: 'Search the rules…', autocomplete: 'off', spellcheck: 'false',
      oninput: (e) => { rulesQuery = e.target.value; clearTimeout(t); t = setTimeout(draw, 120); } });
    const counts = { all: RULES.length, words: RULES.filter((r) => r.group === 'words').length, grammar: RULES.filter((r) => r.group === 'grammar').length };
    const filter = h('fieldset', { class: 'seg dict-filter' }, h('legend', { class: 'sr-only' }, 'Show'),
      [['all', 'All'], ['words', 'Words'], ['grammar', 'Grammar']].map(([v, label]) =>
        h('label', {}, h('input', { type: 'radio', name: 'rulesFilter', value: v, checked: rulesFilter === v, onchange: () => { rulesFilter = v; draw(); } }), `${label} (${counts[v]})`)));
    const setAll = (open) => list.querySelectorAll('details').forEach((d) => { d.open = open; });
    main.replaceChildren(h('div', { class: 'wrap' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '👍'), h('h1', { style: 'margin:0' }, 'Rules of Thumb')),
      h('p', { class: 'note' }, 'Short rules that work most of the time, for words and for grammar. Open a rule to see examples you can listen to, and the usual exception to watch out for.'),
      h('label', { for: 'rulesSearch', class: 'sr-only' }, 'Search the rules'), input, filter,
      h('div', { class: 'story-tools' },
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => setAll(true) }, 'Open all'),
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => setAll(false) }, 'Close all')),
      status, list));
    draw();
    main.focus();
  }

  // ---------- Achievements ----------
  const done = () => LEVELS.filter((l) => stars(l.id) > 0).length;
  // Counters used by the badges; "n" lets locked badges show progress (e.g. 34 / 200).
  const testsPassed = () => LEVELS.filter((l) => l.kind === 'test' && stars(l.id) > 0).length;
  const threeStars = () => LEVELS.filter((l) => stars(l.id) === 3).length;
  const wordsKnown = () => Object.keys(state.srs).length;
  const wordsMastered = () => Object.values(state.srs).filter((r) => r.box >= 5).length;
  const UNIT_COUNT = new Set(LEVELS.map((l) => l.unit)).size;
  const B = (id, icon, name, desc, n, goal) => ({ id, icon, name, desc, n, goal, test: () => n() >= goal });
  const BADGES = [
    B('first', '🌱', 'First steps', 'Finish your first level', done, 1),
    B('ten', '🚶', 'On your way', 'Finish 10 levels', done, 10),
    B('thirty', '🏃', 'Picking up speed', 'Finish 30 levels', done, 30),
    B('half', '⛰️', 'Sixty strong', 'Finish 60 levels', done, 60),
    B('lv100', '💯', 'Century', 'Finish 100 levels', done, 100),
    B('lv250', '🧗', 'Mountain climber', 'Finish 250 levels', done, 250),
    B('all', '🎓', 'Graduate', `Finish all ${LESSON_COUNT} levels`, done, LESSON_COUNT),
    B('unit', '🏆', 'Unit champion', 'Pass a unit test', testsPassed, 1),
    B('units5', '🥇', 'Five units down', 'Pass 5 unit tests', testsPassed, 5),
    B('units25', '🎖️', 'Quarter century', 'Pass 25 unit tests', testsPassed, 25),
    B('unitsAll', '🏰', 'Grand champion', `Pass all ${UNIT_COUNT} unit tests`, testsPassed, UNIT_COUNT),
    B('perfect', '⭐', 'Perfecto', 'Get 3 stars on a level', threeStars, 1),
    B('perfect25', '🌟', 'Perfectionist', 'Get 3 stars on 25 levels', threeStars, 25),
    B('perfect100', '✨', 'Flawless', 'Get 3 stars on 100 levels', threeStars, 100),
    B('streak3', '🔥', 'Warming up', 'Reach a 3-day streak', () => state.stats.bestStreak, 3),
    B('streak7', '📅', 'One full week', 'Reach a 7-day streak', () => state.stats.bestStreak, 7),
    B('streak30', '💪', 'Unstoppable', 'Reach a 30-day streak', () => state.stats.bestStreak, 30),
    B('streak100', '🌋', 'On fire', 'Reach a 100-day streak', () => state.stats.bestStreak, 100),
    B('xp1000', '💎', '1,000 XP', 'Earn 1,000 XP', () => state.xp, 1000),
    B('xp5000', '👑', '5,000 XP', 'Earn 5,000 XP', () => state.xp, 5000),
    B('xp20000', '🪙', '20,000 XP', 'Earn 20,000 XP', () => state.xp, 20000),
    B('words100', '📚', 'Word collector', 'Learn 100 words', wordsKnown, 100),
    B('words500', '🧠', 'Walking dictionary', 'Learn 500 words', wordsKnown, 500),
    B('words1000', '🗃️', 'Word hoarder', 'Learn 1,000 words', wordsKnown, 1000),
    B('master100', '🎯', 'It stuck!', 'Master 100 words', wordsMastered, 100),
    B('review1', '🔁', 'Memory keeper', 'Finish a daily review', () => state.stats.reviews, 1),
    B('review20', '🗝️', 'Never forget', 'Finish 20 daily reviews', () => state.stats.reviews, 20),
    B('gym1', '🏋️', 'Gym rat', 'Finish a Verb Gym workout', () => state.stats.gym, 1),
    B('gym20', '🦾', 'Verb machine', 'Finish 20 Verb Gym workouts', () => state.stats.gym, 20),
    B('reader', '📖', 'Bookworm', 'Read your first story', storiesRead, 1),
    B('reader10', '📚', 'Story lover', 'Read 10 stories', storiesRead, 10),
    B('reader50', '🛋️', 'Curled up reading', 'Read 50 stories', storiesRead, 50),
    B('readerAll', '🏛️', 'Library card', `Read all ${STORIES.length} stories`, storiesRead, STORIES.length),
    B('typist', '⌨️', 'Accent ace', 'Type 100 answers with perfect accents', () => state.stats.perfectTyped || 0, 100),
  ];
  function badgeProgress(b) {
    const cur = Math.max(0, Math.min(b.goal, Math.floor(b.n() || 0)));
    const label = `${cur.toLocaleString()} / ${b.goal.toLocaleString()}`;
    return h('span', { class: 'badge-prog' },
      h('span', { class: 'bar', role: 'progressbar', 'aria-label': `${b.name} progress`, 'aria-valuemin': '0', 'aria-valuemax': String(b.goal), 'aria-valuenow': String(cur), 'aria-valuetext': label },
        h('span', { style: `width:${Math.round((cur / b.goal) * 100)}%` })),
      h('span', { class: 'note' }, label));
  }
  function awardBadges() {
    const fresh = [];
    for (const b of BADGES) if (!state.badges[b.id] && b.test()) { state.badges[b.id] = dayKey(); fresh.push(b); }
    return fresh;
  }

  // ---------- Stats ----------
  // ---------- Activity calendar (last 12 weeks of XP, one square per day) ----------
  function activityCalendar(weeks = 12) {
    const end = new Date(); end.setHours(12, 0, 0, 0);
    const start = new Date(end); start.setDate(end.getDate() - end.getDay() - (weeks - 1) * 7); // a Sunday
    const goal = state.settings.goal || 50;
    const cells = []; let activeDays = 0, total = 0;
    for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const k = dayKey(d); const xp = state.history[k] || 0;
      if (xp > 0) { activeDays++; total += xp; }
      const lvl = xp <= 0 ? 0 : xp < goal / 2 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4;
      const label = `${d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}: ${xp} XP`;
      cells.push(h('span', { class: `day lv${lvl}${k === dayKey() ? ' today' : ''}`, title: label }));
    }
    const days = cells.length;
    return h('section', { class: 'activity', 'aria-labelledby': 'activityH' },
      h('h2', { id: 'activityH' }, 'Last 12 weeks'),
      h('p', { class: 'note', id: 'activitySum' }, activeDays
        ? `You practiced on ${activeDays} of the last ${days} days and earned ${total} XP.`
        : 'Your practice days will fill in here. Each square is one day.'),
      h('div', { class: 'cal', role: 'img', 'aria-labelledby': 'activitySum' }, cells),
      h('div', { class: 'cal-key', 'aria-hidden': 'true' }, 'Less',
        [0, 1, 2, 3, 4].map((n) => h('span', { class: `day lv${n}` })), 'More'));
  }

  function renderStatsPage() {
    quiz = null;
    setScreen('statsBtn', renderStatsPage);
    const learned = Object.keys(state.srs).length;
    const mastered = Object.values(state.srs).filter((r) => r.box >= 5).length;
    const acc = state.stats.questions ? Math.round((state.stats.correct / state.stats.questions) * 100) : 0;
    const starTotal = LEVELS.reduce((n, l) => n + stars(l.id), 0);
    const earned = BADGES.filter((b) => state.badges[b.id]).length;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card stats-page rise' },
      h('h1', {}, 'Your stats'),
      h('div', { class: 'result-grid' },
        h('div', {}, h('b', {}, state.xp), 'total XP'),
        h('div', {}, h('b', {}, `${done()} / ${LESSON_COUNT}`), 'levels done'),
        h('div', {}, h('b', {}, `${starTotal} / ${LESSON_COUNT * 3}`), 'stars'),
        h('div', {}, h('b', {}, streakNow()), 'day streak'),
        h('div', {}, h('b', {}, state.stats.bestStreak), 'best streak'),
        h('div', {}, h('b', {}, learned), 'words learned'),
        h('div', {}, h('b', {}, mastered), 'words mastered'),
        h('div', {}, h('b', {}, `${acc}%`), 'accuracy'),
        h('div', {}, h('b', {}, dueItems().length), 'due for review'),
        h('div', {}, h('b', {}, `${storiesRead()} / ${STORIES.length}`), 'stories read')),
      h('p', { class: 'note' }, '"Mastered" means you have remembered it in reviews for a month or more.'),
      activityCalendar(),
      h('h2', {}, `Badges (${earned} / ${BADGES.length})`),
      h('ul', { class: 'badges' }, BADGES.map((b) => {
        const got = state.badges[b.id];
        return h('li', { class: got ? 'got' : 'locked' },
          h('span', { class: 'badge-icon', 'aria-hidden': 'true' }, got ? b.icon : '🔒'),
          h('span', { class: 'badge-text' }, h('b', {}, b.name), h('br'), h('span', { class: 'note' }, b.desc + (got ? ` — earned ${got}` : '')),
            got ? null : badgeProgress(b)));
      })),
      h('div', { class: 'controls' }, h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Back')))));
    main.focus();
  }

  // ---------- Settings ----------
  function fillVoiceSelect() {
    const sel = $('#setVoice');
    sel.replaceChildren(h('option', { value: '' }, 'Built-in recorded voice (Mexican Spanish)'), ...voices.map((v) => h('option', { value: v.name }, `${/Windows/.test(navigator.userAgent) ? 'Windows: ' : ''}${v.name} (${v.lang})`)));
    sel.value = systemVoice() ? state.settings.voice : '';
    $('#voiceBox').hidden = !hasVoice();
    $('#noVoice').hidden = hasVoice();
  }
  // ---------- Reset one unit (Danger zone) ----------
  const unitProgress = (ui) => {
    const lv = LEVELS.filter((l) => l.unit === ui);
    const si = STORIES.findIndex((st) => st.unit === ui + 1);
    const words = new Set(lv.flatMap((l) => l.items.map((it) => it.es)));
    const learned = [...words].filter((w) => state.srs[w] || state.words[w]).length;
    return { lv, si, words, done: lv.filter((l) => stars(l.id) > 0).length, learned, story: si >= 0 && !!(state.stories || {})[si] };
  };
  function resetUnitInfo() {
    const ui = Number($('#resetUnitSel').value); const p = unitProgress(ui);
    $('#resetUnitInfo').textContent = `Unit ${ui + 1}: ${p.done} of ${p.lv.length} levels done, ${p.learned} words practiced, story ${p.story ? 'read' : 'not read'}.`;
  }
  function fillResetUnit() {
    const sel = $('#resetUnitSel'); const keep = sel.value;
    sel.replaceChildren(...UNITS.map((u, ui) => h('option', { value: String(ui) }, `Unit ${ui + 1} — ${u.title}`)));
    if (keep) sel.value = keep;
    resetUnitInfo();
  }
  function resetUnit(ui) {
    const p = unitProgress(ui);
    for (const l of p.lv) delete state.levels[l.id];
    for (const w of p.words) { delete state.srs[w]; delete state.words[w]; }
    if (p.si >= 0 && state.stories) delete state.stories[p.si];
    if (state.testedOut) delete state.testedOut[ui];
    save();
  }
  function openSettings() {
    const s = state.settings;
    $('#setSound').checked = s.sound; $('#setUnlock').checked = s.unlockAll;
    $('#setGoal').value = String(s.goal); $('#setRate').value = String(s.rate);
    $('#rateVal').textContent = `${s.rate}×`;
    document.querySelectorAll('input[name="theme"]').forEach((r) => { r.checked = r.value === (s.theme || 'dark'); });
    fillVoiceSelect();
    fillResetUnit();
    $('#settings').showModal();
  }
  function wireSettings() {
    const s = () => state.settings;
    $('#setSound').addEventListener('change', (e) => { s().sound = e.target.checked; save(); });
    document.querySelectorAll('input[name="theme"]').forEach((r) => r.addEventListener('change', () => { s().theme = r.value; applyTheme(); save(); }));
    $('#setUnlock').addEventListener('change', (e) => { s().unlockAll = e.target.checked; save(); });
    $('#setGoal').addEventListener('change', (e) => { s().goal = Number(e.target.value); save(); });
    $('#setVoice').addEventListener('change', (e) => { s().voice = e.target.value; save(); });
    $('#setRate').addEventListener('input', (e) => { s().rate = Number(e.target.value); $('#rateVal').textContent = `${s().rate}×`; save(); });
    $('#testVoice').addEventListener('click', () => speak('¿cómo estás?'));
    $('#resetUnitSel').addEventListener('change', resetUnitInfo);
    $('#resetUnitBtn').addEventListener('click', () => {
      const ui = Number($('#resetUnitSel').value);
      if (!confirm(`Reset Unit ${ui + 1} (${UNITS[ui].title})? Its stars, word practice and story score will be erased. Your XP, streak and badges stay. This cannot be undone.`)) return;
      resetUnit(ui); resetUnitInfo(); announce(`Unit ${ui + 1} has been reset.`);
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!confirm('Erase ALL progress, XP and streak? This cannot be undone.')) return;
      const keep = state.settings;
      state = structuredClone(DEFAULT); state.settings = keep; save();
      $('#settings').close();
    });
    $('#settings').addEventListener('close', () => { if (!inLesson()) (redraw || renderHome)(); });
  }

  // ---------- Keyboard ----------
  document.addEventListener('keydown', (e) => {
    if (!inLesson() || $('#settings').open) return;
    const q = quiz.questions[quiz.i];
    const typing = e.target.tagName === 'INPUT';
    if (e.key === 'Enter' && !typing && e.target.tagName !== 'BUTTON') { e.preventDefault(); quiz.answered ? next() : check(); return; }
    if (e.key === 'Enter' && e.target.tagName === 'BUTTON' && !quiz.answered && q.options && e.target.classList.contains('opt') && ui.selected != null
        && e.target.getAttribute('aria-pressed') === 'true') { e.preventDefault(); check(); return; }
    if (typing) return;
    if (q && q.options && !quiz.answered && /^[1-4]$/.test(e.key)) {
      const btn = document.querySelector(`#qcard .options .opt[data-idx="${Number(e.key) - 1}"]`);
      if (btn) { selectOption(Number(e.key) - 1, btn); btn.focus(); }
    }
    if (q && q.type === 'listen' && e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); speak(q.item.es); }
  });

  // ---------- Boot ----------
  async function boot() {
    const saved = await window.vamos.load();
    if (saved) {
      state = Object.assign(structuredClone(DEFAULT), saved);
      state.settings = Object.assign({}, DEFAULT.settings, saved.settings || {});
      state.stats = Object.assign({}, DEFAULT.stats, saved.stats || {});
      if (!saved.history && state.daily.date) state.history = { [state.daily.date]: state.daily.xp };
      // Upgrading from v0.1: seed the memory bank with words already answered correctly.
      if (!saved.srs) for (const [k, w] of Object.entries(state.words)) if (w.r > 0 && ITEM_BY_ES.has(k)) state.srs[k] = { box: 1, due: dayKey() };
    }
    applyTheme();
    $('#homeBtn').addEventListener('click', () => { if (!inLesson() || confirm('Leave this lesson? Your progress in it will be lost.')) renderHome(); });
    $('#practiceBtn').addEventListener('click', () => { if (!inLesson() || confirm('Leave this lesson? Your progress in it will be lost.')) startPractice(); });
    $('#settingsBtn').addEventListener('click', openSettings);
    const leave = (fn) => () => { if (!inLesson() || confirm('Leave this lesson? Your progress in it will be lost.')) fn(); };
    $('#reviewBtn').addEventListener('click', leave(startReview));
    $('#gymBtn').addEventListener('click', leave(renderGym));
    $('#statsBtn').addEventListener('click', leave(renderStatsPage));
    $('#storiesBtn').addEventListener('click', leave(renderStories));
    $('#wordsBtn').addEventListener('click', leave(renderWords));
    $('#rulesBtn').addEventListener('click', leave(renderRules));
    wireSettings();
    if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); }
    renderHome();
  }

  // Test hooks for the automated smoke test only.
  if (new URLSearchParams(location.search).get('smoke') === '1') {
    window.__vamos = { UNITS, RULES, renderRules, speakSeq, stopSpeech, openTestOut, startTestOut, isUnlocked,
      AUDIO, canSay, applyTheme, wordOfDay, activityCalendar, renderWords, renderFlashcards, confettiForTest: () => confetti(), renderQuestionForTest: () => renderQuestion(), LEVELS, BADGES, STORIES, renderStories, openStory, startStoryQuiz, startReview, renderGym, startGym, renderStatsPage, dueItems, get state() { return state; }, get quiz() { return quiz; }, openLevel, startQuiz, renderHome,
      // Answer the current question correctly (or wrongly), then press Continue.
      answer(correct) {
        const q = quiz.questions[quiz.i];
        if (q.type === 'match') {
          for (const it of q.items) {
            const btns = [...document.querySelectorAll('.match .opt:not(.done)')];
            const l = btns.find((b) => b.textContent === show(it.es)); const r = btns.find((b) => b.textContent === it.en && b !== l);
            l.click(); r.click();
          }
        } else if (q.options) {
          const target = q.answer || q.item;
          const idx = correct ? q.options.indexOf(target) : q.options.findIndex((o) => o !== target);
          document.querySelector(`#qcard .opt[data-idx="${idx}"]`).click(); check();
        } else if (q.type === 'type') {
          $('#answer').value = correct ? show(q.item.es) : 'xyz'; check();
        } else if (q.type === 'build') {
          const words = show(q.item.es).replace(/[¿?¡!.,]/g, '').split(/\s+/);
          const bank = () => [...document.querySelectorAll('#bank .word')];
          if (correct) words.forEach((w) => bank().find((b) => b.textContent === w).click()); else bank()[0].click();
          check();
        }
        return q.type;
      },
      next,
    };
  }
  boot();
})();
