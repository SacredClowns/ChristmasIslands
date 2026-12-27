// KISS-TREE-NFTS: read-only helper for the KiSS Tree page on christmasislands.co.
// Given a wallet and a list of collection contracts, it answers which pieces of those collections the wallet
// holds on Robinhood Chain, as OpenSea has them indexed (name and picture address). Public data only.
// It uses the OpenSea key secret already stored on this project. The key is never returned or logged.
// It signs nothing and writes nothing. The page treats this as a fast first answer and checks the counts on chain.
//   GET ?wallet=0x…&c=0x…,0x…   ->  { ok, wallet, nfts:[{contract,id,name,img,collection}], total, pages, more, ageSeconds }
const API = "https://api.opensea.io/api/v2";
const NAMES = ["OPENSEA_API_KEY", "Robin Rabbits Opensea", "Robin Rabbits"];
const ORIGINS = [/^https:\/\/(www\.)?christmasislands\.co$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const TTL = 60_000;   // one wallet's answer is reused for a minute
const PAGES = 10;     // at most 10 pages of 200: a wallet holding more gets more:true and the page reads the chain itself
const PER_MIN = 90;   // ceiling on OpenSea requests a minute from this function, so it can never drain the key for the other functions
const ADDR = /^0x[0-9a-fA-F]{40}$/;

type Nft = { contract: string; id: string; name: string; img: string; collection: string };
type Sweep = { at: number; nfts: Nft[]; pages: number; more: boolean };
const CACHE = new Map<string, Sweep>();
const RUNNING = new Map<string, Promise<Sweep>>();
let spent: number[] = [];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  return {
    "access-control-allow-origin": ORIGINS.some((r) => r.test(o)) ? o : "https://christmasislands.co",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "vary": "origin",
    "cache-control": "no-store",
  };
}
function budget() {
  const now = Date.now();
  spent = spent.filter((t) => now - t < 60_000);
  if (spent.length >= PER_MIN) return false;
  spent.push(now);
  return true;
}

async function sweep(wallet: string, key: string): Promise<Sweep> {
  const H = { "X-API-KEY": key, accept: "application/json" };
  const nfts: Nft[] = [];
  let next = "", pages = 0;
  do {
    if (!budget()) throw new Error("busy");
    const url = `${API}/chain/robinhood/account/${wallet}/nfts?limit=200${next ? `&next=${encodeURIComponent(next)}` : ""}`;
    let r = await fetch(url, { headers: H });
    if (r.status === 429) { await sleep(1200); if (!budget()) throw new Error("busy"); r = await fetch(url, { headers: H }); }
    if (!r.ok) throw new Error(`opensea ${r.status}`);
    const d = await r.json();
    for (const n of (d.nfts ?? [])) {
      const contract = String(n.contract ?? "").toLowerCase();
      if (!ADDR.test(contract)) continue;
      nfts.push({
        contract,
        id: String(n.identifier ?? ""),
        name: String(n.name ?? "").slice(0, 80),
        img: String(n.image_url ?? n.display_image_url ?? "").slice(0, 600),
        collection: String(n.collection ?? "").slice(0, 80),
      });
    }
    next = d.next ?? "";
    pages++;
  } while (next && pages < PAGES);
  const s = { at: Date.now(), nfts, pages, more: !!next };
  CACHE.set(wallet, s);
  if (CACHE.size > 300) for (const [k, v] of CACHE) if (Date.now() - v.at > TTL) CACHE.delete(k);
  return s;
}

Deno.serve(async (req) => {
  const C = cors(req);
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...C, "content-type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: C });
  if (req.method !== "GET") return json({ ok: false, error: "GET only" }, 405);
  const origin = req.headers.get("origin");
  if (origin && !ORIGINS.some((r) => r.test(origin))) return json({ ok: false, error: "origin not allowed" }, 403);
  const u = new URL(req.url);
  const wallet = (u.searchParams.get("wallet") ?? "").toLowerCase();
  if (!ADDR.test(wallet)) return json({ ok: false, error: "wallet must be a 0x address" }, 400);
  const want = new Set((u.searchParams.get("c") ?? "").split(",").map((s) => s.trim().toLowerCase()).filter((s) => ADDR.test(s)).slice(0, 40));
  if (!want.size) return json({ ok: false, error: "c must list collection contracts" }, 400);
  const used = NAMES.find((n) => Deno.env.get(n));
  const key = used ? Deno.env.get(used)!.trim() : "";
  if (!key) return json({ ok: false, error: "key not set" }, 500);
  let s = CACHE.get(wallet);
  if (!s || Date.now() - s.at > TTL) {
    try {
      let p = RUNNING.get(wallet);
      if (!p) { p = sweep(wallet, key).finally(() => RUNNING.delete(wallet)); RUNNING.set(wallet, p); }
      s = await p;
    } catch (e) {
      const m = String((e as Error)?.message ?? e);
      return json({ ok: false, error: m === "busy" ? "busy" : m.slice(0, 40) }, m === "busy" ? 429 : 502);
    }
  }
  const nfts = s.nfts.filter((n) => want.has(n.contract));
  return json({ ok: true, wallet, nfts, total: s.nfts.length, pages: s.pages, more: s.more, ageSeconds: Math.round((Date.now() - s.at) / 1000) });
});
