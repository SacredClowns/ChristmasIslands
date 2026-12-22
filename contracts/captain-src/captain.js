/* Captain's Cabin: owner tools for the Christmas Islands contracts on Robinhood Chain.
   Build: see contracts/README.md (esbuild bundles ethers + both contract artifacts into captain/captain.js). */
import { BrowserProvider, ContractFactory, Contract, parseEther, formatEther, isAddress } from 'ethers';
import FT from '../FerryTicket.json';
import RT from '../IslandRites.json';

const NETS = {
  4663: { chainId: 4663, chainName: 'Robinhood Chain', rpc: 'https://rpc.mainnet.chain.robinhood.com', explorer: 'https://robinhoodchain.blockscout.com' },
  46630: { chainId: 46630, chainName: 'Robinhood Chain Testnet', rpc: 'https://rpc.testnet.chain.robinhood.com', explorer: 'https://explorer.testnet.chain.robinhood.com' }
};
const SITE = 'https://christmasislands.co/';
const DEC13 = 1797138000; // 2026-12-13 00:00 ET
const qs = new URLSearchParams(location.search);
const TEST = qs.has('testnet');
const $ = s => document.querySelector(s);
const log = m => { const p = document.createElement('div'); p.textContent = new Date().toLocaleTimeString() + '  ' + m; $('#log').insertBefore(p, $('#log').firstChild); };
const err = e => (e && (e.shortMessage || e.reason || e.message)) || String(e);
let CFG, NET, prov, signer, me, ticket, rites, usd = null;

async function loadCfg() {
  let c = {}; try { c = await (await fetch('../config.json', { cache: 'no-store' })).json(); } catch (e) { }
  if (TEST) c = { ...(c.testnet || {}) };
  NET = NETS[TEST ? 46630 : 4663];
  // Deploys done from this browser but not yet published to config.json still count.
  const saved = JSON.parse(localStorage.getItem('captain-' + NET.chainId) || '{}');
  CFG = { ...NET, ticket: null, rites: null, fromBlock: 0, ...saved, ...Object.fromEntries(Object.entries(c).filter(([, v]) => v != null && v !== 0)) };
  $('#net').textContent = NET.chainName + ' (chain ' + NET.chainId + ')' + (TEST ? ' · practice run, no real money' : ' · real ETH');
  $('#netswitch').href = TEST ? './' : './?testnet';
  $('#netswitch').textContent = TEST ? 'Switch to mainnet' : 'Practice on testnet first';
}
const save = () => localStorage.setItem('captain-' + NET.chainId, JSON.stringify({ ticket: CFG.ticket, rites: CFG.rites, fromBlock: CFG.fromBlock, ritesFromBlock: CFG.ritesFromBlock }));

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
      const [first, closes, caps, mintedAll, p, paused, total, tk, o] = await Promise.all([rites.opens(), rites.closes(), rites.caps(), rites.mintedAll(), rites.price(), rites.paused(), rites.totalMinted(), rites.ferryTicket(), rites.owner()]);
      out.push(`ISLANDS ${CFG.rites}\nOwner ${o}\nKey contract ${tk}${CFG.ticket && tk.toLowerCase() === CFG.ticket.toLowerCase() ? ' (your Ferry Ticket ✓)' : ' (NOT the Ferry Ticket above)'}\nThe whole island opens ${iso(Number(first))}${Number(closes) ? ', closes ' + iso(Number(closes)) : ', no closing time'}\nMinted / cap per island (I to XII): ${Array.from(caps).map((c, i) => `${mintedAll[i]}/${c}`).join('  ')}\nMint price ${p === 0n ? 'free with a ticket (gas only)' : formatEther(p) + ' ETH'}${paused ? ' · PAUSED' : ''}\nPieces minted ${total}`);
    } catch (e) { out.push('Islands: could not read (' + err(e) + ')'); }
  } else out.push('Islands: not deployed on this network yet.');
  $('#stat').textContent = out.join('\n\n');
  const done = CFG.ticket && CFG.rites;
  $('#launch').textContent = done ? 'Both contracts are launched' : CFG.ticket ? 'Finish the launch (Islands contract)' : 'Launch: deploy both contracts';
  $('#launch').disabled = !!done;
  showConfig();
}
function showConfig() {
  if (!CFG.ticket) return;
  const c = { chainId: NET.chainId, chainName: NET.chainName, rpc: NET.rpc, explorer: NET.explorer, ticket: CFG.ticket, fromBlock: CFG.fromBlock || 0, rites: CFG.rites || null, ritesFromBlock: CFG.ritesFromBlock || CFG.fromBlock || 0 };
  $('#out').textContent = (TEST ? 'TESTNET ' : '') + 'config.json\n' + JSON.stringify(c, null, 1);
  $('#outbox').style.display = 'block';
}
function opensAt(id) {
  const v = $(id).value; if (!v) return DEC13;
  // the input is New York wall time
  const [d, t] = v.split('T'), [Y, M, D] = d.split('-').map(Number), [h, m] = t.split(':').map(Number);
  return Math.round(Date.UTC(Y, M - 1, D, h + 5, m) / 1000); // EST (UTC-5) all December
}

