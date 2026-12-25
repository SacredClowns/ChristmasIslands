/* Captain's Cabin: owner tools for the Christmas Islands contracts on Robinhood Chain.
   Build: see contracts/README.md (esbuild bundles ethers + both contract artifacts into captain/captain.js). */
import { BrowserProvider, ContractFactory, Contract, parseEther, formatEther, isAddress } from 'ethers';
import FT from '../FerryTicket.json';
import RT from '../IslandRites.json';
import RG from '../RabbitGate.json';
import TR from '../TestRabbits.json';

const NETS = {
  4663: { chainId: 4663, chainName: 'Robinhood Chain', rpc: 'https://rpc.mainnet.chain.robinhood.com', explorer: 'https://robinhoodchain.blockscout.com' },
  46630: { chainId: 46630, chainName: 'Robinhood Chain Testnet', rpc: 'https://rpc.testnet.chain.robinhood.com', explorer: 'https://explorer.testnet.chain.robinhood.com' }
};
const SITE = 'https://christmasislands.co/';
const DEC13 = 1797138000; // 2026-12-13 00:00 ET
const RABBITS = '0xb87522e093858d992b7555077ff3541597deb34e'; // Robin Rabbits on Robinhood Chain (from the tree page's collection list)
const OPENSEA_CONDUIT = '0x1E0049783F008A0085193E00003D00cd54003c71'; // the contract OpenSea listings approve
const qs = new URLSearchParams(location.search);
const TEST = qs.has('testnet');
const $ = s => document.querySelector(s);
const log = m => { const p = document.createElement('div'); p.textContent = new Date().toLocaleTimeString() + '  ' + m; $('#log').insertBefore(p, $('#log').firstChild); };
const err = e => (e && (e.shortMessage || e.reason || e.message)) || String(e);
let CFG, NET, prov, signer, me, ticket, rites, gate, usd = null;

async function loadCfg() {
  let c = {}; try { c = await (await fetch('../config.json', { cache: 'no-store' })).json(); } catch (e) { }
  if (TEST) c = { ...(c.testnet || {}) };
  NET = NETS[TEST ? 46630 : 4663];
  // Deploys done from this browser but not yet published to config.json still count.
  const saved = JSON.parse(localStorage.getItem('captain-' + NET.chainId) || '{}');
  CFG = { ...NET, ticket: null, rites: null, gate: null, rabbits: null, fromBlock: 0, ...saved, ...Object.fromEntries(Object.entries(c).filter(([, v]) => v != null && v !== 0)) };
  $('#net').textContent = NET.chainName + ' (chain ' + NET.chainId + ')' + (TEST ? ' · practice run, no real money' : ' · real ETH');
  $('#netswitch').href = TEST ? './' : './?testnet';
  $('#netswitch').textContent = TEST ? 'Switch to mainnet' : 'Practice on testnet first';
}
const save = () => localStorage.setItem('captain-' + NET.chainId, JSON.stringify({ ticket: CFG.ticket, rites: CFG.rites, gate: CFG.gate, rabbits: CFG.rabbits, fromBlock: CFG.fromBlock, ritesFromBlock: CFG.ritesFromBlock }));

async function ethUsd() { try { const r = await fetch('https://api.coinbase.com/v2/prices/ETH-USD/spot'); return parseFloat((await r.json()).data.amount); } catch (e) { return null; } }
const weiFor = d => parseEther((d / usd).toFixed(9));

async function connect() {
  if (!window.ethereum) throw new Error('No wallet in this browser. Open this page in a browser with MetaMask, Coinbase Wallet or Robinhood Wallet.');
  prov = new BrowserProvider(window.ethereum); await prov.send('eth_requestAccounts', []);
  const want = '0x' + NET.chainId.toString(16);
  try { await prov.send('wallet_switchEthereumChain', [{ chainId: want }]); }
  catch (e) { await prov.send('wallet_addEthereumChain', [{ chainId: want, chainName: NET.chainName, nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: [NET.rpc], blockExplorerUrls: [NET.explorer] }]); }
  prov = new BrowserProvider(window.ethereum); signer = await prov.getSigner(); me = await signer.getAddress();
  const bal = await prov.getBalance(me);
  $('#who').textContent = `${me} · ${(+formatEther(bal)).toFixed(5)} ETH on ${NET.chainName}`;
  if (!$('#royalty').value) $('#royalty').value = me;
  bind(); status();
}
function bind() {
  ticket = CFG.ticket ? new Contract(CFG.ticket, FT.abi, signer || prov) : null;
  rites = CFG.rites ? new Contract(CFG.rites, RT.abi, signer || prov) : null;
  gate = CFG.gate ? new Contract(CFG.gate, RG.abi, signer || prov) : null;
}
const iso = t => new Date(t * 1000).toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }) + ' ET';

