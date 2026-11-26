# Vamos — learn Spanish

A desktop app (Electron) for learning Spanish, level by level.

- **20 units, 120 levels** (100 lessons + a unit test closing each unit), 917 words and phrases — from "hola" to commands, por/para, pronouns, the perfect tenses, health, money, faith, and storytelling.
- Each level opens with a grammar tip and the word list, then ~10 questions mixing: pick the meaning, pick the Spanish, **type it** (accent buttons included), **build the sentence** from a word bank, **match pairs**, and **listening** (when a Spanish voice is installed).
- Missed words come back at the end of the lesson. 3 stars for 95%+, pass at 60% (unit tests: 80%). Passing unlocks the next level.
- **Daily Review** — spaced repetition: every word you get right comes back after 1, 3, 7, 14, 30… days so it sticks.
- **Stories** — 20 short reading stories, one per unit, with line-by-line English on demand and 3 comprehension questions each.
- **Verb Gym** — conjugation drills for 42 verbs in 5 tenses (accents count).
- **Weak words** practice, XP, daily goal, day streak, **24 badges** and a **Stats** page.
- Progress is saved on this PC only (`%APPDATA%\vamos\progress.json`). No accounts, no internet.
- Keyboard friendly: 1–4 picks an answer, Enter checks/continues.

## Run it
Double-click **`Start Vamos.cmd`**, or run `npm start`.

## Hear the Spanish
Listening questions need a Spanish voice in Windows: Settings → Time & language → Speech → Add voices → "Español (México)" or "Español (España)". Restart Vamos afterwards.

## For developers
- `npm run validate` — checks the course content in `src/levels.js`.
- `npm run smoke` — plays through levels in a hidden window, saves screenshots to `out/`.
- `npm run dist` — builds a Windows installer into `dist/`.
- Add content by adding levels to `src/levels.js` (`[Spanish, English]` pairs; `/` separates accepted Spanish alternatives).
