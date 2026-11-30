# Vamos — learn Spanish

An app for learning Spanish, level by level.

**[▶ Use it in your browser](https://forrestlasiter.github.io/vamos/)** · **[⬇ Download for Windows](https://github.com/ForrestLasiter/vamos/releases/latest)**

| Home | Lesson |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Lesson](docs/screenshots/lesson.png) |
| ![Level preview](docs/screenshots/level.png) | ![Results](docs/screenshots/results.png) |
| ![Light theme](docs/screenshots/home-light.png) | ![Words](docs/screenshots/words.png) |

- **153 units, 1,000 levels** (847 lessons + a unit test closing each unit), 7,598 words and phrases, and no phrase is taught twice — from "hola" to commands, por/para, pronouns, the perfect tenses, health, money, faith, storytelling, comparisons, relationships, cooking, driving, tech, the subjunctive, "if" sentences, street slang, school, numbers, countries, the senses, community, sports, clothes, church, opinions, "se" / relative clauses, pets, paperwork, food, plans, hobbies, health, moving, work, travel, advanced storytelling, kids & family, celebrations, space & science, values, proverbs, household shopping, customer service, the hospital, verbs + prepositions, false friends, music & culture, law & safety, plants, conversation skills, verbs like gustar, diminutives & nicknames, quantities, money talk, moods, describing things, farm & ranch, tools & building, computers, emergencies, the outdoors, cars & mechanics, history, government & voting, idioms with tener/dar/hacer, running errands, art & museums, the salon, books, TV & movies, the ocean, bugs, sleep & dreams, wishes & regrets (ojalá, "would have"), linking words, Bible stories, gestures & movement, the neighborhood, life events, mistakes & apologies, polite requests, geography, shapes & materials, the many uses of "se", having guests over, everyday expressions, birds, legends & superstitions, preterite vs. imperfect, the bank, breakfast & coffee, regions of Mexico, babies & toddlers, volunteering, commands with pronouns, prayer & worship, weather & forecasts, camping, doubt & possibility, guessing & probability, mail & shipping, bills & utilities, Mexican cooking, growing older, "how long?" (hace, llevar, desde), the parables of Jesus, job interviews, renting, insurance, fast food, buses and trains, reported speech, the dentist and eye doctor, starting a business, safety at work, cleaning jobs, wild animals, soccer, social media, funerals and comfort, psalms and verses, por vs. para, the pharmacy, the driver's license, working with a crew, restaurant work, yard work, phone calls, dates and addresses, credit and budgets, the life of Jesus, compliments, -ito and -ón, Spain vs. Latin America, the hotel, a mission trip, Sunday school, arguing and making up, and cognates and false friends.
- Each level opens with a grammar tip and the word list, then ~10 questions mixing: pick the meaning, pick the Spanish, **type it** (accent buttons and letter-by-letter hints), **build the sentence** from a word bank, **fill in the blank**, **match pairs**, and **listening** (when a Spanish voice is installed).
- Missed words come back at the end of the lesson. 3 stars for 95%+, pass at 60% (unit tests: 80%). Passing unlocks the next level. Already know some Spanish? **Test out** of any locked unit by passing its test, and everything up to it opens.
- **Flashcards** for every level (flip, shuffle, English-first).
- **Palabra del día** — a word of the day on the home screen, with its recording.
- **Words** — search every word and phrase (Spanish or English, accents optional) and see what you've learned or mastered.
- **Daily Review** — spaced repetition: every word you get right comes back after 1, 3, 7, 14, 30… days so it sticks.
- **Rules of Thumb** — 38 short rules for words and grammar (gender, plurals, accents, ser vs. estar, por vs. para, gustar, the subjunctive…), each with recorded examples and the usual exception to watch out for. Searchable, filter by Words or Grammar.
- **Stories** — 153 short reading stories, one per unit, with line-by-line English on demand and 3 comprehension questions each. "Read it to me" plays the whole story and lights up each line as it is read.
- **Verb Gym** — conjugation drills for 42 verbs in 5 tenses (accents count).
- **Weak words** practice, XP, daily goal, day streak, **34 badges** (locked ones show how close you are) and a **Stats** page with a 12-week activity calendar.
- No accounts. The Windows app saves progress on that PC (`%APPDATA%\vamos\progress.json`) and works with no internet. The web version (phones too) saves progress in that browser on that device.
- **Dark, light, or match-Windows theme** (Settings → Look).
- Keyboard friendly: 1–4 picks an answer, Enter checks/continues.

## Run it
- **Web:** open https://forrestlasiter.github.io/vamos/ — updated automatically from `src/` on every push to `main`.
- **Windows:** install `Vamos-Setup-<version>.exe` from [Releases](https://github.com/ForrestLasiter/vamos/releases/latest).
- **From source:** double-click **`Start Vamos.cmd`**, or run `npm start`.

## Hear the Spanish
Every word, phrase and story line has a built-in recording (a Mexican-Spanish voice), so listening questions and the 🔊 buttons work out of the box — no setup. If you install a Windows Spanish voice (Settings → Time & language → Speech → Add voices), you can switch to it in Vamos → Settings.

## For developers
- `npm run validate` — checks the course content, verb tables, recorded-audio coverage and theme contrast (WCAG AA).
- `npm run smoke` — plays through levels in a hidden window, saves screenshots to `out/`.
- `npm run dist` — builds a Windows installer into `dist/`.
- `node scripts/make-audio.js` — records any new words/story lines (needs Piper + the `es_MX-claude-high` voice in `../vamos-tools`, and ffmpeg). `npm run validate` fails if a line has no recording.
- Add content by adding levels to `src/levels.js` (`[Spanish, English]` pairs; `/` separates accepted Spanish alternatives).
