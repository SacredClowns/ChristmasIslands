/* Christmas Islands · lore engine
   Turns a finished island run into a named piece with OpenSea-ready traits, using lore/traits.json.

   Works in the browser (window.CI_LORE after lore/dist/lore.js) and in Node (require('./traits.js')).
   The same math is meant to run on chain in the lore renderer contract (see CONTRACT.md), so keep it
   to 32-bit integer operations only.

   Three kinds of trait:
     earned  Finish + the island's signature metric + a play-style. Computed here by the game, sent
             to the contract packed in `genes`.
     fated   Visitor (by Ferry Ticket, dawn seed) and Omen (by edition, dusk seed). Never rolled by the
             client: exact counts per island from a keyed permutation, readable once the seed is out.
     voyage  Guiding Star, Home Water, Wake, Islands Kept. Read from the ticket and the contract.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.CI_LORE_FACTORY = factory;
})(typeof self !== 'undefined' ? self : this, function (DATA, STARS) {
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const TIER = DATA.tiers.map(t => t.name);

  /* ---------- 32-bit mixing and a keyed permutation of 0..n-1 (swap-or-not) ---------- */
  function mix32(a) {
    a = a >>> 0;
    a ^= a >>> 16; a = Math.imul(a, 0x7feb352d) >>> 0;
    a ^= a >>> 15; a = Math.imul(a, 0x846ca68b) >>> 0;
    a ^= a >>> 16;
    return a >>> 0;
  }
  function F(seed, r, x) { return mix32((seed ^ mix32((Math.imul(r + 1, 0x9e3779b9) + x) >>> 0)) >>> 0); }
  const ROUNDS = 24;
  /** Bijection on 0..n-1 keyed by a 32-bit seed. perm(seed, n, x) is a rank in 0..n-1. */
  function perm(seed, n, x) {
    seed = seed >>> 0;
    for (let r = 0; r < ROUNDS; r++) {
      const k = F(seed, r, 0xffffffff) % n;
      const p = (k + n - x) % n;
      const hi = x > p ? x : p;
      if (F(seed, r, hi) & 1) x = p;
    }
    return x;
  }
  /** Seed words: the low 32 bits of the bytes32 revealed on chain (hex string or number). */
  function seed32(s) {
    if (typeof s === 'number') return s >>> 0;
    const h = String(s).replace(/^0x/, '').padStart(8, '0');
    return parseInt(h.slice(-8), 16) >>> 0;
  }
  /** Map a rank to a band, rarest band first. bands: [{index, count}] in common-to-rare order. */
  function band(rank, bands) {
    let acc = 0;
    for (let j = bands.length - 1; j >= 0; j--) { acc += bands[j].count; if (rank < acc) return bands[j].index; }
    return bands[0].index;
  }

  /* ---------- fated ---------- */
  function visitorIndex(island, ticketId, dawnSeed) {
    return band(perm(seed32(dawnSeed) ^ mix32(island + 101), 333, ticketId - 1), DATA.visitor_curve.bands);
  }
  const OMEN_BANDS = DATA.omen.values.map((v, i) => ({ index: i, count: v.count }));
  function omenIndex(island, edition, duskSeed) {
    return band(perm(seed32(duskSeed) ^ mix32(island + 211), 111, edition - 1), OMEN_BANDS);
  }

  /* ---------- earned ---------- */
  function finishIndex(acc, skipped) {
    if (skipped) return 0;
    let f = 0;
    DATA.finish.values.forEach((v, i) => { if (acc >= v.min_acc) f = i; });
    return f;
  }
  function level(value, thresholds) {
    let k = 0;
    thresholds.forEach((t, i) => { if (value >= t) k = i; });
    return k;
  }
  /** genes: byte0 finish, byte1 earned level, byte2 style index, byte3 version (0). */
  function packGenes(finish, earned, style) { return ((finish & 255) | ((earned & 255) << 8) | ((style & 255) << 16)) >>> 0; }
  function unpackGenes(g) { return { finish: g & 255, earned: (g >>> 8) & 255, style: (g >>> 16) & 255, version: g >>> 24 }; }

  /**
   * The call a game makes at its reveal.
   * run: { acc, skipped, earnedValue, styleIndex?, styleValue?, ticketId?, dawnSeed? }
   *   earnedValue  the island's signature metric (see traits.json islands[i].earned.metric)
   *   styleIndex   index into islands[i].style.values, or styleValue to bucket by style.thresholds
   *   ticketId + dawnSeed  when the player holds a ticket and the island's dawn seed is out
   * Returns { genes, finish, earned, style, visitor|null, traits:[{trait_type,value,tier}], tier }
   */
  function roll(island, run) {
    const I = DATA.islands[island];
    const f = finishIndex(run.acc || 0, !!run.skipped);
    const e = level(run.earnedValue || 0, I.earned.thresholds);
    let s = run.styleIndex;
    if (s == null) s = I.style.thresholds ? level(run.styleValue || 0, I.style.thresholds) : 0;
    s = Math.max(0, Math.min(I.style.values.length - 1, s | 0));
    const v = run.ticketId && run.dawnSeed != null ? visitorIndex(island, run.ticketId, run.dawnSeed) : null;
    const traits = [
      { trait_type: 'Finish', value: DATA.finish.values[f].name, tier: DATA.finish.values[f].tier },
      { trait_type: I.earned.trait_type, value: I.earned.values[e], tier: DATA.earned_curve.levels[e].tier },
      { trait_type: I.style.trait_type, value: I.style.values[s], tier: 0 }
    ];
    if (v != null) traits.push({ trait_type: I.visitor.trait_type, value: I.visitor.values[v], tier: DATA.visitor_curve.bands[v].tier });
    const tier = Math.max.apply(0, traits.map(t => t.tier));
    return { genes: packGenes(f, e, s), finish: f, earned: e, style: s, visitor: v, traits, tier, tierName: TIER[tier] };
  }

  /* ---------- voyage ---------- */
  function guidingStar(ticketId) { return STARS ? STARS[ticketId - 1] : null; }
  /** kept: array of 12 booleans, islands this ticket has minted (including this one). */
  function wake(island, kept) {
    if (island === 0) return 'First Night';
    for (let j = 0; j < island; j++) if (!kept[j]) return 'Rejoined';
    return island === 11 ? 'Full Crossing' : 'Unbroken';
  }

  /**
   * Full ERC-721 metadata for a minted piece, matching what the lore contract will return.
   * p: { island, edition, ticketId, title, score, genes, kept:[12 bool], dawnSeed?, duskSeed?, site? }
   */
  function metadata(p) {
    const site = p.site || 'https://christmasislands.co/';
    const I = DATA.islands[p.island];
    const g = unpackGenes(p.genes);
    const fin = DATA.finish.values[g.finish];
    const vis = p.dawnSeed != null ? visitorIndex(p.island, p.ticketId, p.dawnSeed) : null;
    const om = p.duskSeed != null ? omenIndex(p.island, p.edition, p.duskSeed) : null;
    const star = guidingStar(p.ticketId);
    const kept = p.kept || [];
    const nKept = kept.filter(Boolean).length || 1;
    const no = 'No. ' + String(p.edition).padStart(3, '0') + ' of 111';
    const tiers = [fin.tier, DATA.earned_curve.levels[g.earned].tier];
    if (vis != null) tiers.push(DATA.visitor_curve.bands[vis].tier);
    if (om != null) tiers.push(DATA.omen.values[om].tier);
    const tier = Math.max.apply(0, tiers);
    const view = site + 'islands/' + (p.island + 1) + '/?piece=' + (p.island * 1000 + p.edition);
    const A = (trait_type, value, extra) => Object.assign({ trait_type, value }, extra || {});
    const attributes = [
      A('Island', 'Island ' + ROM[p.island] + ' · ' + I.name),
      A('Virtue', I.virtue),
      A('Finish', fin.name),
      A(I.earned.trait_type, I.earned.values[g.earned]),
      A(I.style.trait_type, I.style.values[g.style]),
      A(I.visitor.trait_type, vis != null ? I.visitor.values[vis] : 'Unread (the tide is still out)'),
      A('Omen', om != null ? DATA.omen.values[om].name : DATA.omen.unread),
      A('Guiding Star', star != null ? 'Star ' + ROM[star] + ' · ' + DATA.virtues[star] : 'Unknown'),
      A('Home Water', star === p.island ? 'Yes' : 'No'),
      A('Wake', wake(p.island, kept)),
      A('Islands Kept', nKept, { display_type: 'number', max_value: 12 }),
      A('Rarity', TIER[tier]),
      A('Ferry Ticket', '#' + String(p.ticketId).padStart(3, '0')),
      A('Edition', p.edition, { display_type: 'number', max_value: 111 }),
      A('Score', p.score || 0, { display_type: 'number' })
    ];
    return {
      name: p.title + ' · ' + no,
      description: I.piece_text + ' Island ' + ROM[p.island] + ', ' + I.name + ': ' + I.remembers +
        ' Kept by Ferry Ticket #' + p.ticketId + ' on the night of ' + I.night + '. ' + no + '. Open it to watch it move.',
      image: site + 'gallery/piece/' + (p.island * 1000 + p.edition) + '.png',
      animation_url: view,
      external_url: view,
      attributes
    };
  }

  return { DATA, STARS, ROM, TIER, mix32, perm, seed32, band, visitorIndex, omenIndex, finishIndex, level, packGenes, unpackGenes, roll, guidingStar, wake, metadata };
});
