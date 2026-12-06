# Christmas Islands

Static site for christmasislands.co: the Harbor Day opening, the Ferry Ticket booth, and the twelve island games.

Served by GitHub Pages straight from this folder. No build step is needed to deploy: the files are served as they are.

## What is where

| Path | What it is |
|---|---|
| `index.html`, `app.js` | The home page: 3D sea, Harbor Day game, ticket booth, voyage log. `app.js` is a built bundle. |
| `islands/index.html` | All twelve island games in one file. The home page opens this in a full-screen overlay when you go ashore. |
| `islands/1/` … `islands/12/` | Each island's own address. A tiny page that hands off to `islands/index.html#isle-N`. |
| `gallery/` | `island-1…12.jpg` are title cards from the games. `world-*.jpg` are scenes from the home page. |
| `ticket/`, `meta/` | Ferry Ticket viewer, art and metadata for tickets 1 to 333. |
| `captain/` | The captain's page. |
| `config.json` | Chain settings. `ticket` is the contract address once deployed. |
| `games-source/` | Source for the island games. Not needed by the site; kept here so it is never lost. |
| `tools/site_patch.py` | The twelve-island change to the home page, as a script. |

## The twelve islands (one per night, midnight ET, December 13 to 24)

I The Isle of First Snow · II Bell Tower Isle · III Lantern Reach · IV Ribbon Strand · V Glassblower's Cove · VI The Evergreen · VII The Long Table · VIII Aurora Point · IX The Frozen Lake · X Ember Isle · XI Chimney Row · XII The Star Mooring

Each island is one action, four acts, and a reveal where what you played becomes the piece. Before its night an island plays in preview (acts can be skipped, minting is off). The mint button is a stub until the Islands contract exists; the hook is the `#rv-mint` handler in `games-source/src/boot.js`.

## Changing the island games

```
cd games-source
python3 build.py --vps        # writes games-source/dist/
cp -r dist/islands/. ../islands/
```

- `src/config.js`: `first: 13` is the December night Island I opens.
- `src/config.js`: `min: 60` is the shortest an act can run, in seconds. Four acts make every island at least four minutes. Finishing an act's goal early starts an encore (double points) until the minute is up. The HUD has Skip act and Skip island.
- The page opens on an entrance, then the chart. **The Twelve Heirlooms** on the chart opens the collection. At the end of an island the reveal shows that island's heirloom, live and playable, in the finish you earned.
- Press **F**, or tap the score three times, for a frame-rate and graphics readout.
- `test/run.js` and `test/enc.js` are the Playwright play-tests (random input; `enc.js` checks the encore and the minimum time).
- `gl/stage.js`: the shared 3D stage (sky, moon, sea, snow, bloom). After changing it: `cd gl && npm install && npm run bundle`, then rebuild. All twelve islands are 3D. Each `isleNN.js` holds the 3D game (`make3`) and keeps its 2D game (`make2`) as the fallback when WebGL is missing. `src/isle00.js` is the shared kit they build on (land, pines, cottages, orbs, ribbons, picking, camera).
- `src/engine.js`: renderer, input, score, act flow, chart, reveal.
- `src/isle01.js` … `isle12.js`: one file per island. `make()` is the game, `piece()` draws the collectible, `demo()` feeds the chart thumbnail.

## If the home page is rebuilt from its own source

`app.js` and `index.html` here carry the twelve-island change (Chimney Row at XI, dates one night earlier, thirteen landmarks on the sea, twelve slots in the voyage log, go-ashore overlay). A fresh build that still says eleven needs it re-applied:

```
python3 tools/site_patch.py index.html index.html app.js app.js
```

The script stops with an error if anything it expects has moved, so it cannot half-apply.

## How the pieces talk

- Finishing an island sets `localStorage["ci-log"].isl[n] = true` (n = 1 to 12). The voyage log on the home page reads that.
- Pieces a player has made are kept in `localStorage["ci_isles_v1"]`.
- The home page loads the games in an iframe named `ci-embed`; the game posts `ci-close` to return to the ferry.

## Known gaps

- The Ferry Ticket art and the Harbor Day game still show twelve stamps (the Harbor star and I to XI). A thirteenth needs the home page source.
- Island minting is not wired.
