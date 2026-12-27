// Read-only wallet lookups: Robinhood Chain straight from its public node, other chains through Blockscout explorers. Nothing is signed or sent.
export const CHAINS = [
  { id: 'rh', name: 'Robinhood Chain', api: 'https://robinhoodchain.blockscout.com' },
  { id: 'eth', name: 'Ethereum', api: 'https://eth.blockscout.com' },
  { id: 'base', name: 'Base', api: 'https://base.blockscout.com' },
  { id: 'arb', name: 'Arbitrum', api: 'https://arbitrum.blockscout.com' },
  { id: 'op', name: 'Optimism', api: 'https://optimism.blockscout.com' },
];
export const chainById = id => CHAINS.find(c => c.id === id) || CHAINS[0];

// Public IPFS gateways come and go. In December 2026 ipfs.io, dweb.link, w3s.link and nftstorage.link all stopped
// serving plain requests ("switching to a service worker gateway only"), which breaks every <img> pointed at them,
// and many collections (and the block explorer) write those hosts straight into their metadata.
// So every IPFS address, however it was written, is reduced to its content id and path and served from gateways that
// were checked to work; a picture that fails on one moves to the next. Checked 2026-12-27: the three below.
const GATEWAYS = ['https://ipfs.filebase.io/ipfs/', 'https://gateway.pinata.cloud/ipfs/', 'https://gw.ipfs-lens.dev/ipfs/'];
let gate = 0;
// 'cid/path' for ipfs://cid/path, https://any-host/ipfs/cid/path and https://cid.ipfs.any-host/path; '' otherwise.
export function ipfsPath(u) {
  if (!u || typeof u !== 'string') return '';
  let m;
  if ((m = /^ipfs:\/\/(?:ipfs\/)?(.+)$/i.exec(u))) return m[1];
  if ((m = /^https?:\/\/[^/]+\/ipfs\/(.+)$/i.exec(u))) return m[1];
  if ((m = /^https?:\/\/([a-z0-9]{46,})\.ipfs\.[^/]+\/?(.*)$/i.exec(u))) return m[1] + (m[2] ? '/' + m[2] : '');
  return '';
}
export function ipfs(u, g = gate) {
  if (!u || typeof u !== 'string') return '';
  u = u.trim();
  const p = ipfsPath(u); if (p) return GATEWAYS[g] + p;
  if (u.startsWith('ar://')) return 'https://arweave.net/' + u.slice(5);
  return u;
}
// The same file on the next gateway, or '' when there is none left (or the address is not IPFS).
export function otherGateway(url) {
  const p = ipfsPath(url); if (!p) return '';
  const i = GATEWAYS.findIndex(g => url.startsWith(g));
  return i + 1 < GATEWAYS.length ? GATEWAYS[i + 1] + p : '';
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

// ---- A fast first answer from OpenSea's index ----
// A small relay (a Supabase function on the Degen Daycare project) asks OpenSea which pieces of the given collections
// a wallet holds on Robinhood Chain and answers with names and picture addresses. The OpenSea key lives in the relay
// and never reaches this page. One request and a few seconds, where walking the chain can take a minute on a busy day.
// The chain still has the last word: rhPartnerNfts below uses these only for collections where the count matches what
// the contract itself says the wallet holds, and walks the chain for the rest.
const RELAY = 'https://dvuyitufzmleoqnqjasl.supabase.co/functions/v1/kiss-tree-nfts';
// `slugs` are OpenSea collection slugs on Ethereum (Foxes); their answer comes back under `eth` and can fail on its own.
export async function indexNfts(addr, contracts, slugs = [], ms = 20000) {
  const t0 = Date.now(), j = await getJSON(`${RELAY}?wallet=${addr}&c=${contracts.join(',')}${slugs.length ? '&s=' + slugs.join(',') : ''}`, ms);
  if (!j || !j.ok) throw new Error(j && j.error || 'relay');
  const group = (list, chain) => {
    const by = {};
    for (const n of list || []) {
      const c = String(n.contract || '').toLowerCase(), id = String(n.id ?? ''); if (!c || !id) continue;
      (by[c] || (by[c] = [])).push({ kind: 'nft', chain, contract: c, id, name: String(n.name || '').slice(0, 60), collection: '', img: ipfs(n.img || '') });
    }
    return by;
  };
  const e = j.eth || null;
  return {
    by: group(j.nfts, 'rh'), count: (j.nfts || []).length, more: !!j.more, total: j.total || 0, seconds: +((Date.now() - t0) / 1000).toFixed(1),
    eth: e ? { ok: !!e.ok, by: group(e.nfts, 'eth'), count: (e.nfts || []).length, more: !!e.more, error: e.error || '' } : null,
  };
}

// ---- Robinhood Chain straight from the public node (no explorer needed) ----
// Finds the pieces an address holds in the given ERC-721 contracts from Transfer logs.
// Every failure is counted and reported: "the node did not answer" must never read as "this wallet holds nothing".
const RH_RPC = 'https://rpc.mainnet.chain.robinhood.com';
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
// The public node rate-limits, and log queries much harder than plain calls: measured 2026-12-27, a steady 4 log
// queries a second passed, 8 a second had a quarter refused with HTTP 429, while 40 plain calls a second all passed.
// So every call waits its turn at a pacer: a small burst, then a steady trickle, log queries on their own slower
// line. A 429 pauses everything for a moment and slows the pace by a third; good answers let it recover.
const stats = { calls: 0, logs: 0, posts: 0, busy: 0, retried: 0, gaveUp: 0, slowed: 0 };
const lane = (burst, perSec, floor) => ({ tokens: burst, burst, perSec, base: perSec, floor, at: 0 });
const LANES = { log: lane(6, 2.5, 1.5), call: lane(4, 2.5, 1.5) };   // the call line carries bundles of up to 15 plain calls
let pausedUntil = 0, pauseMs = 1500;
async function turn(kind) {
  const L = LANES[kind];
  for (;;) {
    const now = Date.now();
    if (now < pausedUntil) { await new Promise(r => setTimeout(r, pausedUntil - now + 20)); continue; }
    if (!L.at) L.at = now;
    L.tokens = Math.min(L.burst, L.tokens + (now - L.at) / 1000 * L.perSec); L.at = now;
    if (L.tokens >= 1) { L.tokens -= 1; return; }
    await new Promise(r => setTimeout(r, Math.ceil((1 - L.tokens) / L.perSec * 1000) + 5));
  }
}
function slowDown() {
  stats.busy++;
  pausedUntil = Math.max(pausedUntil, Date.now() + pauseMs); pauseMs = Math.min(8000, pauseMs * 1.6);
  for (const L of Object.values(LANES)) { if (L.perSec > L.floor) stats.slowed++; L.perSec = Math.max(L.floor, L.perSec * .7); L.tokens = Math.min(L.tokens, 1); }
}
// each answer that comes back fine lets the pace creep back toward where it started
function ease() { pauseMs = Math.max(1500, pauseMs * .97); for (const L of Object.values(LANES)) L.perSec = Math.min(L.base, L.perSec * 1.03); }
let rid = 0;
// Up to six tries, waiting longer each time. A busy node, a dropped connection, a timeout and a node that is a few
// blocks behind are all retried; only an answer from the contract itself (a revert, a refused query) is final, and
// is marked so callers can tell the two apart.
async function rpc(method, params, ms = 25000) {
  const kind = method === 'eth_getLogs' ? 'log' : 'call'; let err;
  for (let tries = 0; tries < 6; tries++) {
    if (tries) { stats.retried++; await new Promise(r => setTimeout(r, [0, 700, 1500, 3000, 5000, 8000][tries] + Math.random() * 500)); }
    await turn(kind);
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
    try {
      stats.calls++; stats.posts++; if (kind === 'log') stats.logs++;
      const r = await fetch(RH_RPC, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++rid, method, params }), signal: ac.signal });
      if (r.status === 429) { slowDown(); err = new Error('http 429'); continue; }
      if (r.status >= 500) { err = new Error('http ' + r.status); continue; }
      const j = await r.json();
      if (j.error) {
        const e = new Error(j.error.message || 'rpc');
        if (j.error.code === 429 || /too many requests|rate.?limit/i.test(e.message)) { slowDown(); err = e; continue; }
        if (/busy|timed? ?out|overload|try again|beyond current head/i.test(e.message)) { err = e; continue; }
        e.final = true; throw e;
      }
      ease(); return j.result;
    } catch (e) { if (e.final) throw e; err = e; }
    finally { clearTimeout(t); }
  }
  stats.gaveUp++; throw err || new Error('rpc');
}
const pad32 = a => '0x' + a.toLowerCase().replace(/^0x/, '').padStart(64, '0');
const word = n => BigInt(n).toString(16).padStart(64, '0');
const hex = n => '0x' + n.toString(16);
function abiString(hex) {
  const b = (hex || '0x').slice(2); if (b.length < 128) return '';
  const len = parseInt(b.slice(64, 128), 16); const h = b.slice(128, 128 + len * 2);
  try { return new TextDecoder().decode(new Uint8Array((h.match(/../g) || []).map(x => parseInt(x, 16)))); } catch (e) { return ''; }
}
// Plain contract calls travel in bundles: calls made within about a tenth of a second of each other go to the node as one
// request of up to 15, so a wallet with hundreds of candidate pieces costs tens of requests, not hundreds.
const BUNDLE = 15, bq = []; let bTimer = 0;
// tokenURI answers can be tens of kilobytes each (whole pictures stored on chain), so they travel four to a bundle
// with a longer wait, on their own queue: fifteen of them in one answer was timing out on slow machines.
const BIG = 4, bigq = []; let bigTimer = 0;
const callBig = (to, data) => new Promise((res, rej) => { bigq.push({ to, data, res, rej }); if (bigq.length >= BIG) flushBig(); else if (!bigTimer) bigTimer = setTimeout(flushBig, 80); });
function flushBig() { clearTimeout(bigTimer); bigTimer = 0; while (bigq.length) sendBundle(bigq.splice(0, BIG), 45000); }
const BUSY = /too many requests|rate.?limit/i, SOFT = /busy|timed? ?out|overload|try again|beyond current head/i;
const call = (to, data) => new Promise((res, rej) => { bq.push({ to, data, res, rej }); if (bq.length >= BUNDLE) flush(); else if (!bTimer) bTimer = setTimeout(flush, 120); });
function flush() { clearTimeout(bTimer); bTimer = 0; while (bq.length) sendBundle(bq.splice(0, BUNDLE)); }
async function sendBundle(items, ms = 25000) {
  let err;
  for (let tries = 0; tries < 6 && items.length; tries++) {
    if (tries) { stats.retried++; await new Promise(r => setTimeout(r, [0, 700, 1500, 3000, 5000, 8000][tries] + Math.random() * 500)); }
    await turn('call');
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
    try {
      stats.calls += items.length; stats.posts++;
      const r = await fetch(RH_RPC, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(items.map((it, i) => ({ jsonrpc: '2.0', id: i, method: 'eth_call', params: [{ to: it.to, data: it.data }, 'latest'] }))), signal: ac.signal });
      if (r.status === 429) { slowDown(); err = new Error('http 429'); continue; }
      if (r.status >= 500) { err = new Error('http ' + r.status); continue; }
      const j = await r.json();
      if (!Array.isArray(j)) { const m = j && j.error && j.error.message || 'rpc'; if (j && j.error && (j.error.code === 429 || BUSY.test(m))) slowDown(); err = new Error(m); continue; }
      const by = new Map(j.map(x => [x.id, x])), again = []; let busy = false;
      items.forEach((it, i) => {
        const x = by.get(i);
        if (!x) again.push(it);
        else if (x.error) { const e = new Error(x.error.message || 'rpc'); if (x.error.code === 429 || BUSY.test(e.message)) { busy = true; again.push(it); } else if (SOFT.test(e.message)) again.push(it); else { e.final = true; it.rej(e); } }
        else it.res(x.result);
      });
      if (busy) slowDown(); else ease();
      items = again; err = new Error(busy ? 'http 429' : 'no answer');
    } catch (e) { err = e; }
    finally { clearTimeout(t); }
  }
  if (items.length) { stats.gaveUp += items.length; items.forEach(it => it.rej(err || new Error('rpc'))); }
}
const nameCache = {};
async function collectionName(c) {
  if (!(c in nameCache)) nameCache[c] = call(c, '0x06fdde03').then(abiString).catch(() => { delete nameCache[c]; return ''; });
  return nameCache[c];
}
// Token metadata is fetched as a plain file, with no Accept header: asked for "application/json", arweave.net answers
// with a wrapper describing the upload (app-name, commitments, data…) instead of the file, which has no image in it.
// That is why no 1KiSS piece could be listed. If a wrapper arrives anyway, the file is inside its "data".
async function metaJSON(url, ms = 10000) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { signal: ac.signal }); if (!r.ok) throw new Error('http ' + r.status);
    let j = await r.json();
    if (j && typeof j.data === 'string' && !j.image && !j.name && ('hashpath' in j || 'commitments' in j)) { try { j = JSON.parse(j.data); } catch (e) { } }
    return j;
  } finally { clearTimeout(t); }
}
async function metaOf(c, id) {
  return metaFromUri(abiString(await callBig(c, '0xc87b56dd' + word(id)).catch(() => callBig(c, '0xc87b56dd' + word(id))).catch(() => '0x')), id);
}
async function metaFromUri(uri, id) {
  if (!uri) return {};
  uri = uri.replace('{id}', BigInt(id).toString(16).padStart(64, '0'));
  if (uri.startsWith('data:application/json')) {
    const body = uri.slice(uri.indexOf(',') + 1);
    try { return JSON.parse(uri.includes(';base64,') ? atob(body) : decodeURIComponent(body)); } catch (e) { return {}; }
  }
  if (!ipfsPath(uri)) {   // two patient tries: a slow phone must not turn a real picture into a stand-in
    for (let k = 0; k < 2; k++) { try { return await metaJSON(ipfs(uri), 20000); } catch (e) { } }
    return {};
  }
  for (let g = gate; g < GATEWAYS.length; g++) {
    try { const j = await metaJSON(ipfs(uri, g), 12000); if (g > gate) gate = g; return j; } catch (e) { }
  }
  return {};
}
const SPAN = 9_000_000;   // the node answers at most 10,000,000 blocks per log query (100,000 if a topic position lists several values)
// The block of each collection's first mint (read from the chain 2026-12-27). Nothing can have been transferred
// before it, so the walk stops there instead of asking about the chain's whole history. Unknown contracts walk to 0.
const BORN = {
  '0xc3652a719ed2b5e2543693a9d7869b93231ba24d': 79586108, '0xb48bfd1d680f1574ce08b1c7733e44b93481578f': 114632719,
  '0x66de4a428a3b890abee81968bcfdb385fe80d22d': 96339118, '0x0861a55142f76834a8aefcde93703be783f583c0': 74924339,
  '0x496f1e53ef6c1af48341b9d0a03249108cf26543': 76177527, '0x42411286529e1da56c7c8c7535737961b2e06955': 108088464,
  '0x2d77097530512dd9d3dbc6e80c36d5c9ce26effb': 82530147, '0x5302e76d96274433f6df5ec44302120c9f862452': 92711746,
  '0x310b033ca8ac980d416342c8706ca48bb484789e': 122467411, '0xfd20d91555977170accf541fb2ba95e16629c5e3': 91876277,
  '0xfd00bb04e370dda273c7a3da7f9d465565a4383c': 66396932, '0xb87522e093858d992b7555077ff3541597deb34e': 41827011,
  '0xbb97f3f1547382bdfa97a26767f67ffe81b9336c': 127361665,
  '0x8215824669c453136cabe59a079c32aca2f87cd5': 35624859, '0x93a3ecadfe057b695fe3a98bbd4fd3e4557ca55d': 74064909,
};
let headCache = null;
// Asks each collection how many the wallet holds (one plain call each) and skips the empty ones. For the rest it
// walks the wallet's incoming Transfer logs newest-first, one 9M-block span at a time, back to the collection's first
// mint, and asks the contract who owns each candidate now. Where a wallet received more than a dozen in one span
// (a trader's, a creator's) its outgoing logs for that span are read too, so only pieces it may still hold are asked about.
// Pieces stream to onItem as they are found.
// The returned list also carries: failed (collections that could not be read, so the answer is incomplete),
// down (the node did not answer at all), held (how many the collections say the wallet holds), unlisted (held
// pieces no Transfer log was found for) and report (what happened, for the console and the "Copy details" link).
export async function rhPartnerNfts(addr, contracts, max = 40, onItem = () => {}, known = null) {
  const chain = CHAINS[0], out = [], owner = pad32(addr), t0 = Date.now(), before = { ...stats };
  out.failed = []; out.down = false; out.held = 0; out.unlisted = 0; out.unchecked = false;
  const rows = [], finish = () => {
    const d = {}; for (const k in stats) d[k] = stats[k] - before[k];
    out.report = { wallet: addr, seconds: +((Date.now() - t0) / 1000).toFixed(1), ...d, down: out.down, held: out.held, listed: out.length, unlisted: out.unlisted, collections: rows };
    return out;
  };
  let head;
  try { head = await (headCache || (headCache = rpc('eth_blockNumber', []).then(h => parseInt(h, 16)))); }
  catch (e) {
    headCache = null; out.down = true; out.error = String(e && e.message || e);
    // the chain did not answer at all: a complete answer from the index still stands, unchecked
    if (known && !known.more) { for (const c of contracts) for (const x of known.by[c.toLowerCase()] || []) out.push(x); out.unchecked = true; }
    else out.failed = contracts.slice();
    return finish();
  }
  await Promise.all(contracts.map(async c => {
    const row = { contract: c, name: '', holds: null, listed: 0, spans: 0, from: '', error: '' }; rows.push(row);
    const idx = known ? known.by[c.toLowerCase()] || [] : null;
    let bal;
    try { bal = Number(BigInt((await call(c, '0x70a08231' + owner.slice(2))) || '0x0')); }
    catch (e) {
      row.error = 'balanceOf: ' + String(e.message).slice(0, 80);
      if (e.final) return;
      if (idx && !known.more) { for (const x of idx) out.push(x); row.listed = idx.length; row.from = 'index, unchecked'; out.unchecked = true; }
      else out.failed.push(c);
      return;
    }
    row.holds = bal; if (!bal) return;
    out.held += bal;
    // the index lists exactly as many as the contract says the wallet holds: take them, no walk needed
    if (idx && idx.length === bal) { for (const x of idx) out.push(x); row.listed = bal; row.from = 'index'; collectionName(c).then(n => { row.name = n; }); return; }
    row.from = idx ? `chain (index had ${idx.length})` : 'chain';
    const want = Math.min(bal, max), seen = new Set(), jobs = []; let mine = 0, gap = false;
    const coll = collectionName(c); coll.then(n => { row.name = n; });
    const take = async id => {
      const md = await metaOf(c, id), name = await coll;
      const x = { kind: 'nft', chain: chain.id, contract: c.toLowerCase(), id, name: String(md.name || `${name || 'Token'} #${id}`).slice(0, 60), collection: name.slice(0, 60), img: ipfs(md.image || md.image_url || md.imageUrl || '') };
      out.push(x); row.listed++; onItem(x);
    };
    const born = BORN[c.toLowerCase()] || 0, pos = l => parseInt(l.blockNumber, 16) * 1e5 + parseInt(l.logIndex, 16);
    for (let top = head; top >= born && mine < want; top -= SPAN) {
      // the newest span ends at 'latest', not at a number: the node is several machines, and one a few blocks behind refuses a range past its own head
      const range = { fromBlock: hex(Math.max(born, top - SPAN + 1)), toBlock: top === head ? 'latest' : hex(top), address: c };
      row.spans++;
      let ins, lastOut = null;
      try {
        ins = (await rpc('eth_getLogs', [{ ...range, topics: [TRANSFER, null, owner] }], 40000)).filter(l => l.topics.length === 4);
        if (ins.length > 12) { lastOut = {}; for (const l of (await rpc('eth_getLogs', [{ ...range, topics: [TRANSFER, owner] }], 40000))) if (l.topics.length === 4) { const id = BigInt(l.topics[3]).toString(); lastOut[id] = Math.max(lastOut[id] || 0, pos(l)); } }
      } catch (e) { gap = true; row.error = 'logs: ' + String(e.message).slice(0, 80); continue; }
      const cands = [];
      for (const l of ins.sort((a, b) => pos(b) - pos(a))) {
        const id = BigInt(l.topics[3]).toString(); if (seen.has(id)) continue; seen.add(id);
        if (lastOut && lastOut[id] > pos(l)) continue;   // it left again after it last arrived
        cands.push(id);
      }
      // the contract has the last word on who holds each one now
      await Promise.all(cands.map(async id => {
        let now; try { now = await call(c, '0x6352211e' + word(id)); } catch (e) { if (!e.final) { gap = true; row.error = 'ownerOf: ' + String(e.message).slice(0, 80); } return; }
        if ((now || '').toLowerCase() !== owner || mine >= want) return;
        mine++; jobs.push(take(id).catch(() => {}));
      }));
    }
    if (gap) out.failed.push(c); else if (mine < want) out.unlisted += want - mine;
    await Promise.all(jobs);
  }));
  return finish();
}
export async function rhTokenInstance(contract, id) {
  const [md, coll] = await Promise.all([metaOf(contract, id), collectionName(contract)]);
  return { kind: 'nft', chain: 'rh', contract: contract.toLowerCase(), id: String(id), name: String(md.name || `${coll || 'Token'} #${id}`).slice(0, 60), collection: coll.slice(0, 60), img: ipfs(md.image || md.image_url || '') };
}

