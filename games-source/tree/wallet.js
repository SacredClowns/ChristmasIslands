// Read-only wallet lookups through public Blockscout explorers. Nothing is signed or sent.
export const CHAINS = [
  { id: 'rh', name: 'Robinhood Chain', api: 'https://robinhoodchain.blockscout.com' },
  { id: 'eth', name: 'Ethereum', api: 'https://eth.blockscout.com' },
  { id: 'base', name: 'Base', api: 'https://base.blockscout.com' },
  { id: 'arb', name: 'Arbitrum', api: 'https://arbitrum.blockscout.com' },
  { id: 'op', name: 'Optimism', api: 'https://optimism.blockscout.com' },
];
export const chainById = id => CHAINS.find(c => c.id === id) || CHAINS[0];

// Public IPFS gateways that serve pictures to other sites, best first. (ipfs.io and dweb.link refused every
// collection's art when tested on 24 Dec 2026, and the explorer hands out dweb.link addresses.)
const IPFS = ['https://ipfs.filebase.io/ipfs/', 'https://gateway.pinata.cloud/ipfs/'];
// Every address worth trying for a picture, in order.
export function sources(u, w) {
  if (!/^https?:/.test(u)) return [u];
  const m = u.match(/^https?:\/\/[^/]+\/ipfs\/(.+)$/);
  return [...new Set([...(m ? IPFS.map(g => g + m[1]) : []), u, proxied(m ? IPFS[0] + m[1] : u, w)])];
}

