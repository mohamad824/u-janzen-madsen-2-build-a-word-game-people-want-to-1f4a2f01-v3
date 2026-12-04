# u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-v3

[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mohamad824/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-v3/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mohamad824/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-v3/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## Chromaword — Spell It Into Color

Chromaword is a word game about painting with language. Every scene begins as a gray, unfinished painting. Each gray region hides a word: pick a region, read its clue category, and spell the word from the letter bank. Spell it right and the region bursts into saturated color with a sparkle — the lantern lights, the tide rolls in, the owl blinks amber.

The twist is the **word chain**. A correct word's last letter becomes the chain letter. If your next correct word starts with that letter, your multiplier climbs (×2, ×3, up to ×5) and you earn ink back. A word that breaks the chain resets the multiplier to ×1. Because you choose the order in which you paint regions, planning a chain path across a scene is the core strategy — every scene is built so a chain of at least four regions exists.

**Ink** is your budget. Each scene starts with 100 ink. Wrong guesses cost 8 ink and return the letters that do not belong in the word at all. Hints cost ink too: reveal the first letter (10), reveal the vowels (15), or buy a detailed clue (5). Run dry and you can refill ink for 150 points — or restart the scene. Words score 50 + 10 per letter, multiplied by your chain, and finishing a scene adds an ink bonus of ink × 2. Stars follow the ink you have left: 3 stars at 55+, 2 at 30+, otherwise 1.

There are **20 scenes** across five chapters — Harbor, Forest, Market, Observatory, and Festival — with 121 paintable regions and answer words in total. Scenes unlock in order, can be replayed for better stars, and every finished painting hangs in your **gallery** with your totals: scenes completed, words painted, best chain, accuracy, and stars. Finish all twenty and the game ends with a grand exhibition of your work.

Everything is original and self-contained: hand-authored inline SVG scenes, synthesized WebAudio sounds (paint chimes that rise with your multiplier), full keyboard and mouse play, and progress saved in localStorage. No external images, fonts, or network calls.

## Run it

Open `game/index.html` in desktop Chrome (double-click the file, or serve the folder with any static file server). The game runs entirely from the local files.

To rebuild the submission dossier:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/chromaword-output node main.ts
```

This copies `game/` and `screenshots/` into the output directory and writes `dossier.json` there. Running it twice produces a byte-identical dossier.

---

Entered on [make.fun](https://make.fun) for the "Build a Word Game People Want to Play" bounty.