async function status() {
  const out = [];
  if (ticket) {
    try {
      const [p, s, o, bal, paused, opens, exps] = await Promise.all([ticket.price(), ticket.totalSupply(), ticket.owner(), prov.getBalance(CFG.ticket), ticket.paused(), ticket.boardingOpens(), ticket.experienceCount()]);
      out.push(`FERRY TICKET ${CFG.ticket}\nOwner ${o}\nPrice ${formatEther(p)} ETH${usd ? ` (about $${(+formatEther(p) * usd).toFixed(2)})` : ''}\nIssued ${s} / 333\nBoarding opens ${iso(Number(opens))}${paused ? ' · not boarding right now' : ' · BOARDING'}\nSales waiting to withdraw ${formatEther(bal)} ETH\nExperiences registered ${exps}`);
    } catch (e) { out.push('Ferry Ticket: could not read (' + err(e) + ')'); }
  } else out.push('Ferry Ticket: not deployed on this network yet.');
  if (rites) {
    try {
      const [first, closes, caps, mintedAll, p, paused, total, g, o, wl, rs] = await Promise.all([rites.opens(), rites.closes(), rites.caps(), rites.mintedAll(), rites.price(), rites.paused(), rites.totalMinted(), rites.gate(), rites.owner(), rites.walletLimit(), rites.resealOpen()]);
      out.push(`ISLANDS ${CFG.rites}\nOwner ${o}\nGate (who may mint) ${g}${CFG.gate && g.toLowerCase() === CFG.gate.toLowerCase() ? ' (your rabbit gate ✓)' : ' (NOT the gate below)'}\nThe whole island opens ${iso(Number(first))}${Number(closes) ? ', closes ' + iso(Number(closes)) : ', no closing time'}\nMinted / cap per island (I to XII): ${Array.from(caps).map((c, i) => `${mintedAll[i]}/${c}`).join('  ')}\nOne key mints once per island. Per wallet per island: ${Number(wl) ? wl : 'no limit'}\nHolders can replay and update their piece: ${rs ? 'yes' : 'no'}\nMint price ${p === 0n ? 'free (gas only)' : formatEther(p) + ' ETH'}${paused ? ' · PAUSED' : ''}\nPieces minted ${total}`);
    } catch (e) { out.push('Islands: could not read (' + err(e) + ')'); }
  } else out.push('Islands: not deployed on this network yet.');
  if (gate) {
    try {
      const [rb, n, root, kn] = await Promise.all([gate.rabbits(), gate.marketCount(), gate.root(), gate.keyName()]);
      const ms = await Promise.all(Array.from({ length: Number(n) }, (_, i) => gate.markets(i)));
      const codes = await Promise.all(ms.map(m => prov.getCode(m).catch(() => '0x')));
      out.push(`RABBIT GATE ${CFG.gate}\nKey: ${kn} ${rb}\nA rabbit is refused if it is approved to anyone, or its holder has approved one of these marketplaces:\n${ms.map((m, i) => '  ' + m + (m.toLowerCase() === OPENSEA_CONDUIT.toLowerCase() ? ' (OpenSea)' : '') + (codes[i] === '0x' ? ' · NOT FOUND on this chain' : ' · found on this chain')).join('\n') || '  none set'}\nSnapshot of unlisted rabbits: ${/^0x0+$/.test(root) ? 'not in use' : root}`);
    } catch (e) { out.push('Rabbit gate: could not read (' + err(e) + ')'); }
  } else out.push('Rabbit gate: not deployed on this network yet.');
  $('#stat').textContent = out.join('\n\n');
  const done = CFG.gate && CFG.rites;
  $('#launch').textContent = done ? 'Both contracts are launched' : CFG.gate ? 'Finish the launch (Islands contract)' : 'Launch: deploy the rabbit gate and the Islands contract';
  $('#launch').disabled = !!done;
  showConfig();
}
function showConfig() {
  if (!CFG.gate && !CFG.ticket) return;
  const c = { chainId: NET.chainId, chainName: NET.chainName, rpc: NET.rpc, explorer: NET.explorer, ticket: CFG.ticket || null, fromBlock: CFG.fromBlock || 0, rites: CFG.rites || null, ritesFromBlock: CFG.ritesFromBlock || 0, gate: CFG.gate || null, rabbits: CFG.rabbits || null };
  $('#out').textContent = (TEST ? 'TESTNET ' : '') + 'config.json\n' + JSON.stringify(c, null, 1);
  $('#outbox').style.display = 'block';
}
function opensAt(id) {
  const v = $(id).value; if (!v) return DEC13;
  // the input is New York wall time
  const [d, t] = v.split('T'), [Y, M, D] = d.split('-').map(Number), [h, m] = t.split(':').map(Number);
  return Math.round(Date.UTC(Y, M - 1, D, h + 5, m) / 1000); // EST (UTC-5) all December
}

