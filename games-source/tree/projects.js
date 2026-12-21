// The ornaments on the KiSS Tree. One entry per participating project.
// To add a partner: add an entry. To use a project's real artwork, set img to an image URL
// (served with CORS, e.g. from this site's /tree/art/ folder) and it replaces the generated art.
// motif picks the generated emblem when there is no img. url (optional) adds a "Visit" button.
export const PROJECTS = [
  { slug: 'cats-on-drugs',  name: 'Cats on Drugs',   by: 'Scratch', motif: 'cat',     pal: ['#ff4fb8', '#7a3cff'] },
  { slug: 'animal-pharm',   name: 'Animal Pharm',    by: 'Scratch', motif: 'pill',    pal: ['#38f2c8', '#ff5fa2'] },
  { slug: 'cash-grabs',     name: 'Cash Grabs',      by: 'Cashpig', motif: 'coin',    pal: ['#9dff6a', '#18c7ff'] },
  { slug: 'sknots',         name: 'Sknots',          by: 'Cashpig', motif: 'knot',    pal: ['#ffb13d', '#ff3d9a'] },
  { slug: 'chain-society',  name: 'Chain Society',   by: 'BRC',     motif: 'chain',   pal: ['#5ad1ff', '#8b5bff'] },
  { slug: 'hood-survivors', name: 'Hood Survivors',  by: 'BRC',     motif: 'hood',    pal: ['#b85bff', '#ff4f7b'] },
  { slug: '1kiss',          name: '1KiSS',           by: 'Jessica', motif: 'lips',    pal: ['#ff3cac', '#ff9ad5'] },
  { slug: '1plushkiss',     name: '1PLUSHKiSS',      by: 'Jessica', motif: 'plush',   pal: ['#ff9ad5', '#a78bff'] },
  { slug: 'love-bugs',      name: 'Love Bugs',       by: 'Brooke',  motif: 'bug',     pal: ['#ff4f8b', '#ffd23d'] },
  { slug: 'experiments',    name: 'Experiments',     by: 'Brooke',  motif: 'flask',   pal: ['#3dffb4', '#6a5bff'] },
  { slug: 'robin-rabbits',  name: 'Robin Rabbits',   by: 'Brooke',  motif: 'rabbit',  pal: ['#c5ff3d', '#ff5fd2'] },
  { slug: 'hooja',          name: 'Hooja',           by: 'Hooja',   motif: 'star',    pal: ['#ffe14f', '#ff4fb8'] },
  { slug: 'riggles',        name: 'Riggles',         by: 'Riggles', motif: 'squiggle',pal: ['#4ff0ff', '#ff6a3d'] },
];

// Christmas Islands' own ornaments (they link back to the main site).
export const HOUSE = [
  { slug: 'christmas-islands', name: 'Christmas Islands', by: 'The Midnight Ferry', motif: 'island', pal: ['#2b1d6b', '#d4af5a'], house: true,
    blurb: 'Twelve islands that keep Christmas all winter long. This tree stands just off their shore.', cta: ['Visit Christmas Islands', '../'] },
  { slug: 'midnight-ferry', name: 'The Midnight Ferry', by: 'Christmas Islands', motif: 'ferry', pal: ['#0b1a4a', '#f3dc9a'], house: true,
    blurb: 'The ferry that carries players island to island. A lifetime Ferry Ticket unlocks every island.', cta: ['Board the ferry', '../#ticket'] },
];
