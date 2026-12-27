// The ornaments on the KiSS Tree. One entry per participating project.
// To add a partner: add an entry. To use a project's real artwork, set img to an image URL
// (served with CORS, e.g. from this site's /tree/art/ folder) and it replaces the generated art.
// motif picks the generated emblem when there is no img. url (optional) adds a "Visit" button.
// Only NFTs from these collections can be hung by players. A wallet piece counts when its contract is in
// `contracts` (lowercase 0x addresses, the reliable way) or, until those are filled in, when its on-chain
// collection name matches one of `names` (letters/digits only, case ignored).
export const PROJECTS = [
  { slug: 'cats-on-drugs',  name: 'Cats on Drugs',   by: 'Scratch', motif: 'cat',     pal: ['#ff4fb8', '#7a3cff'], contracts: ['0xc3652a719ed2b5e2543693a9d7869b93231ba24d'], names: ['catsondrugs'] },
  { slug: 'animal-pharm',   name: 'Animal Pharm',    by: 'Scratch', motif: 'pill',    pal: ['#38f2c8', '#ff5fa2'], contracts: ['0xb48bfd1d680f1574ce08b1c7733e44b93481578f'], names: ['animalpharm'] },
  { slug: 'cash-grabs',     name: 'Cash Grabs',      by: 'Cashpig', motif: 'coin',    pal: ['#9dff6a', '#18c7ff'], contracts: ['0x66de4a428a3b890abee81968bcfdb385fe80d22d', '0x0861a55142f76834a8aefcde93703be783f583c0'], names: ['cashgrabs', 'cashgrab'] },
  { slug: 'sknots',         name: 'Sknots',          by: 'Cashpig', motif: 'knot',    pal: ['#ffb13d', '#ff3d9a'], contracts: ['0x496f1e53ef6c1af48341b9d0a03249108cf26543'], names: ['sknots', 'sknot'] },
  { slug: 'chain-society',  name: 'Chain Society',   by: 'BRC',     motif: 'chain',   pal: ['#5ad1ff', '#8b5bff'], contracts: ['0x42411286529e1da56c7c8c7535737961b2e06955'], names: ['chainsociety'] },
  { slug: 'hood-survivors', name: 'Hood Survivors',  by: 'BRC',     motif: 'hood',    pal: ['#b85bff', '#ff4f7b'], contracts: ['0x2d77097530512dd9d3dbc6e80c36d5c9ce26effb'], names: ['hoodsurvivors', 'hoodsurvivor'] },
  { slug: '1kiss',          name: '1KiSS',           by: 'Jessica', motif: 'lips',    pal: ['#ff3cac', '#ff9ad5'], contracts: ['0x5302e76d96274433f6df5ec44302120c9f862452'], names: ['1kiss', 'onekiss'] },
  { slug: '1plushkiss',     name: '1PLUSHKiSS',      by: 'Jessica', motif: 'plush',   pal: ['#ff9ad5', '#a78bff'], contracts: ['0x310b033ca8ac980d416342c8706ca48bb484789e'], names: ['1plushkiss', 'oneplushkiss'] },
  { slug: 'love-bugs',      name: 'Love Bugs',       by: 'Brooke',  motif: 'bug',     pal: ['#ff4f8b', '#ffd23d'], contracts: ['0xfd20d91555977170accf541fb2ba95e16629c5e3'], names: ['lovebugs', 'lovebug'] },
  { slug: 'experiments',    name: 'Experiments',     by: 'Brooke',  motif: 'flask',   pal: ['#3dffb4', '#6a5bff'], contracts: ['0xfd00bb04e370dda273c7a3da7f9d465565a4383c'], names: ['experiments'] },
  { slug: 'robin-rabbits',  name: 'Robin Rabbits',   by: 'Brooke',  motif: 'rabbit',  pal: ['#c5ff3d', '#ff5fd2'], contracts: ['0xb87522e093858d992b7555077ff3541597deb34e'], names: ['robinrabbits', 'robinrabbit'] },
  { slug: 'hooja',          name: 'Hooja',           by: 'Hooja',   motif: 'star',    pal: ['#ffe14f', '#ff4fb8'], contracts: ['0xbb97f3f1547382bdfa97a26767f67ffe81b9336c'], names: ['hooja'] },
  { slug: 'riggles',        name: 'Riggles',         by: 'Riggles', motif: 'squiggle',pal: ['#4ff0ff', '#ff6a3d'], contracts: [], names: ['riggles'] },
  // Added 2026-12-27 at Brooke's request. An empty `by` prints no byline (VAMPS and Foxes: maker not confirmed yet).
  // Pixel Hood Minis: opensea.io/collection/pixelhoodminis, "By Pixelord", Robinhood Chain.
  { slug: 'pixel-hood-minis', name: 'Pixel Hood Minis', by: 'Pixelord', motif: 'mini', pal: ['#ffd23d', '#3d7bff'], contracts: ['0x8215824669c453136cabe59a079c32aca2f87cd5'], names: ['pixelhoodminis'] },
  { slug: 'vamps',          name: 'VAMPS',           by: '',        motif: 'bat',     pal: ['#ff2e63', '#3a0ca3'], contracts: ['0x93a3ecadfe057b695fe3a98bbd4fd3e4557ca55d'], names: ['vamps'] },
  // Foxes lives on ETHEREUM, not Robinhood Chain: opensea.io/collection/justfoxes, 2,500 pieces, ids 1 to 2500.
  // `chain: 'eth'` sends its lookup to Ethereum; `os` is its OpenSea slug (for the relay); `maxId` lets the page ask the
  // contract who owns every piece in a few bundled calls when OpenSea's list and the contract's count disagree.
  { slug: 'foxes',          name: 'Foxes',           by: '',        motif: 'fox',     pal: ['#ff8a3d', '#7a2cff'], contracts: ['0xf3735222c5ce5720bf9eba23a8f647b521b698ce'], names: ['foxes'], chain: 'eth', os: 'justfoxes', maxId: 2500 },
];

