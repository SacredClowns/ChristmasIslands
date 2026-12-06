# The Twelve Heirlooms

The collectibles as live, playable WebGL objects: one per island, on a shared studio (light, materials, engraving, frame, touch, sound).

- `heirlooms.js` — the studio and the twelve builders. Bundle with three.js r160:
  `npx esbuild heirlooms.js --bundle --minify --format=iife --target=es2019 --outfile=heirlooms.bundle.js`
  (run from a folder with `three@0.160.0` and `esbuild` installed, such as `../gl`).
- `page.html` — the viewer. Replace `__JS__` with the bundle to get `twelve.html`.
- `twelve.html` — the built viewer, one file. `?n=1..12`, `?finish=gilded|silver|frost`, `?still=1` for a fixed frame.

Drag turns a piece, a tap plays it, a hard shake plays it harder, and the winding key plays its melody.
These are sample pieces. They are not yet wired to the island games' play records or to minting.