async function launch() {
  if (!signer) await connect();
  const royalty = $('#royalty').value.trim(); if (!isAddress(royalty)) throw new Error('Royalty address is not a valid address.');
  if (!CFG.ticket) {
    if (!usd) throw new Error('Could not read the ETH price. Reload and try again.');
    const price = weiFor(+$('#usd').value || 15), opens = $('#opennow').checked ? Math.floor(Date.now() / 1000) - 60 : opensAt('#boardAt');
    log(`Step 1 of 3 · Deploying the Ferry Ticket: ${formatEther(price)} ETH per ticket, boarding opens ${iso(opens)}, royalties 7.5% to ${royalty}. Confirm in your wallet.`);
    const c = await new ContractFactory(FT.abi, FT.bytecode, signer).deploy(price, SITE + 'meta/', royalty, opens);
    log('Sent ' + c.deploymentTransaction().hash);
    const rc = await c.deploymentTransaction().wait();
    CFG.ticket = await c.getAddress(); CFG.fromBlock = rc.blockNumber; save(); bind(); log('Ferry Ticket is live at ' + CFG.ticket);
  }
  if (!CFG.rites) {
    const first = opensAt('#islandAt');
    log(`Step 2 of 3 · Deploying the Islands contract: the whole island (all twelve, 111 pieces each) opens ${iso(first)}, key = Ferry Ticket ${CFG.ticket}. Confirm in your wallet.`);
    const c = await new ContractFactory(RT.abi, RT.bytecode, signer).deploy(CFG.ticket, first, royalty, SITE);
    log('Sent ' + c.deploymentTransaction().hash);
    const rc = await c.deploymentTransaction().wait();
    CFG.rites = await c.getAddress(); CFG.ritesFromBlock = rc.blockNumber; save(); bind(); log('Islands contract is live at ' + CFG.rites);
  }
  const n = Number(await ticket.experienceCount());
  if (n === 0) {
    log('Step 3 of 3 · Registering the twelve islands on the Ferry Ticket. Confirm in your wallet.');
    const t = await ticket.addExperience(CFG.rites, 'The Twelve Islands · Christmas 2026'); log('Sent ' + t.hash); await t.wait();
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
$('#forget').onclick = () => { if (confirm('Forget the contract addresses saved in this browser for ' + NET.chainName + '? Contracts on chain are not touched.')) { localStorage.removeItem('captain-' + NET.chainId); location.reload(); } };

loadCfg().then(async () => {
  bind();
  usd = await ethUsd();
  $('#px').textContent = usd ? `ETH is $${usd.toFixed(0)} right now, so $15 is ${(15 / usd).toFixed(6)} ETH.` : 'Could not read the ETH price right now.';
  if (CFG.ticket || CFG.rites) { prov = prov || new BrowserProvider(window.ethereum || { request: async ({ method, params }) => { const r = await fetch(NET.rpc, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }); const j = await r.json(); if (j.error) throw j.error; return j.result; } }); bind(); }
  status().catch(() => { });
});
