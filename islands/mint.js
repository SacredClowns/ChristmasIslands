/* Christmas Islands · island minting and on-chain piece viewer (no library).
   Loaded by every island page (see games-source/src/boot.js). Talks to the IslandRites contract on
   Robinhood Chain through the public RPC for reads and the player's wallet for the mint.
   - Mint: the reveal's "Mint with your Ferry Ticket" button -> CIChain.mint(E.rv)
   - View: islands/N/?piece=TOKENID redraws a minted piece from its on-chain play record. */
(function () {
  'use strict';
  const BASE = window.CI_ISLAND ? '../../' : '../';
  const SEL = { mint: '0x93779283', ownerOf: '0x6352211e', ticketUsed: '0x46e91062', tokenURI: '0xc87b56dd', price: '0xa035b1fe', paused: '0x5c975abb' };
  const T_TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
  const T_RITE = '0x1ffc3862c234a748a2bd51889474c205f5a2675d57d13f48fefe7aaa67d74241';
  const T_DATA = '0x1302590bd8c28769d0351f7dba6465d31842a7df83d62da387b4e0fdffa446dc';
  const FINISH = ['Frost', 'Silver', 'Gilded', 'Starlit'];
  const IDK = 100000; // token id = island * IDK + edition
  let CFG = null;
  const TEST = /[?&]testnet\b/.test(location.search); // ?testnet uses config.json's testnet block (practice runs)
  const cfg = () => CFG || (CFG = fetch(BASE + 'config.json', { cache: 'no-store' }).then(r => r.json()).then(c => TEST ? (c.testnet || {}) : c).catch(() => ({})));

  /* ---------- encoding ---------- */
  const hex = n => '0x' + BigInt(n).toString(16);
  const word = n => BigInt(n).toString(16).padStart(64, '0');
  const addrWord = a => a.toLowerCase().replace(/^0x/, '').padStart(64, '0');
  const bytesHex = u8 => Array.from(u8, b => b.toString(16).padStart(2, '0')).join('');
  const hexBytes = h => { h = h.replace(/^0x/, ''); const u = new Uint8Array(h.length / 2); for (let i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; };
  const dyn = u8 => word(u8.length) + bytesHex(u8).padEnd(Math.ceil(u8.length / 32) * 64, '0');
  function encMint(island, ticket, title, finish, score, data) {
    const t = new TextEncoder().encode(title), tTail = dyn(t), dTail = dyn(data);
    const head = word(island) + word(ticket) + word(6 * 32) + word(finish) + word(score) + word(6 * 32 + tTail.length / 2);
    return SEL.mint + head + tTail + dTail;
  }
  function decString(h) { const u = hexBytes(h), off = Number(BigInt('0x' + bytesHex(u.slice(0, 32)))), len = Number(BigInt('0x' + bytesHex(u.slice(off, off + 32)))); return new TextDecoder().decode(u.slice(off + 32, off + 32 + len)); }
  function decBytesLog(h) { return decString(h); }

  /* Play record: version byte 1 = deflate-raw JSON, 0 = plain JSON (browsers without CompressionStream). */
  async function pack(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'function') {
      try { const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); const o = new Uint8Array(z.length + 1); o[0] = 1; o.set(z, 1); return o; } catch (e) { }
    }
    const o = new Uint8Array(raw.length + 1); o[0] = 0; o.set(raw, 1); return o;
  }
  async function unpack(u8) {
    let body = u8.slice(1);
    if (u8[0] === 1) body = new Uint8Array(await new Response(new Blob([body]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    return JSON.parse(new TextDecoder().decode(body));
  }
  /* Titles go into on-chain JSON: printable, no quotes or backslashes, at most 64 bytes. */
  function cleanTitle(s) {
    s = String(s || 'Untitled').replace(/[\u0000-\u001f\u007f"\\]/g, '').replace(/[\u201c\u201d]/g, '').trim() || 'Untitled';
    const enc = new TextEncoder(); while (enc.encode(s).length > 64) s = s.slice(0, -1);
    return s.trim();
  }

  /* ---------- rpc + wallet ---------- */
  async function rpc(method, params) {
    const c = await cfg();
    const r = await fetch(c.rpc, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
    const j = await r.json(); if (j.error) throw new Error(j.error.message); return j.result;
  }
  const call = (to, data) => rpc('eth_call', [{ to, data }, 'latest']);
  const found = [];
  window.addEventListener('eip6963:announceProvider', e => found.push(e.detail));
  window.dispatchEvent(new Event('eip6963:requestProvider'));
  const wallet = () => (found[0] && found[0].provider) || window.ethereum || null;
  async function connect() {
    const c = await cfg(), w = wallet();
    if (!w) throw new Error('No wallet found. Open this page in the Robinhood Wallet, MetaMask or Coinbase Wallet browser, or add a wallet extension.');
    const acc = await w.request({ method: 'eth_requestAccounts' }); if (!acc || !acc[0]) throw new Error('The wallet did not share an account.');
    const want = hex(c.chainId);
    if ((await w.request({ method: 'eth_chainId' })) !== want) {
      try { await w.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: want }] }); }
      catch (err) {
        if (err && (err.code === 4902 || /unrecognized|not added|unknown chain/i.test(err.message || ''))) await w.request({ method: 'wallet_addEthereumChain', params: [{ chainId: want, chainName: c.chainName, nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: [c.rpc], blockExplorerUrls: [c.explorer] }] });
        else throw new Error('Switch your wallet to ' + c.chainName + ' to mint.');
      }
    }
    return acc[0];
  }
  /* Ferry Tickets this address holds now (transfers included), oldest first. */
  async function ticketsOf(addr) {
    const c = await cfg();
    const logs = await rpc('eth_getLogs', [{ address: c.ticket, fromBlock: hex(c.fromBlock || 0), toBlock: 'latest', topics: [T_TRANSFER, null, '0x' + addrWord(addr)] }]);
    const ids = [...new Set(logs.map(l => Number(BigInt(l.topics[3]))))].sort((a, b) => a - b), mine = [];
    for (const id of ids) { const o = await call(c.ticket, SEL.ownerOf + word(id)).catch(() => null); if (o && '0x' + o.slice(-40) === addr.toLowerCase()) mine.push(id); }
    return mine;
  }

  /* ---------- mint ---------- */
  const $ = s => document.querySelector(s);
  function say(s) { const t = $('#toast'); if (!t) return; t.textContent = s; t.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => t.classList.remove('on'), 6000); }
  function note(s, href) { const n = $('#rv-note'); if (!n) return; n.textContent = s; if (href) { const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' View it on the explorer ›'; a.style.color = 'inherit'; n.append(a); } }
  const KEY = 'ci_minted_v1';
  const mintedLog = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { return {} } };

  async function mint(rv) {
    const c = await cfg(), btn = $('#rv-mint');
    if (!c.rites || !c.ticket) return say('The island mint switches on with the Islands contract. Your piece is kept on this device until then.');
    if (!rv || !rv.meta || rv.meta.no === 'PREVIEW') return say('Play the island through, without skipping, to mint.');
    const island = rv.is.i, label = btn.textContent;
    const busy = s => { btn.disabled = true; btn.textContent = s; };
    try {
      busy('Connecting wallet…');
      const me = await connect();
      busy('Finding your Ferry Ticket…');
      const tickets = await ticketsOf(me);
      if (!tickets.length) { btn.disabled = false; btn.textContent = label; note('This wallet has no Ferry Ticket yet. Claim one at the Harbor booth, then come back and mint this piece. It is kept on this device meanwhile.'); return say('You need a Ferry Ticket to mint. Claim one at the Harbor.'); }
      let ticket = null;
      for (const id of tickets) { const u = await call(c.rites, SEL.ticketUsed + word(island) + word(id)); if (BigInt(u) === 0n) { ticket = id; break; } }
      if (ticket == null) { btn.textContent = 'Already minted with your ticket'; note('Each Ferry Ticket mints one piece per island, and yours has minted this island.'); return; }
      const [price, paused] = await Promise.all([call(c.rites, SEL.price), call(c.rites, SEL.paused)]);
      if (BigInt(paused) === 1n) throw new Error('Island minting is paused for a moment. Try again shortly.');
      busy('Sealing your piece…');
      const data = await pack({ v: 1, rec: rv.rec, combo: rv.meta.combo || 0 });
      const tx = { from: me, to: c.rites, value: hex(BigInt(price)), data: encMint(island, ticket, cleanTitle(rv.meta.name), Math.max(0, FINISH.indexOf(rv.meta.rank)), Math.min(4294967295, Math.max(0, Math.round(rv.meta.score || 0))), data) };
      const w = wallet();
      try { tx.gas = hex(Math.ceil(Number(BigInt(await w.request({ method: 'eth_estimateGas', params: [tx] }))) * 1.3)); }
      catch (e) { throw new Error('The island would refuse this mint: the island may not be open yet, its pieces may all be minted, or the wallet is short of ETH for gas.'); }
      busy('Confirm in your wallet…');
      const hash = await w.request({ method: 'eth_sendTransaction', params: [tx] });
      busy('Minting on Robinhood Chain…');
      let rc = null; for (let i = 0; i < 120 && !rc; i++) { rc = await rpc('eth_getTransactionReceipt', [hash]).catch(() => null); if (!rc) await new Promise(r => setTimeout(r, 1500)); }
      if (!rc) { btn.textContent = 'Minting… check your wallet'; note('Still confirming. The piece lands in your wallet once the transaction confirms.', c.explorer + '/tx/' + hash); return; }
      if (rc.status !== '0x1') throw new Error('The mint failed on chain. Nothing was taken but gas.');
      const ev = rc.logs.find(l => l.topics[0] === T_RITE && l.address.toLowerCase() === c.rites.toLowerCase());
      const tokenId = ev ? Number(BigInt(ev.topics[1])) : null, edition = tokenId ? tokenId % IDK : null;
      const L = mintedLog(); L[island] = { tokenId, hash, ticket, at: Date.now() }; try { localStorage.setItem(KEY, JSON.stringify(L)) } catch (e) { }
      btn.textContent = 'Minted · No. ' + String(edition).padStart(3, '0');
      note('Minted with Ferry Ticket #' + ticket + '. It lives on Robinhood Chain now, play record and all.', c.explorer + '/tx/' + hash);
      say('Minted. Your piece is in your wallet.');
    } catch (e) {
      btn.disabled = false; btn.textContent = label;
      const m = (e && (e.code === 4001 || /reject|denied|cancel/i.test(e.message || ''))) ? 'No problem. Nothing was sent.' : (e && e.message) || 'Something went wrong.';
      say(m);
    }
  }

  /* Keep the reveal's mint button honest about pieces already minted from this device. */
  let lastRv = null;
  setInterval(() => {
    const E = window.CI && window.CI.E; if (!E || E.mode !== 'reveal' || E.rv === lastRv) return; lastRv = E.rv;
    const rv = E.rv; if (!rv || rv.viewed) return;
    const L = mintedLog()[rv.is.i]; if (!L || !L.tokenId || rv.fresh) return;
    const b = $('#rv-mint'); b.disabled = true; b.textContent = 'Minted · No. ' + String(L.tokenId % IDK).padStart(3, '0');
  }, 400);

  /* ---------- viewer: ?piece=TOKENID ---------- */
  async function view(tokenId) {
    const c = await cfg(); if (!c.rites) return;
    const t = '0x' + word(tokenId);
    const [rite, dat] = await Promise.all([
      rpc('eth_getLogs', [{ address: c.rites, fromBlock: hex(c.ritesFromBlock || c.fromBlock || 0), toBlock: 'latest', topics: [T_RITE, t] }]),
      rpc('eth_getLogs', [{ address: c.rites, fromBlock: hex(c.ritesFromBlock || c.fromBlock || 0), toBlock: 'latest', topics: [T_DATA, t] }])
    ]);
    if (!rite.length || !dat.length) return say('This piece was not found on chain.');
    const uri = decString(await call(c.rites, SEL.tokenURI + word(tokenId)));
    const j = JSON.parse(decodeURIComponent(escape(atob(uri.split(',')[1]))));
    const attr = k => (j.attributes.find(a => a.trait_type === k) || {}).value;
    const pkt = await unpack(hexBytes(decBytesLog(dat[0].data)));
    const island = Math.floor(tokenId / IDK), edition = tokenId % IDK, CI = window.CI;
    const wait = () => new Promise(r => { const k = () => (window.CI && window.CI.reveal) ? r() : setTimeout(k, 100); k(); });
    await wait();
    const is = CI.ISLES[island];
    const meta = { name: j.name.split(' · No.')[0], rank: attr('Finish') || 'Frost', score: +attr('Score') || 0, combo: pkt.combo || 0, no: 'No. ' + String(edition).padStart(3, '0'), at: 0 };
    CI.arrive(island); CI.reveal(is, pkt.rec, meta, false);
    CI.E.rv.viewed = true;
    const b = $('#rv-mint'); b.disabled = true; b.textContent = 'No. ' + String(edition).padStart(3, '0') + ' · on Robinhood Chain';
    const k = $('#rv-k'); if (k) k.textContent = 'Island ' + ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][island] + ' · ' + is.n + ' · minted with Ferry Ticket ' + (attr('Ferry Ticket') || '');
    note('This piece was redrawn from the play record stored on Robinhood Chain.', c.explorer + '/token/' + c.rites + '/instance/' + tokenId);
  }
  const q = /[?&]piece=(\d+)/.exec(location.search);
  if (q) view(+q[1]).catch(e => say('Could not load this piece: ' + e.message));

  window.CIChain = { mint, view, pack, unpack, encMint, cleanTitle };
})();
