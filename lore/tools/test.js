// Checks the lore engine: permutations are bijections, fated counts are exact, metadata is well formed,
// and prints example pieces. node lore/tools/test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const dir = path.join(__dirname, '..');
const DATA = JSON.parse(fs.readFileSync(path.join(dir, 'traits.json'), 'utf8'));
const STARS = JSON.parse(fs.readFileSync(path.join(dir, 'guiding-stars.json'), 'utf8')).stars;
const L = require(path.join(dir, 'traits.js'))(DATA, STARS);

for (const n of [111, 333]) for (const seed of [1, 0xdeadbeef, 123456789]) {
  const seen = new Set(); for (let x = 0; x < n; x++) seen.add(L.perm(seed, n, x));
  assert.equal(seen.size, n, 'perm not a bijection');
}
// exact visitor counts per island over all 333 tickets
for (let i = 0; i < 12; i++) {
  const c = Array(7).fill(0); for (let t = 1; t <= 333; t++) c[L.visitorIndex(i, t, '0x' + (0xabc000 + i).toString(16))]++;
  assert.deepEqual(c, DATA.visitor_curve.bands.map(b => b.count), 'visitor counts island ' + i);
  const o = Array(6).fill(0); for (let e = 1; e <= 111; e++) o[L.omenIndex(i, e, 0x5eed + i)]++;
  assert.deepEqual(o, DATA.omen.values.map(v => v.count), 'omen counts island ' + i);
}
// different seeds give different fates
assert.notEqual(L.perm(1, 333, 7), L.perm(2, 333, 7));
// every island has the right shape
DATA.islands.forEach((I, i) => {
  assert.equal(I.i, i); assert.equal(I.earned.values.length, 4); assert.equal(I.earned.thresholds.length, 4);
  assert.equal(I.visitor.values.length, 7); assert(/Wren/.test(I.visitor.values[6]), 'Mythic visitor is the Wren');
  if (I.style.thresholds) assert.equal(I.style.thresholds.length, I.style.values.length);
});
// guiding star: each ticket has exactly one home island
assert.equal(STARS.length, 333); assert(STARS.every(s => s >= 0 && s < 12));
// wake
assert.equal(L.wake(0, [1]), 'First Night');
assert.equal(L.wake(5, [1, 1, 1, 1, 1, 1]), 'Unbroken');
assert.equal(L.wake(11, Array(12).fill(1)), 'Full Crossing');
assert.equal(L.wake(3, [1, 0, 1, 1]), 'Rejoined');
// genes round trip
const g = L.packGenes(3, 2, 1); assert.deepEqual(L.unpackGenes(g), { finish: 3, earned: 2, style: 1, version: 0 });

// examples
const run = L.roll(1, { acc: 0.95, earnedValue: 88, styleIndex: 2, ticketId: 47, dawnSeed: '0x51' });
console.log('roll', JSON.stringify(run));
const md = L.metadata({ island: 1, edition: 47, ticketId: 47, title: 'Gilded Carillon, Live from the Belfry', score: 184220,
  genes: run.genes, kept: [1, 1], dawnSeed: '0x51', duskSeed: '0x52' });
JSON.stringify(md);
assert.equal(md.attributes.length, 15);
fs.writeFileSync(path.join(dir, 'metadata', 'example-island-II-revealed.json'), JSON.stringify(md, null, 1) + '\n');
const md0 = L.metadata({ island: 1, edition: 47, ticketId: 47, title: 'Gilded Carillon, Live from the Belfry', score: 184220, genes: run.genes, kept: [1, 1] });
fs.writeFileSync(path.join(dir, 'metadata', 'example-island-II-unread.json'), JSON.stringify(md0, null, 1) + '\n');
// Where the Wrens land for a sample dawn seed
const wrens = []; for (let t = 1; t <= 333; t++) if (L.visitorIndex(0, t, '0x51') === 6) wrens.push(t);
console.log('Island I Wren tickets for sample seed 0x51:', wrens.join(', '));
console.log('all lore tests pass');
