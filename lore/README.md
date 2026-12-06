# Lore, traits and rarities

The data and math behind every Christmas Islands piece's name and traits. Design doc: see the PR.

| File | What it is |
|---|---|
| `traits.json` | Single source of truth: tiers, finishes, omens, visitor curve, and for each of the 12 islands its lore, piece, name grammar, earned trait, style trait and visitor list. Index order is the on-chain encoding: only append. |
| `guiding-stars.json` | Each Ferry Ticket's Guiding Star (home island), from `meta/1..333.json`. |
| `traits.js` | Reference engine: `roll()` for a game's reveal, `metadata()` for the full OpenSea JSON, the keyed permutation for exact fated counts. |
| `dist/lore.js` | Browser build, sets `window.CI_LORE`. `node tools/build.js` |
| `tools/test.js` | Checks exact counts, bijections, shapes; writes the example metadata. |
| `metadata/` | OpenSea templates: example island piece (unread and revealed), Ferry Ticket, collection pages. |
| `CONTRACT.md` | The IslandRites v3 changes that put all of this on chain. |

## Wiring an island's reveal

```js
const r = CI_LORE.roll(islandIndex, {
  acc: E.hits / Math.max(1, E.hits + E.misses), skipped: E.skipped,
  earnedValue: /* the island's metric, traits.json islands[i].earned.metric */,
  styleIndex: /* or styleValue for islands with style.thresholds */,
  ticketId, dawnSeed            // only when known; otherwise no visitor yet
});
// r.traits -> show on the card; r.genes -> pass to mint(); r.tierName -> card glow colour
```

The Finish replaces the engine's current Frost/Silver/Gilded rule and adds Starlit (accuracy ≥ 0.97, no skips). Thresholds are provisional: calibrate them with bot runs so completed runs land near the target shares in `traits.json`.