// TO ADD A PARTNER COLLECTION: add a PROJECTS entry above (it gets a frame on the tree) with its contract in `contracts`.
// The picker only offers collections that have a frame on the tree (PROJECTS above).
// Each new contract also needs its first-mint block in BORN (wallet.js), or its lookup walks the chain's whole history.
// A collection on another chain needs `chain` (only 'eth' is wired), `os` and `maxId` as on the Foxes entry; it needs no BORN block.
// Beware lookalikes: "Pixel Hood Minis RH" 0x16cd4de6350187749e7bc274aa9e27cbee93ea41 is a different contract from the one above.
export const PARTNER_CONTRACTS = [];

// Contracts on one chain ('rh' unless a project says otherwise).
export const partnerContracts = (chain = 'rh') => [...new Set([...(chain === 'rh' ? PARTNER_CONTRACTS : []), ...PROJECTS.filter(p => (p.chain || 'rh') === chain).flatMap(p => p.contracts || [])])];
export const chainProjects = chain => PROJECTS.filter(p => (p.chain || 'rh') === chain && (p.contracts || []).length);

const norm = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
// The partner project an NFT belongs to, or null if it isn't from a participating collection.
export function partnerOf(item) {
  if (!item || item.kind !== 'nft') return null;
  const c = String(item.contract || '').toLowerCase(), n = norm(item.collection);
  // Name matching only for a project whose contract isn't known yet (e.g. Riggles); everything else must match its contract.
  const byName = n ? PROJECTS.find(p => !(p.contracts || []).length && (p.names || []).some(k => n === k || n === 'the' + k || n.startsWith(k))) : null;
  const byContract = PROJECTS.find(p => (p.contracts || []).includes(c) && (p.chain || 'rh') === (item.chain || 'rh'));
  if (byContract) return byContract;
  return byName || null;
}

// Christmas Islands' own ornaments (they link back to the main site).
export const HOUSE = [
  { slug: 'christmas-islands', name: 'Christmas Islands', by: 'The Midnight Ferry', motif: 'island', pal: ['#2b1d6b', '#d4af5a'], house: true,
    blurb: 'Twelve islands that keep Christmas all winter long. This tree stands just off their shore.', cta: ['Visit Christmas Islands', '../'] },
  { slug: 'midnight-ferry', name: 'The Midnight Ferry', by: 'Christmas Islands', motif: 'ferry', pal: ['#0b1a4a', '#f3dc9a'], house: true,
    blurb: 'The ferry that carries players island to island. A lifetime Ferry Ticket unlocks every island.', cta: ['Board the ferry', '../#ticket'] },
];
