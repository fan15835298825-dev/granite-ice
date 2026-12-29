# Granite & Ice

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/fan15835298825-dev/granite-ice/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/fan15835298825-dev/granite-ice/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

An original, complete curling game in one static HTML file: aim with a curling
path preview, charge and deliver, add spin, sweep the stone farther and
straighter, and out-score an AI opponent over 4 ends with hammer rotation,
guards, takeouts and draws. No build step, no network requests, no external
assets; sound is synthesised with Web Audio.

## Run it

Open `game/index.html` in a desktop browser, or serve the folder with any
static file server. It plays fully offline.

To produce the make.fun hand-in output locally (Node 22.18 or later):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## How to play

- You throw Red, the AI throws Yellow. A match is 4 ends, 4 stones per team
  per end, thrown alternately; the hammer team throws last.
- Aim with the mouse (the dotted line previews the curling path), hold the
  mouse button or Space to charge power, release to deliver. About 30% power
  is draw weight; about 70%+ is takeout weight.
- `Q` / `E` / `W` or the on-screen buttons set counter-clockwise, clockwise,
  or no spin. Spin bends the stone sideways, most strongly as it slows.
- While your stone slides, hold `S`, the mouse button, or the Sweep button:
  sweeping reduces friction and curl and leaves a visible brush trail.
- Only the team closest to the button scores, one point per stone beating the
  opponent's best. The scoring team gives up the hammer; a blank end keeps
  it. A tie after 4 ends goes to an extra end. `R` restarts.

---

<sub>Entered on [make.fun](https://make.fun/?ref=rapid-ibis-19-1221&utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
