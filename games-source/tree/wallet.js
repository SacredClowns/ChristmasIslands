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

// Loads an image WebGL may use. Falls back to a CORS image proxy when the host sends no CORS headers.
export function proxied(u, w = 640) { return `https://images.weserv.nl/?url=${encodeURIComponent(u.replace(/^https?:\/\//, ''))}&w=${w}&h=${Math.round(w * 1.25)}&fit=inside&output=png`; }
export function loadImage(src) {
  const one = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
  if (src.startsWith('data:') || src.startsWith('blob:')) return one(src);
  if (src.startsWith('data:image/svg')) return one(src);
  return one(src).catch(() => one(proxied(src)));
}