const addrs = v => v.split(/[\s,]+/).filter(Boolean);
async function launch() {
  if (!signer) await connect();
  const royalty = $('#royalty').value.trim(); if (!isAddress(royalty)) throw new Error('Royalty address is not a valid address.');
  if (!CFG.gate) {
    const rb = $('#rabbits').value.trim(), ms = addrs($('#markets').value);
    if (!isAddress(rb)) throw new Error('The Robin Rabbits address is not a valid address.');
    if (ms.some(m => !isAddress(m))) throw new Error('One of the marketplace addresses is not a valid address.');
    if ((await prov.getCode(rb)) === '0x') throw new Error('There is no contract at the Robin Rabbits address on ' + NET.chainName + '. Check the address' + (TEST ? ', or press "Make practice rabbits" first.' : '.'));
    const missing = []; for (const m of ms) if ((await prov.getCode(m)) === '0x') missing.push(m);
    if (missing.length) log('Note: no contract found at ' + missing.join(', ') + ' on ' + NET.chainName + '. A marketplace that is not on this chain cannot hold a listing here, so this address will never refuse anyone. You can change the list later.');
    log(`Step 1 of 2 · Deploying the rabbit gate: key = Robin Rabbits ${rb}; a rabbit approved to ${ms.length ? ms.join(', ') : 'anyone'} is refused. Confirm in your wallet.`);
    const c = await new ContractFactory(RG.abi, RG.bytecode, signer).deploy(rb, ms);
    log('Sent ' + c.deploymentTransaction().hash); await c.deploymentTransaction().wait();
    CFG.gate = await c.getAddress(); CFG.rabbits = rb; save(); bind(); log('Rabbit gate is live at ' + CFG.gate);
  }
  if (!CFG.rites) {
    const first = $('#islandnow').checked ? Math.floor(Date.now() / 1000) - 60 : opensAt('#islandAt');
    log(`Step 2 of 2 · Deploying the Islands contract: the whole island (all twelve, 111 pieces each to start) opens ${iso(first)}, one mint per rabbit per island, royalties 7.5% to ${royalty}. Confirm in your wallet.`);
    const c = await new ContractFactory(RT.abi, RT.bytecode, signer).deploy(CFG.gate, first, royalty, SITE);
    log('Sent ' + c.deploymentTransaction().hash);
    const rc = await c.deploymentTransaction().wait();
    CFG.rites = await c.getAddress(); CFG.ritesFromBlock = rc.blockNumber; save(); bind(); log('Islands contract is live at ' + CFG.rites);
  }
  log('Launch complete. Copy the box below and send it to Claude to switch the site live.');
  status();
}

const tx = async (label, fn) => { try { if (!signer) await connect(); log(label + ': confirm in your wallet'); const t = await fn(); log('Sent ' + t.hash); await t.wait(); log(label + ': done'); status(); } catch (e) { log('Failed: ' + err(e)); } };
const need = (c, n) => { if (!c) throw new Error(n + ' is not deployed yet.'); return c; };

