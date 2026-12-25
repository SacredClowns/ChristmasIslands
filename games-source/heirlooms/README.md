# The Twelve Heirlooms

The art behind each island: one jeweller's object per island, live and playable in WebGL, on a shared studio (light, materials, engraving, touch, sound).
Finishing an island gives you its heirloom in the finish you earned: Frost, Silver, Gilded or Starlit.

- `heirlooms.js`: the studio and the twelve builders. `Heirlooms.create(canvas, {n, finish, seed})` returns `{show(n, finish, seed), wind(), tap(), pause(on), resize(), mute(on)}`.
- `build.sh`: bundles it with three.js r160 into `dist/islands/heirlooms.js`. Run it before `build.py`. The page fetches it only at a reveal or in the collection.

Drag turns a piece, a tap plays it, a hard shake plays it harder, and the winding key plays its melody.
