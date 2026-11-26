# Vamos — learn Spanish

A desktop app (Electron) for learning Spanish, level by level.

- **12 units, 72 levels** (60 lessons + a unit test closing each unit), 563 words and phrases — from "hola" to the subjunctive and sayings.
- Each level opens with a grammar tip and the word list, then ~10 questions mixing: pick the meaning, pick the Spanish, **type it** (accent buttons included), **build the sentence** from a word bank, **match pairs**, and **listening** (when a Spanish voice is installed).
- Missed words come back at the end of the lesson. 3 stars for 95%+, pass at 60% (unit tests: 80%). Passing unlocks the next level.
- XP, daily goal, day streak, and **Practice weak words** (drills the words you miss most).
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