$('#connect').onclick = () => connect().catch(e => log(err(e)));
$('#launch').onclick = () => launch().catch(e => { log('Stopped: ' + err(e) + '. Press the button again to pick up where it stopped.'); status(); });
$('#copy').onclick = () => { navigator.clipboard.writeText($('#out').textContent.replace(/^.*config\.json\n/, '')).then(() => log('Copied.')); };
$('#reprice').onclick = () => tx(`Set ticket price to $${$('#rusd').value}`, () => need(ticket, 'Ferry Ticket').setPrice(weiFor(+$('#rusd').value)));
$('#withdraw').onclick = () => tx('Withdraw ticket sales to ' + me, () => need(ticket, 'Ferry Ticket').withdraw(me));
$('#pause').onclick = () => tx('Pause or resume boarding', async () => { const t = need(ticket, 'Ferry Ticket'); const opens = Number(await t.boardingOpens()); const p = await t.paused(); return t.setPaused(!(p && Date.now() / 1000 >= opens)); });
$('#opennowbtn').onclick = () => tx('Open boarding now', () => need(ticket, 'Ferry Ticket').setBoardingOpens(Math.floor(Date.now() / 1000) - 60));
$('#gift').onclick = () => { const to = $('#giftTo').value.trim(), q = +$('#giftQ').value; if (!isAddress(to)) return log('Not an address'); tx(`Gift ${q} ticket(s) to ${to}`, () => need(ticket, 'Ferry Ticket').gift(to, q)); };
$('#addexp').onclick = () => { const a = $('#expA').value.trim(); if (!isAddress(a)) return log('Not an address'); tx('Add experience ' + $('#expN').value, () => need(ticket, 'Ferry Ticket').addExperience(a, $('#expN').value)); };
$('#ipause').onclick = () => tx('Pause or resume island minting', async () => { const r = need(rites, 'Islands'); return r.setPaused(!(await r.paused())); });
$('#iwithdraw').onclick = () => tx('Withdraw island mint fees', () => need(rites, 'Islands').withdraw(me));
$('#capset').onclick = () => { const n = Math.floor(+$('#capN').value), w = $('#capI').value; if (!(n >= 1 && n <= 65535)) return log('Cap must be a whole number from 1 to 65535.'); const r = need(rites, 'Islands'); tx(w === 'all' ? `Set every island's cap to ${n}` : `Set Island ${+w + 1}'s cap to ${n}`, () => w === 'all' ? r.setCapAll(n) : r.setCap(+w, n)); };
$('#winset').onclick = () => { const o = opensAt('#winOpen'), c = $('#winClose').value ? opensAt('#winClose') : 0; if (c && c <= o) return log('The closing time must be after the opening time.'); tx(`Set the island window: opens ${iso(o)}${c ? ', closes ' + iso(c) : ', no closing time'}`, () => need(rites, 'Islands').setWindow(o, c)); };
$('#iprice').onclick = () => { const u = +$('#iusd').value; if (!(u >= 0)) return log('Not a price.'); if (u > 0 && !usd) return log('Could not read the ETH price. Reload and try again.'); tx(u ? `Set the island mint price to $${u}` : 'Make island mints free with a ticket', () => need(rites, 'Islands').setPrice(u ? weiFor(u) : 0n)); };
$('#mset').onclick = () => { const ms = addrs($('#markets2').value); if (ms.some(m => !isAddress(m))) return log('One of those is not an address.'); tx(`Set the marketplaces that count as listed (${ms.length})`, () => need(gate, 'Rabbit gate').setMarkets(ms)); };
$('#wlset').onclick = () => { const n = Math.floor(+$('#wlN').value); if (!(n >= 0 && n <= 255)) return log('0 to 255.'); tx(n ? `Limit each wallet to ${n} piece(s) per island` : 'Remove the per-wallet limit', () => need(rites, 'Islands').setWalletLimit(n)); };
$('#reseal').onclick = () => tx('Turn holder updates on or off', async () => { const r = need(rites, 'Islands'); return r.setResealOpen(!(await r.resealOpen())); });
$('#mroot').onclick = () => tx($('#mrootV').value ? 'Point all metadata at ' + $('#mrootV').value : 'Go back to on-chain metadata', () => need(rites, 'Islands').setMetadataRoot($('#mrootV').value.trim()));
$('#gset').onclick = () => { const g = $('#gsetV').value.trim(); if (!isAddress(g)) return log('Not an address.'); tx('Swap the gate to ' + g, () => need(rites, 'Islands').setGate(g)); };
if ($('#testrabbits')) $('#testrabbits').onclick = async () => { try { if (!signer) await connect(); log('Deploying practice rabbits. Confirm in your wallet.'); const c = await new ContractFactory(TR.abi, TR.bytecode, signer).deploy(); await c.deploymentTransaction().wait(); const a = await c.getAddress(); log('Practice rabbits at ' + a + '. Minting three to you: confirm in your wallet.'); await (await c.mint(me, 3)).wait(); $('#rabbits').value = a; log('Three practice rabbits (#1 to #3) are in your wallet.'); } catch (e) { log('Failed: ' + err(e)); } };
$('#forget').onclick = () => { if (confirm('Forget the contract addresses saved in this browser for ' + NET.chainName + '? Contracts on chain are not touched.')) { localStorage.removeItem('captain-' + NET.chainId); location.reload(); } };

loadCfg().then(async () => {
  bind();
  if (!$('#rabbits').value) $('#rabbits').value = TEST ? '' : RABBITS; if (!$('#markets').value) $('#markets').value = OPENSEA_CONDUIT; if ($('#testrabbits')) $('#testrabbits').style.display = TEST ? '' : 'none';
  usd = await ethUsd();
  if ($('#px')) $('#px').textContent = usd ? `ETH is $${usd.toFixed(0)} right now, so $15 is ${(15 / usd).toFixed(6)} ETH.` : 'Could not read the ETH price right now.';
  if (CFG.ticket || CFG.rites || CFG.gate) { prov = prov || new BrowserProvider(window.ethereum || { request: async ({ method, params }) => { const r = await fetch(NET.rpc, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }); const j = await r.json(); if (j.error) throw j.error; return j.result; } }); bind(); }
  status().catch(() => { });
});
