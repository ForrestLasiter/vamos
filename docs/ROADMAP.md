# Vamos roadmap

## v0.1.0 — done (2026-11-25)
12 units / 72 levels, 6 question types, stars, XP, streak, daily goal, practice weak words, settings, Windows installer.

## v0.2.0 — done (2026-11-25)
1. **Accessibility (WCAG 2.1 AA)** — measured contrast, right/wrong never shown by color alone, progress bars announce text, lighter control borders.
2. **Polish** — real app icon; window remembers its size and position.
3. **More levels: Units 13–20** (+40 lessons, +8 unit tests → 120 levels)
   - 13 Commands (tú / usted commands)
   - 14 Ser vs. estar, por vs. para
   - 15 Pronouns (me/te/lo/la/le, "dámelo")
   - 16 Right now & lately (present progressive, present perfect)
   - 17 Doctor & health
   - 18 Money & work life
   - 19 Holidays, culture & faith
   - 20 Storytelling (mixing past tenses, "había", "llevaba")
4. **Daily Review** — spaced repetition: every word you have learned comes back on a schedule (1, 3, 7, 14, 30 days…).
5. **Verb Gym** — conjugation drills: pick a tense, get "hablar · nosotros · preterite → ?".
6. **Achievements + Stats page** — badges (first level, 7-day streak, 1,000 XP, every unit…), words learned, accuracy, best streak.
7. Test everything, bump to 0.2.0, rebuild installer.

## v0.3.0 — done (2026-11-26)
- Private GitHub backup: ForrestLasiter/vamos.
- **Stories**: 20 reading stories (one per unit, unlocked by finishing a level in that unit), English per line or all at once, read-aloud when a Spanish voice exists, 3 questions each, 3 new badges.

## v0.4.0 — done (2026-11-26)
- **Recorded audio**: 1,078 clips (3.6 MB, Opus) made offline with Piper TTS, voice es_MX-claude-high (Apache-2.0). Listening works with no Windows voice; a Windows voice is optional in Settings. Story "Read it to me" plays line by line.

## v0.5.0 — done (2026-11-26)
- **Visual redesign** ("Spanish evening"): glowing navy background, per-unit colors and icons, level path with round nodes, greeting by time of day, daily-goal ring, chunky game-style buttons, combo counter, shake on wrong answers, star pop-in, XP count-up, confetti on perfect scores. All motion respects Windows "reduce motion"; theme contrast checked by scripts/contrast.js.

## v0.6.0 — done (2026-11-26)
- Light theme + "Match Windows" (no flash on start), both themes AA-checked.
- Settings reorganized into Look / Sound & voice / Learning / Danger zone.
- Top bar marks the current screen (aria-current); Settings returns you to the screen you were on.
- "Unit complete!" banner + confetti after passing a unit test; ✓ Complete chip on finished units.
- Friendlier empty states for Review and Weak words.

## v0.7.0 — done (2026-11-26)
- **Units 21–30** (+60 levels → 180): comparisons, relationships, chores & fixes, cooking, planet Earth, on the road, phones & internet, advice & feelings (subjunctive), what-if (conditionals), street Spanish.
- **10 more stories** (30 total), **531 more recordings** (1,609 clips, 5.6 MB).
- **Unit jump bar** on the home screen; validator now rejects a word repeated across levels.

## v0.8.0 — done (2026-11-26)
- **Units 31–40** (+60 levels → 240): school, numbers & math, countries, the senses, community & news, sports & fitness, clothes & style, at church, speaking your mind, grammar power-ups (se, se me, que/quien/donde, lo que, passive).
- **10 more stories** (40), **535 more recordings** (2,144 clips, 7.6 MB).
- **Fill-in-the-blank** exercise for sentences.
- Content files listed once (index.html); validator checks every unit has an icon.

## v0.9.0 — done (2026-11-26)
- **Units 41–50** (+60 levels → 300): pets & animals, paperwork, more food, making plans, hobbies, staying healthy, moving house, at work, more travel, storytelling pro.
- **10 more stories** (50), **538 more recordings** (2,682 clips, 9.8 MB).
- **Words** page: searchable dictionary with learned / mastered filters. "Weak words" renamed "Practice".

## v0.10.0 — done (2026-11-26)
- **Units 51–60** (+60 levels → 360): kids & family, celebrations (Día de Muertos, Posadas, quinceañeras), space & science, character, proverbs, household shopping, customer service, the hospital, verbs + prepositions, tricky words (false friends, el/la, accents).
- **10 more stories** (60), **537 more recordings** (3,219 clips, 12 MB).
- **Flashcards** on every level preview (flip with click/Space, arrows, shuffle, English-first).

