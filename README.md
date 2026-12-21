[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/lcs19920516/night-harbor/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/lcs19920516/night-harbor/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# Night Harbor — Seaplane Delivery

A complete, self-contained HTML5 Canvas flight game. You fly a seaplane on a night delivery sortie over island harbors: thread glowing harbor rings for combo points, drop cargo crates onto lit docks, dodge rocky islets, and manage fuel and hull until the sortie ends.

Built for the make.fun bounty **"Make the best flight game"**.

**No dependencies, no build step, fully offline.** Everything (art, sound, logic) lives in one `game/index.html`.

![Menu](screenshots/01-menu.jpg)
![Gameplay](screenshots/02-gameplay.jpg)

## How to play

| Input | Action |
|---|---|
| Mouse move | Steer the seaplane |
| Arrow keys / WASD | Steer the seaplane |
| Hold Shift | Throttle boost (burns fuel faster) |
| Space | Drop a cargo crate |
| Enter / Space | Start / restart |
| Touch drag | Steer (mobile bonus) |

- Fly through **harbor rings**: +150 points, consecutive rings build a combo (+50 each step). An arrow guides you to off-screen rings.
- Drop **cargo** over a lit **DROP ZONE** dock: +400 points and +2 crates back.
- Hit a **rocky islet**: lose 1 of 3 hull hearts, brief invulnerability, combo resets.
- **Fuel** drains constantly and faster on boost; empty tanks end the sortie. Best score is saved in `localStorage`.
- The HUD shows lit instruments: **altitude, airspeed, heading** (with compass strip) and fuel.

Sound effects are synthesized live with the WebAudio API — no audio files.

## Run it

```
node main.ts        # stages game/ + screenshots/ and writes dossier.json
node serve.ts       # then visit http://localhost:8080
```

Or just open `game/index.html` in a desktop browser — it plays fully offline.

## Tech

- Single-file HTML5 Canvas 2D with a hand-rolled perspective projection (rings, islets, docks, islands, water runway lights).
- Night scene: star field, moon glitter on the sea, island silhouettes with town lights and rotating lighthouse beams, perspective wave lines.
- Chase view with the seaplane in frame: banking, floats, prop blur, navigation lights, spray wake.
- RequestAnimationFrame loop with delta-time physics; WebAudio-synthesized SFX; no external assets or network calls.

## Files

- `game/index.html` — the entire game
- `main.ts` — Node 22 entry point: stages the game and writes `dossier.json` via `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — make.fun kit library, unchanged
- `screenshots/` — gameplay screenshots (menu + live gameplay)
- `.makefun/owner.json` — make.fun owner wallet
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
