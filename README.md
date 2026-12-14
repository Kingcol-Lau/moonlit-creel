# moonlit-creel

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Kingcol-Lau/moonlit-creel/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Kingcol-Lau/moonlit-creel/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Moonlit Creel is a complete, original fishing game that plays offline in a
desktop browser. One dusk at Gullmere Lake, twelve casts: pick the Reed
Shallows, the Sunken Pier or the Deep Channel, charge your cast into the sweet
water, read the bobber through the nibbles, strike on the bite, then work the
fish in against its telegraphed runs without snapping the line or letting it go
slack. The moon drags the sweet water sideways every cast — read the tide or fish
empty water. 24 species from Pebble Minnow to the Eclipse Koi, five rarity
tiers, a creel log that counts every catch, and a tackle shop between casts —
8 tackle from glow lures to a tide compass and moonstone, all bought with
the day's fish. Keys 1–3 choose a spot, hold and release SPACE (or the
mouse) to cast and reel, S opens the shop, M mutes, R restarts, and `?seed=N`
makes the day reproducible.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
# or just open game/index.html in a browser — no network, no build step
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: writes out/dossier.json
```

MIT license. The screenshots in `screenshots/` are real renders of the game,
taken in headless Chrome at the poses listed in `shots.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
