# point-and-click-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mustap1/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mustap1/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Last Lighthouse** — a complete original point-and-click adventure. You are Wren, the lighthouse keeper's apprentice, on the night the great lamp goes out. Talk to old Bram, read his logbook, unlock the oil cupboard with your brass key, crack the iron strongbox with the year the lamp was first lit, oil the lamp and strike the flint — before the ship Meridian reaches the rocks.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step, no network requests — the game is plain static files under `game/`, all art drawn in code on canvas, all sound synthesized with WebAudio.

## How it plays

- Click the room to explore: the round window, the great lamp, the cupboard, the logbook, the strongbox, Bram, the stairs.
- Click an inventory item, then click the room to use it there. The puzzles follow the story: the key opens the cupboard, the logbook gives the strongbox code (1897), oil goes in the lamp, and only then does the flint light it.
- Bram remembers what you did — his advice changes as you make progress.
- Win by lighting the lamp; the ending shows how long the light took to come back.

---

<sub>Entered on [make.fun](https://make.fun/?ref=muser&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
