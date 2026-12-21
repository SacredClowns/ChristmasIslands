// Read-only wallet lookups on Robinhood Chain via its Blockscout explorer. Nothing is signed or sent.
export const EXPLORER = 'https://robinhoodchain.blockscout.com';
export const CHAIN_NAME = 'Robinhood Chain';

export function ipfs(u) {
  if (!u || typeof u !== 'string') return '';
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

function itemOf(it) {
  const md = it.metadata || {};
  const img = ipfs(it.image_url || md.image || md.image_url || '');
  const tok = it.token || {};
  return {
    contract: tok.address_hash || tok.address || '', id: String(it.id ?? ''),
    name: md.name || `${tok.name || 'Token'} #${it.id}`, collection: tok.name || '',
    img, anim: ipfs(it.animation_url || md.animation_url || ''),
  };
}

export async function walletNfts(addr, pageParams) {
  let url = `${EXPLORER}/api/v2/addresses/${addr}/nft?type=ERC-721%2CERC-1155`;
  if (pageParams) url += '&' + new URLSearchParams(pageParams).toString();
  const r = await fetch(url, { headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error('explorer ' + r.status);
  const j = await r.json();
  return { items: (j.items || []).map(itemOf).filter(x => x.img), next: j.next_page_params || null };
}

export async function tokenInstance(contract, id) {
  const r = await fetch(`${EXPLORER}/api/v2/tokens/${contract}/instances/${id}`, { headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error('explorer ' + r.status);
  const j = await r.json();
  if (!j.token) j.token = { address_hash: contract };
  return itemOf(j);
}

// Loads an image that WebGL may use. Falls back to a CORS image proxy when the host does not send CORS headers.
export function loadImage(src) {
  const proxied = u => `https://images.weserv.nl/?url=${encodeURIComponent(u.replace(/^https?:\/\//, ''))}&w=640&h=800&fit=inside&output=png`;
  const one = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
  if (src.startsWith('data:') || src.startsWith('blob:')) return one(src);
  return one(src).catch(() => one(proxied(src)));
}
