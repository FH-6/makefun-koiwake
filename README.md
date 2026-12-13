# Koiwake — A Shiba’s Fishing Day

[![Competition](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![Rank](https://make.fun/badge/best-fishing-game-20261213-1200/FH-6/makefun-koiwake/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![Reward](https://make.fun/badge/best-fishing-game-20261213-1200/FH-6/makefun-koiwake/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

![A Shiba landing an Ember Koi at Petal Pier](screenshots/1-cover.png)

Fish under falling petals, follow the sun to Cedar Falls, and try for the legendary Crown Koi at Moon Gate. The lake, angler and twelve fish are drawn in Canvas 2D. Web Audio synthesizes each cast, splash and chime. No external assets or build step.

## Play

Run `python3 -m http.server 8080 --directory game` from the repository and open `http://localhost:8080/` in Chrome. On phones, landscape gives the largest view.

1. Change spots with **A/D** or **←/→**. Pick **1** rice, **2** worm or **3** fly. Select even an unknown entry in the log to learn its preferred depth, time and bait.
2. Hold **Space** to build power, then release. A rightward wind extends your cast. Stronger casts reach deeper water.
3. Watch the shadow approach. Press **Space** when the float dips and **!** appears. A perfect strike removes a chunk of stamina.
4. Hold to reel and release to ease tension. Keep the marker in green and lean against a surge with **A/D**. Staying at either extreme loses the fish.
5. After landing, press **Space** to return to the pier. Open **L** for the log, **B** to sell or upgrade, **Esc** to close, **M** to mute. Click or tap the corresponding controls instead of using a keyboard. Hold the water or gold button for the main action.

Four minutes of fishing take you from dawn through night. Open menus and catch cards pause the clock. Finish your last cast before settling up. The next day sells any remaining basket and keeps your collection, coins and equipment. Score is wallet coins plus 100 per distinct species. Progress lasts for the tab session and resets on reload.

## Package

With Node 22.18+ run `MAKEFUN_OUTPUT_DIR=/tmp/koiwake-output node main.ts` to copy the static game and screenshots and write the dossier. The default destination is `/output`. `shots.json` lists the four deterministic, frozen views; append a query to the game address to inspect a scene. Remove the query for normal play.