// ---- Ethereum, for partner collections that live there (Foxes) ----
// Read-only calls to public Ethereum nodes (both send CORS headers; checked 2026-12-27). Far fewer calls than on
// Robinhood Chain: one count per collection, and only if OpenSea's list disagrees with it, a scan of the collection.
const ETH_RPCS = ['https://ethereum-rpc.publicnode.com', 'https://cloudflare-eth.com'];
const MULTICALL3 = '0xca11bde05977b3631167028862be2a173976ca11';   // the standard Multicall3 deployment
async function ethCall(to, data, ms = 20000) {
  let err;
  for (let k = 0; k < ETH_RPCS.length * 2; k++) {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(ETH_RPCS[k % ETH_RPCS.length], { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++rid, method: 'eth_call', params: [{ to, data }, 'latest'] }), signal: ac.signal });
      if (!r.ok) { err = new Error('http ' + r.status); continue; }
      const j = await r.json();
      if (j.error) { err = new Error(j.error.message || 'rpc'); if (/revert/i.test(err.message)) { err.final = true; throw err; } continue; }
      return j.result;
    } catch (e) { if (e.final) throw e; err = e; }
    finally { clearTimeout(t); }
  }
  throw err || new Error('rpc');
}
// Every token id in 0..maxId that `owner` (a 32-byte padded address) holds: ownerOf for each id, 500 to a Multicall3 request.
async function ethOwned(c, owner, maxId) {
  const mine = [], target = word(BigInt(c)), each = 32 * 6;   // target, allowFailure, offset, length, 2 words of call data
  const jobs = [];
  for (let from = 0; from <= maxId; from += 500) jobs.push((async () => {
    const ids = []; for (let i = from; i <= Math.min(from + 499, maxId); i++) ids.push(i);
    let head = '', tail = '';
    ids.forEach((id, i) => { head += word(32 * ids.length + i * each); tail += target + word(1) + word(96) + word(36) + ('6352211e' + word(id)).padEnd(128, '0'); });
    const b = (await ethCall(MULTICALL3, '0x82ad56cb' + word(32) + word(ids.length) + head + tail, 30000)).slice(2), W = i => b.slice(i * 64, i * 64 + 64);
    ids.forEach((id, i) => {
      const at = parseInt(W(2 + i), 16) / 32 + 2; if (parseInt(W(at), 16) !== 1) return;          // the call failed: no such token
      const d = parseInt(W(at + 1), 16) / 32 + at; if (parseInt(W(d), 16) < 32) return;
      if ('0x' + W(d + 1) === owner) mine.push(String(id));
    });
  })());
  await Promise.all(jobs);
  return mine.sort((a, b) => a - b);
}
export async function ethTokenInstance(contract, id, coll = '') {
  const md = await metaFromUri(abiString(await ethCall(contract, '0xc87b56dd' + word(id)).catch(() => '0x')), id);
  return { kind: 'nft', chain: 'eth', contract: contract.toLowerCase(), id: String(id), name: String(md.name || `${coll || 'Token'} #${id}`).slice(0, 60), collection: coll.slice(0, 60), img: ipfs(md.image || md.image_url || '') };
}
// The pieces `addr` holds in partner collections on Ethereum. `projects` are PROJECTS entries with chain 'eth';
// `known` is the index's Ethereum answer ({ok, by}) or null. The contract's own count decides, as on Robinhood Chain.
// Returns the list plus failed (contracts that could not be checked) and rows (for the report).
export async function ethPartnerNfts(addr, projects, max = 40, known = null) {
  const out = [], owner = pad32(addr); out.failed = []; out.rows = []; out.held = 0;
  await Promise.all(projects.flatMap(p => (p.contracts || []).map(async c => {
    const row = { contract: c, name: p.name + ' (Ethereum)', holds: null, listed: 0, spans: 0, from: '', error: '' }; out.rows.push(row);
    const idx = known && known.ok ? known.by[c.toLowerCase()] || [] : null;
    const take = (list, from) => { for (const x of list) out.push(x); row.listed = list.length; row.from = from; };
    let bal;
    try { bal = Number(BigInt((await ethCall(c, '0x70a08231' + owner.slice(2))) || '0x0')); }
    catch (e) { row.error = 'balanceOf: ' + String(e.message).slice(0, 80); if (idx) take(idx, 'index, unchecked'); else out.failed.push(c); return; }
    row.holds = bal; if (!bal) return;
    out.held += bal;
    if (idx && idx.length === bal) return take(idx, 'index');
    if (!p.maxId) { if (idx) take(idx, 'index, count differs'); out.failed.push(c); return; }
    let ids;
    try { ids = await ethOwned(c, owner, p.maxId); }
    catch (e) { row.error = 'scan: ' + String(e.message).slice(0, 80); if (idx) take(idx, 'index, count differs'); out.failed.push(c); return; }
    const have = new Map((idx || []).map(x => [x.id, x]));
    const list = await Promise.all(ids.slice(0, max).map(id => have.get(id) || ethTokenInstance(c, id, p.name).catch(() => ({ kind: 'nft', chain: 'eth', contract: c.toLowerCase(), id, name: `${p.name} #${id}`, collection: p.name, img: '' }))));
    take(list, idx ? `chain scan (index had ${idx.length})` : 'chain scan');
  })));
  return out;
}

// Loads an image WebGL may use. Falls back to a CORS image proxy when the host sends no CORS headers.
export function proxied(u, w = 640) { return `https://images.weserv.nl/?url=${encodeURIComponent(u.replace(/^https?:\/\//, ''))}&w=${w}&h=${Math.round(w * 1.25)}&fit=inside&output=png`; }
export function loadImage(src) {
  const one = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
  if (src.startsWith('data:') || src.startsWith('blob:')) return one(src).then(shrink);
  if (src.startsWith('data:image/svg')) return one(src);
  // an IPFS picture walks the gateways; anything else gets one try through the CORS image proxy
  src = ipfs(src);
  if (/^https:\/\/[a-z0-9]+\.seadn\.io\//.test(src) && !src.includes('?')) src += '?w=750';   // OpenSea's image host serves 500px unless asked
  const walk = u => one(u).catch(e => { const next = otherGateway(u); if (next) return walk(next); if (ipfsPath(u)) throw e; return one(proxied(u)); });
  return walk(src).then(shrink);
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
