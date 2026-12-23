// The ornaments on the KiSS Tree. One entry per participating project.
// To add a partner: add an entry. To use a project's real artwork, set img to an image URL
// (served with CORS, e.g. from this site's /tree/art/ folder) and it replaces the generated art.
// motif picks the generated emblem when there is no img. url (optional) adds a "Visit" button.
// Only NFTs from these collections can be hung by players. A wallet piece counts when its contract is in
// `contracts` (lowercase 0x addresses, the reliable way) or, until those are filled in, when its on-chain
// collection name matches one of `names` (letters/digits only, case ignored).
export const PROJECTS = [
  { slug: 'cats-on-drugs',  name: 'Cats on Drugs',   by: 'Scratch', motif: 'cat',     pal: ['#ff4fb8', '#7a3cff'], contracts: [], names: ['catsondrugs'] },
  { slug: 'animal-pharm',   name: 'Animal Pharm',    by: 'Scratch', motif: 'pill',    pal: ['#38f2c8', '#ff5fa2'], contracts: [], names: ['animalpharm'] },
  { slug: 'cash-grabs',     name: 'Cash Grabs',      by: 'Cashpig', motif: 'coin',    pal: ['#9dff6a', '#18c7ff'], contracts: [], names: ['cashgrabs', 'cashgrab'] },
  { slug: 'sknots',         name: 'Sknots',          by: 'Cashpig', motif: 'knot',    pal: ['#ffb13d', '#ff3d9a'], contracts: [], names: ['sknots', 'sknot'] },
  { slug: 'chain-society',  name: 'Chain Society',   by: 'BRC',     motif: 'chain',   pal: ['#5ad1ff', '#8b5bff'], contracts: [], names: ['chainsociety'] },
  { slug: 'hood-survivors', name: 'Hood Survivors',  by: 'BRC',     motif: 'hood',    pal: ['#b85bff', '#ff4f7b'], contracts: [], names: ['hoodsurvivors', 'hoodsurvivor'] },
  { slug: '1kiss',          name: '1KiSS',           by: 'Jessica', motif: 'lips',    pal: ['#ff3cac', '#ff9ad5'], contracts: [], names: ['1kiss', 'onekiss'] },
  { slug: '1plushkiss',     name: '1PLUSHKiSS',      by: 'Jessica', motif: 'plush',   pal: ['#ff9ad5', '#a78bff'], contracts: [], names: ['1plushkiss', 'oneplushkiss'] },
  { slug: 'love-bugs',      name: 'Love Bugs',       by: 'Brooke',  motif: 'bug',     pal: ['#ff4f8b', '#ffd23d'], contracts: [], names: ['lovebugs', 'lovebug'] },
  { slug: 'experiments',    name: 'Experiments',     by: 'Brooke',  motif: 'flask',   pal: ['#3dffb4', '#6a5bff'], contracts: [], names: ['experiments'] },
  { slug: 'robin-rabbits',  name: 'Robin Rabbits',   by: 'Brooke',  motif: 'rabbit',  pal: ['#c5ff3d', '#ff5fd2'], contracts: [], names: ['robinrabbits', 'robinrabbit'] },
  { slug: 'hooja',          name: 'Hooja',           by: 'Hooja',   motif: 'star',    pal: ['#ffe14f', '#ff4fb8'], contracts: [], names: ['hooja'] },
  { slug: 'riggles',        name: 'Riggles',         by: 'Riggles', motif: 'squiggle',pal: ['#4ff0ff', '#ff6a3d'], contracts: [], names: ['riggles'] },
];

// Partner contracts the user has confirmed (lowercase). Pieces from these always count, whatever their name;
// the project frame they belong to is found by name. Add new addresses here as partners send them.
export const PARTNER_CONTRACTS = [
  '0xf3735222c5ce5720bf9eba23a8f647b521b698ce',
  '0x8215824669c453136cabe59a079c32aca2f87cd5',
  '0x93a3ecadfe057b695fe3a98bbd4fd3e4557ca55d',
];

const norm = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
// The partner project an NFT belongs to, or null if it isn't from a participating collection.
export function partnerOf(item) {
  if (!item || item.kind !== 'nft') return null;
  const c = String(item.contract || '').toLowerCase(), n = norm(item.collection);
  const byName = n ? PROJECTS.find(p => (p.names || []).some(k => n === k || n === 'the' + k || n.startsWith(k))) : null;
  const byContract = PROJECTS.find(p => (p.contracts || []).includes(c));
  if (byContract) return byContract;
  if (PARTNER_CONTRACTS.includes(c)) return byName || { slug: 'partner', name: item.collection || 'Partner collection' };
  return byName || null;
}

// Christmas Islands' own ornaments (they link back to the main site).
export const HOUSE = [
  { slug: 'christmas-islands', name: 'Christmas Islands', by: 'The Midnight Ferry', motif: 'island', pal: ['#2b1d6b', '#d4af5a'], house: true,
    blurb: 'Twelve islands that keep Christmas all winter long. This tree stands just off their shore.', cta: ['Visit Christmas Islands', '../'] },
  { slug: 'midnight-ferry', name: 'The Midnight Ferry', by: 'Christmas Islands', motif: 'ferry', pal: ['#0b1a4a', '#f3dc9a'], house: true,
    blurb: 'The ferry that carries players island to island. A lifetime Ferry Ticket unlocks every island.', cta: ['Board the ferry', '../#ticket'] },
];
