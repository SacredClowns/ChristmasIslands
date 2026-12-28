// Read-only wallet lookups through public Blockscout explorers. Nothing is signed or sent.
export const CHAINS = [
  { id: 'rh', name: 'Robinhood Chain', api: 'https://robinhoodchain.blockscout.com' },
  { id: 'eth', name: 'Ethereum', api: 'https://eth.blockscout.com' },
  { id: 'base', name: 'Base', api: 'https://base.blockscout.com' },
  { id: 'arb', name: 'Arbitrum', api: 'https://arbitrum.blockscout.com' },
  { id: 'op', name: 'Optimism', api: 'https://optimism.blockscout.com' },
];
export const chainById = id => CHAINS.find(c => c.id === id) || CHAINS[0];

export function ipfs(u) {
  if (!u || typeof u !== 'string') return '';
  u = u.trim();
  if (u.startsWith('ipfs://')) return 'https://ipfs.io/ipfs/' + u.slice(7).replace(/^ipfs\//, '');
  if (u.startsWith('ar://')) return 'https://arweave.net/' + u.slice(5);
  return u;
}

export async function connectWallet() {
  const eth = window.ethereum;
  if (!eth) throw new Error('nowallet');
  const acc = await eth.request({ method: 'eth_requestAccounts' });
  if (!acc || !acc[0]) throw new Error('noaccount');
  return acc[0];
}

function itemOf(it, chain) {
  const md = it.metadata || {};
  const img = ipfs(it.image_url || md.image || md.image_url || md.imageUrl || '');
  const tok = it.token || {};
  return {
    kind: 'nft', chain: chain.id, contract: (tok.address_hash || tok.address || '').toLowerCase(), id: String(it.id ?? ''),
    name: String(md.name || `${tok.name || 'Token'} #${it.id}`).slice(0, 60), collection: String(tok.name || '').slice(0, 60), img,
  };
}

async function getJSON(url, ms = 12000) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
  try { const r = await fetch(url, { headers: { accept: 'application/json' }, signal: ac.signal }); if (!r.ok) throw new Error('http ' + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}

// Metadata can live anywhere: on-chain data: URIs, plain https APIs (often without CORS),
// IPFS (where one gateway is often slow or rate-limited) or Arweave. Try a few routes, staggered.
const GATEWAYS = ['https://ipfs.io/ipfs/', 'https://w3s.link/ipfs/', 'https://gateway.pinata.cloud/ipfs/', 'https://dweb.link/ipfs/', 'https://nftstorage.link/ipfs/'];
const ipfsPath = u => u.startsWith('ipfs://') ? u.slice(7).replace(/^ipfs\//, '') : ((u.match(/^https?:\/\/[^/]+\/ipfs\/(.+)$/) || [])[1] || null);
const CORS = [u => 'https://corsproxy.io/?url=' + encodeURIComponent(u), u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Start with the first route; open the next one when the current fails or after `gap` ms, first success wins.
function stagger(urls, load, gap = 1800) {
  return new Promise((res, rej) => {
    let i = 0, left = urls.length, done = false, timer = null;
    const next = () => {
      clearTimeout(timer); if (done || i >= urls.length) return;
      const u = urls[i++];
      load(u).then(v => { if (!done) { done = true; clearTimeout(timer); res(v); } },
        () => { if (--left === 0 && !done) rej(new Error('all routes failed')); else next(); });
      timer = setTimeout(next, gap);
    };
    if (!left) return rej(new Error('no routes'));
    next();
  });
}
export async function fetchMeta(uri) {
  const p = ipfsPath(uri), direct = p ? GATEWAYS.map(g => g + p) : [ipfs(uri)];
  try { return await stagger(direct, u => getJSON(u, 15000)); } catch (e) { }
  try { return await stagger(CORS.map(f => f(direct[0])), u => getJSON(u, 15000), 2500); } catch (e) { }
  return {};
}

// All NFTs (with images) an address holds on one chain, following up to `pages` pages.
export async function chainNfts(chain, addr, pages = 3) {
  const out = []; let params = null;
  for (let p = 0; p < pages; p++) {
    let url = `${chain.api}/api/v2/addresses/${addr}/nft?type=ERC-721%2CERC-1155`;
    if (params) url += '&' + new URLSearchParams(params).toString();
    const j = await getJSON(url);
    for (const it of j.items || []) { const x = itemOf(it, chain); if (x.img) out.push(x); }
    params = j.next_page_params; if (!params) break;
  }
  return out;
}

// Looks across every chain at once; calls onChain(chain, items|null, error) as each one answers.
export function allNfts(addr, onChain) {
  return Promise.all(CHAINS.map(c => chainNfts(c, addr).then(items => onChain(c, items, null), e => onChain(c, null, e))));
}

export async function tokenInstance(chainId, contract, id) {
  const chain = chainById(chainId);
  const j = await getJSON(`${chain.api}/api/v2/tokens/${contract}/instances/${id}`);
  if (!j.token) j.token = { address_hash: contract };
  return itemOf(j, chain);
}

// ---- Robinhood Chain straight from the public node (no explorer needed) ----
// Finds the pieces an address holds in the given ERC-721 contracts by reading Transfer logs and checking ownerOf.
const RH_RPC = 'https://rpc.mainnet.chain.robinhood.com';
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
let rid = 0, inFlight = 0; const queue = [];
const slot = () => inFlight < 12 ? (inFlight++, Promise.resolve()) : new Promise(r => queue.push(r));
const free = () => { const n = queue.shift(); if (n) n(); else inFlight--; };
async function rpc(method, params, ms = 20000) {
  for (let tries = 0; ; tries++) {
    await slot();
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(RH_RPC, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++rid, method, params }), signal: ac.signal });
      if (r.status === 429 && tries < 5) throw Object.assign(new Error('busy'), { retry: true });
      const j = await r.json(); if (j.error) throw new Error(j.error.message || 'rpc'); return j.result;
    } catch (e) {
      if (!e.retry || tries >= 5) throw e;
    } finally { clearTimeout(t); free(); }
    await new Promise(r => setTimeout(r, 600 * (tries + 1)));
  }
}
const pad32 = a => '0x' + a.toLowerCase().replace(/^0x/, '').padStart(64, '0');
const word = n => BigInt(n).toString(16).padStart(64, '0');
function abiString(hex) {
  const b = (hex || '0x').slice(2); if (b.length < 128) return '';
  const len = parseInt(b.slice(64, 128), 16); const h = b.slice(128, 128 + len * 2);
  try { return new TextDecoder().decode(new Uint8Array((h.match(/../g) || []).map(x => parseInt(x, 16)))); } catch (e) { return ''; }
}
const call = (to, data) => rpc('eth_call', [{ to, data }, 'latest']);
const nameCache = {};
async function collectionName(c) {
  if (!(c in nameCache)) nameCache[c] = call(c, '0x06fdde03').then(abiString).catch(() => '');
  return nameCache[c];
}
async function metaOf(c, id) {
  let uri = abiString(await call(c, '0xc87b56dd' + word(id)).catch(() => '0x'));
  if (!uri) return {};
  uri = uri.replace('{id}', BigInt(id).toString(16).padStart(64, '0'));
  if (uri.startsWith('data:application/json')) {
    const body = uri.slice(uri.indexOf(',') + 1);
    try { return JSON.parse(uri.includes(';base64,') ? atob(body) : decodeURIComponent(body)); } catch (e) { return {}; }
  }
  return fetchMeta(uri);
}
const SPAN = 9_000_000;
let headCache = null;
// Fast path: ask each collection how many the wallet holds (one call each), skip the empty ones,
// then walk Transfer logs newest-first only until every held token is found. Pieces stream to
// onItem as soon as their art is known, so the grid fills in seconds instead of minutes.
export async function rhPartnerNfts(addr, contracts, max = 40, onItem = () => {}) {
  const chain = CHAINS[0], out = [], owner = pad32(addr);
  const head = await (headCache || (headCache = rpc('eth_blockNumber', []).then(h => parseInt(h, 16))));
  await Promise.all(contracts.map(async c => {
    const bal = Number(BigInt((await call(c, '0x70a08231' + owner.slice(2)).catch(() => '0x0')) || '0x0'));
    if (!bal) return;
    const want = Math.min(bal, max), held = new Set(), tried = new Set(), jobs = [];
    const coll = collectionName(c);
    const take = async id => {
      const md = await metaOf(c, id), name = await coll;
      const img = ipfs(md.image || md.image_url || md.imageUrl || '');
      if (!img) return;
      const x = { kind: 'nft', chain: chain.id, contract: c.toLowerCase(), id, name: String(md.name || `${name || 'Token'} #${id}`).slice(0, 60), collection: name.slice(0, 60), img };
      out.push(x); onItem(x);
    };
    for (let top = head; top >= 0 && held.size < want; top -= SPAN * 3) {
      const spans = [0, 1, 2].map(k => [Math.max(0, top - SPAN * (k + 1) + 1), top - SPAN * k]).filter(([a, b]) => b >= 0 && b >= a);
      const logs = (await Promise.all(spans.map(([a, b]) => rpc('eth_getLogs', [{ fromBlock: '0x' + a.toString(16), toBlock: '0x' + b.toString(16), address: c, topics: [TRANSFER, null, owner] }], 30000).catch(() => [])))).flat();
      const ids = [...new Set(logs.filter(l => l.topics.length === 4).map(l => BigInt(l.topics[3]).toString()))].filter(id => !tried.has(id));
      ids.forEach(id => tried.add(id));
      const mine = (await Promise.all(ids.map(async id => ((await call(c, '0x6352211e' + word(id)).catch(() => '')) || '').toLowerCase() === owner ? id : null))).filter(Boolean);
      for (const id of mine) { if (held.size >= want) break; held.add(id); jobs.push(take(id).catch(() => {})); }
    }
    await Promise.all(jobs);
  }));
  return out;
}
export async function rhTokenInstance(contract, id) {
  const [md, coll] = await Promise.all([metaOf(contract, id), collectionName(contract)]);
  return { kind: 'nft', chain: 'rh', contract: contract.toLowerCase(), id: String(id), name: String(md.name || `${coll || 'Token'} #${id}`).slice(0, 60), collection: coll.slice(0, 60), img: ipfs(md.image || md.image_url || '') };
}

// Loads an image WebGL may use. Falls back to a CORS image proxy when the host sends no CORS headers.
export function proxied(u, w = 640) { return `https://images.weserv.nl/?url=${encodeURIComponent(u.replace(/^https?:\/\//, ''))}&w=${w}&h=${Math.round(w * 1.25)}&fit=inside&output=png`; }
export function loadImage(src) {
  const one = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
  if (src.startsWith('data:') || src.startsWith('blob:')) return one(src).then(shrink);
  if (src.startsWith('data:image/svg')) return one(src);
  const p = ipfsPath(src);
  const routes = p ? [...GATEWAYS.map(g => g + p), proxied(GATEWAYS[0] + p)] : [src, proxied(src)];
  return stagger(routes, one, 2500).then(shrink);
}
// Big NFT art (often 2–4k px) is drawn once into a small canvas so two dozen ornaments
// don't exhaust GPU memory and drop the WebGL context.
function shrink(im) {
  const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = Math.min(1, 720 / Math.max(w, h));
  if (!w || !h) return im;
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
  return c;
}