## v0.11.0 — done (2026-11-26)
- **Units 61–70** (+60 levels → 420): music & culture, law & safety, plants & gardens, conversation skills, verbs like gustar, diminutives & nicknames, quantities, money talk, moods & changes, describing things.
- **10 more stories** (70), **532 more recordings** (3,751 clips, 14 MB).
- Collapsible unit cards (current/in-progress open), jump bar opens its unit.
- 💡 Hint button on typing questions (one letter per click, half XP).
- Validator rejects duplicate unit icons.

## v0.12.0 — done (2026-11-26)
- **Units 71–80** (+70 levels → 490): farm & ranch, tools & building, computers, emergencies, the great outdoors, cars & mechanics, history, government & voting, idioms with tener/dar/hacer, running errands.
- **10 more stories** (80), **602 more recordings** (4,353 clips, 16.5 MB).
- 📅 Palabra del día — a word of the day on the home screen (same word all day, new one tomorrow).

## v0.13.0 — done (2026-11-26)
- **Units 81–90** (+70 levels → 560): art & museums, at the salon, books & reading, TV & movies, the ocean, bugs & small creatures, sleep & dreams, wishes & regrets, linking ideas, Bible stories.
- **10 more stories** (90), 611 more recordings (4,964 clips, 19 MB).
- 📆 Activity calendar on the Stats page (last 12 weeks, one square per day, shaded by XP vs. your daily goal).

## v0.14.0 — done (2026-11-27)
- **Units 91–100** (+70 levels → 630): gestures & movement, the neighborhood, life events, mistakes & apologies, polite requests, geography, shapes & materials, the many uses of "se", having guests over, everyday expressions.
- **10 more stories** (100), 651 more recordings (5,615 clips, 21.7 MB).
- 🏅 10 new long-term badges (34 total), and locked badges show a progress bar (e.g. "34 / 100").

## v0.14.1 — done (2026-11-27)
- Settings → Danger zone: **Reset one unit** (pick a unit by number; clears its stars, word practice and story score; XP, streak and badges stay).

## v0.15.0 — done (2026-11-27)
- **Units 101–110** (+70 levels → 700): birds, legends & superstitions, preterite vs. imperfect, at the bank, breakfast & coffee, regions of Mexico, babies & toddlers, volunteering, commands with pronouns, prayer & worship.
- **10 more stories** (110), 643 more recordings (6,258 clips, 24.6 MB).
- ⏩ **Test out**: locked units have a Test out button; pass that unit's test (80%) and every level up to it opens. Progress is kept; Reset one unit also clears a test-out.

## v0.16.0 — done (2026-11-27)
- **Units 111–120** (+70 levels → 770): weather & forecasts, camping, doubt & possibility (subjunctive), guessing & probability (future/conditional of probability), mail & shipping, bills & utilities, Mexican cooking, growing older, "how long?" (hace/llevar/desde/tardar), parables of Jesus.
- **10 more stories** (120), 619 more recordings (6,877 clips, 27.6 MB).
- 🔊 **Read it to me** now lights up each story line as it is read, the button turns into Stop, and leaving the story stops the reading.

## v0.16.1 — done (2026-11-27)
- Full check of the app: new `npm run audit` plays every level (770) and story (120) with right, wrong and accent-less answers, plus practice, review, Verb Gym, words, stats, settings, themes and test-out. All clean (5 runs).
- Fix: clips now share one audio player. Making a new player per clip hit Chromium's player limit in a long session, after which sound stopped. A clip that fails to load no longer stalls "Read it to me".
- Test windows are always muted.

## Later ideas
- Speaking practice (microphone).
- In-app updater — deferred (2026-11-26) until the app is finished. The code repo is private, so updates will need a public releases-only repo or another host; decide then.

## v0.17.0 — done (2026-11-29)
- **1,000 levels**: units 121–153 (levels13–15.js, 197 lessons, 1,681 phrases) and stories 121–153 (stories12.js).
- **No repeats**: the cross-level check now ignores capitals and punctuation; 25 near-repeats in older units were replaced.
- **Rules of Thumb** (src/rules.js): 18 word rules + 20 grammar rules with recorded examples, search and Words/Grammar filter. Validator checks their shape and audio.

## v0.18.0 — done (2026-11-29)
- Rules of Thumb: 27 more (12 words, 15 grammar), now 65: al/del, days with el, -ería/-ero, buen/gran, muy vs. mucho, r vs. rr, saber vs. conocer, pedir vs. preguntar, acabar de, reflexive routines, hay, si clauses, polite conditional, ya/todavía and more. Word rules list before grammar.
