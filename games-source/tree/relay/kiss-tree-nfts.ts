// KISS-TREE-NFTS: read-only helper for the KiSS Tree page on christmasislands.co.
// Given a wallet and a list of collection contracts, it answers which pieces of those collections the wallet
// holds on Robinhood Chain, as OpenSea has them indexed (name and picture address). Public data only.
// It uses the OpenSea key secret already stored on this project. The key is never returned or logged.
// It signs nothing and writes nothing. The page treats this as a fast first answer and checks the counts on chain.
//   GET ?wallet=0x…&c=0x…,0x…[&s=slug,slug]
//     c: collection contracts on Robinhood Chain.  s: OpenSea collection slugs on Ethereum (at most 5).
//   ->  { ok, wallet, nfts:[{chain:"rh",contract,id,name,img,collection}], total, pages, more, ageSeconds,
//         eth:{ ok, nfts:[{chain:"eth",…}], more, error? } }
const API = "https://api.opensea.io/api/v2";
const NAMES = ["OPENSEA_API_KEY", "Robin Rabbits Opensea", "Robin Rabbits"];
const ORIGINS = [/^https:\/\/(www\.)?christmasislands\.co$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const TTL = 60_000;   // one wallet's answer is reused for a minute
const PAGES = 10;     // at most 10 pages of 200: a wallet holding more gets more:true and the page reads the chain itself
const PER_MIN = 90;   // ceiling on OpenSea requests a minute from this function, so it can never drain the key for the other functions
const ADDR = /^0x[0-9a-fA-F]{40}$/;
const SLUG = /^[a-z0-9-]{1,60}$/;

type Nft = { chain: string; contract: string; id: string; name: string; img: string; collection: string };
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

// One listing of a wallet's NFTs on one chain (optionally one collection), following pages.
async function sweep(cacheKey: string, chain: string, tag: string, wallet: string, key: string, collection = "", maxPages = PAGES): Promise<Sweep> {
  const H = { "X-API-KEY": key, accept: "application/json" };
  const nfts: Nft[] = [];
  let next = "", pages = 0;
  do {
    if (!budget()) throw new Error("busy");
    const url = `${API}/chain/${chain}/account/${wallet}/nfts?limit=200${collection ? `&collection=${collection}` : ""}${next ? `&next=${encodeURIComponent(next)}` : ""}`;
    let r = await fetch(url, { headers: H });
    if (r.status === 429) { await sleep(1200); if (!budget()) throw new Error("busy"); r = await fetch(url, { headers: H }); }
    if (!r.ok) throw new Error(`opensea ${r.status}`);
    const d = await r.json();
    for (const n of (d.nfts ?? [])) {
      const contract = String(n.contract ?? "").toLowerCase();
      if (!ADDR.test(contract)) continue;
      nfts.push({
        chain: tag,
        contract,
        id: String(n.identifier ?? ""),
        name: String(n.name ?? "").slice(0, 80),
        img: String(n.image_url ?? n.display_image_url ?? "").slice(0, 600),
        collection: String(n.collection ?? "").slice(0, 80),
      });
    }
    next = d.next ?? "";
    pages++;
  } while (next && pages < maxPages);
  const s = { at: Date.now(), nfts, pages, more: !!next };
  CACHE.set(cacheKey, s);
  if (CACHE.size > 400) for (const [k, v] of CACHE) if (Date.now() - v.at > TTL) CACHE.delete(k);
  return s;
}
// A cached answer if it is fresh, else one shared run per key.
function fresh(cacheKey: string, run: () => Promise<Sweep>): Promise<Sweep> {
  const s = CACHE.get(cacheKey);
  if (s && Date.now() - s.at <= TTL) return Promise.resolve(s);
  let p = RUNNING.get(cacheKey);
  if (!p) { p = run().finally(() => RUNNING.delete(cacheKey)); RUNNING.set(cacheKey, p); }
  return p;
}
const fail = (e: unknown) => { const m = String((e as Error)?.message ?? e); return m === "busy" ? "busy" : m.slice(0, 40); };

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
  const slugs = [...new Set((u.searchParams.get("s") ?? "").split(",").map((s) => s.trim().toLowerCase()).filter((s) => SLUG.test(s)))].slice(0, 5);
  if (!want.size && !slugs.length) return json({ ok: false, error: "c must list collection contracts" }, 400);
  const used = NAMES.find((n) => Deno.env.get(n));
  const key = used ? Deno.env.get(used)!.trim() : "";
  if (!key) return json({ ok: false, error: "key not set" }, 500);
  // Ethereum collections are asked for one by one (a wallet can hold thousands of NFTs there); a failure there
  // is reported on its own and never spoils the Robinhood Chain answer.
  const ethRun = Promise.all(slugs.map((g) => fresh(`eth:${g}:${wallet}`, () => sweep(`eth:${g}:${wallet}`, "ethereum", "eth", wallet, key, g, 3))))
    .then((all) => ({ ok: true, nfts: all.flatMap((x) => x.nfts), more: all.some((x) => x.more) }), (e) => ({ ok: false, nfts: [] as Nft[], more: false, error: fail(e) }));
  let s: Sweep = { at: Date.now(), nfts: [], pages: 0, more: false };
  if (want.size) {
    try { s = await fresh(`rh:${wallet}`, () => sweep(`rh:${wallet}`, "robinhood", "rh", wallet, key)); }
    catch (e) { const m = fail(e); return json({ ok: false, error: m }, m === "busy" ? 429 : 502); }
  }
  const eth = slugs.length ? await ethRun : undefined;
  const nfts = s.nfts.filter((n) => want.has(n.contract));
  return json({ ok: true, wallet, nfts, total: s.nfts.length, pages: s.pages, more: s.more, ageSeconds: Math.round((Date.now() - s.at) / 1000), eth });
});