export function ipfs(u) {
  if (!u || typeof u !== 'string') return '';
  u = u.trim();
  if (u.startsWith('ipfs://')) return IPFS[0] + u.slice(7).replace(/^ipfs\//, '');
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

// ---- Robinhood Chain straight from the public node (the backup when the explorer doesn't answer) ----
// The node throttles bursts: after about 25 quick requests it refuses the rest, and the browser reports that as a plain
// network error (TypeError), not a 429. So calls made at the same moment travel together as one JSON-RPC batch, one batch
// at a time, and a refused batch is tried again.
const RH_RPC = 'https://rpc.mainnet.chain.robinhood.com';
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const BATCH = 20; let waiting = [], pumping = false;
function rpc(method, params) {
  return new Promise((res, rej) => { waiting.push({ method, params, res, rej }); if (!pumping) { pumping = true; setTimeout(pump, 15); } });
}
async function pump() {
  while (waiting.length) {
    const jobs = waiting.splice(0, BATCH);
    try {
      const out = await sendBatch(jobs.map((q, id) => ({ jsonrpc: '2.0', id, method: q.method, params: q.params })));
      const byId = new Map(out.map(r => [r.id, r]));
      jobs.forEach((q, id) => { const r = byId.get(id); if (!r || r.error) q.rej(new Error(r?.error?.message || 'rpc')); else q.res(r.result); });
    } catch (e) { jobs.forEach(q => q.rej(e)); }
  }
  pumping = false;
}
async function sendBatch(body) {
  for (let tries = 0; ; tries++) {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 20000);
    try {
      const r = await fetch(RH_RPC, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: ac.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      const j = await r.json(); if (!Array.isArray(j)) throw new Error(j.error?.message || 'rpc'); return j;
    } catch (e) { if (tries >= 3) throw e; } finally { clearTimeout(t); }
    await new Promise(r => setTimeout(r, 700 * (tries + 1)));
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
  try { return await getJSON(ipfs(uri), 10000); } catch (e) { return {}; }
}
const SPAN = 9_000_000;
async function logsTo(contract, addr) {
  const head = parseInt(await rpc('eth_blockNumber', []), 16);
  const spans = []; for (let a = 0; a <= head; a += SPAN) spans.push([a, Math.min(head, a + SPAN - 1)]);
  const res = await Promise.all(spans.map(([a, b]) => rpc('eth_getLogs', [{ fromBlock: '0x' + a.toString(16), toBlock: '0x' + b.toString(16), address: contract, topics: [TRANSFER, null, pad32(addr)] }])));
  return res.flat();
}
// The pieces of one collection an address holds, as the explorer lists them (one small request per 50 pieces).
async function heldFromExplorer(c, addr, pages = 4) {
  const chain = CHAINS[0], out = []; let params = null;
  for (let p = 0; p < pages; p++) {
    const q = new URLSearchParams({ holder_address_hash: addr, ...(params || {}) });
    const url = `${chain.api}/api/v2/tokens/${c}/instances?${q}`;
    const j = await getJSON(url).catch(() => new Promise(r => setTimeout(r, 800)).then(() => getJSON(url)));
    for (const it of j.items || []) out.push(it);
    params = j.next_page_params; if (!params) break;
  }
  if (!out.length) return [];
  const coll = await collectionName(c);
  return out.map(it => itemOf({ ...it, token: { name: coll, ...(it.token || {}), address_hash: c } }, chain));
}
// The same answer from the node alone: Transfer logs, then ownerOf. Slow, so only when the explorer fails.
async function heldFromNode(c, addr, max = 40) {
  if (!BigInt(await call(c, '0x70a08231' + pad32(addr).slice(2)))) return [];
  const logs = (await logsTo(c, addr)).filter(l => l.topics.length === 4);
  const ids = [...new Set(logs.map(l => BigInt(l.topics[3]).toString()))].slice(-max), owner = pad32(addr);
  const held = (await Promise.all(ids.map(async id => ((await call(c, '0x6352211e' + word(id)).catch(() => '')) || '').toLowerCase() === owner ? id : null))).filter(Boolean);
  const coll = await collectionName(c);
  return held.map(id => itemOf({ id, token: { name: coll, address_hash: c } }, CHAINS[0]));
}
// Every piece an address holds in the given contracts. Calls onItems as each collection answers, and resolves to the
// contracts that could not be read, so "nothing found" is never said when the truth is "couldn't look".
export async function rhPartnerNfts(addr, contracts, onItems) {
  const missed = [];
  await Promise.all(contracts.map(async c => {
    let items;
    try { items = await heldFromExplorer(c, addr).catch(() => heldFromNode(c, addr)); } catch (e) { missed.push(c); return; }
    onItems(items.filter(x => x.img));
    // The explorer hasn't indexed every picture: ask the contract itself for the rest.
    await Promise.all(items.filter(x => !x.img).map(async x => {
      const md = await metaOf(c, x.id), img = ipfs(md.image || md.image_url || md.imageUrl || '');
      if (img) onItems([{ ...x, img, name: String(md.name || x.name).slice(0, 60) }]);
    }));
  }));
  return missed;
}
export async function rhTokenInstance(contract, id) {
  const [md, coll] = await Promise.all([metaOf(contract, id), collectionName(contract)]);
  return { kind: 'nft', chain: 'rh', contract: contract.toLowerCase(), id: String(id), name: String(md.name || `${coll || 'Token'} #${id}`).slice(0, 60), collection: coll.slice(0, 60), img: ipfs(md.image || md.image_url || '') };
}

// Loads an image WebGL may use. Falls back to a CORS image proxy when the host sends no CORS headers.
export function proxied(u, w = 640) { return `https://images.weserv.nl/?url=${encodeURIComponent(u.replace(/^https?:\/\//, ''))}&w=${w}&h=${Math.round(w * 1.25)}&fit=inside&output=png`; }
export async function loadImage(src) {
  const one = u => new Promise((res, rej) => { const im = new Image(), t = setTimeout(rej, 12000); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => { clearTimeout(t); res(im); }; im.onerror = e => { clearTimeout(t); rej(e); }; im.src = u; });
  if (!/^https?:/.test(src)) return one(src).then(shrink);
  const all = sources(src);
  for (const u of all) { try { return shrink(await one(u)); } catch (e) { } }
  for (const u of all.slice(0, -1)) { try { return await frameOf(u); } catch (e) { } }
  throw new Error('noimage');
}
// Some collections' "image" is an mp4: hang a still from it.
function frameOf(u) {
  return new Promise((res, rej) => {
    const v = document.createElement('video'), t = setTimeout(rej, 15000);
    v.crossOrigin = 'anonymous'; v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.onerror = () => { clearTimeout(t); rej(new Error('novideo')); };
    v.onloadeddata = () => { v.onseeked = () => { clearTimeout(t); try { res(shrink(v)); } catch (e) { rej(e); } }; v.currentTime = Math.min(1, (v.duration || 1) / 2); };
    v.src = u; v.load();
  });
}
// Big NFT art (often 2–4k px) is drawn once into a small canvas so two dozen ornaments
// don't exhaust GPU memory and drop the WebGL context.
function shrink(im) {
  const w = im.naturalWidth || im.videoWidth || im.width, h = im.naturalHeight || im.videoHeight || im.height, k = Math.min(1, 720 / Math.max(w, h));
  if (!w || !h) return im;
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
  return c;
}
