# The KiSS Tree (christmasislands.co/tree/)

A separate partner experience: a white Christmas tree under the aurora with neon accents, silver garland,
a pink neon KiSS + satin bow topper, and a gold or silver picture-frame ornament for every participating project.
Players can hang an NFT from their Robinhood Chain wallet (read-only lookup through the Blockscout explorer) or an
uploaded image, then share a postcard or a link (`?hang=<contract>-<tokenId>`) that shows their ornament to friends.

- Partners: edit `projects.js`. Set `img` to a CORS-served image (e.g. `/tree/art/<slug>.png`) to use a project's real art,
  `url` to add a "Visit" button. The tree lays out any number of ornaments automatically.
- Deep links: `?o=<slug>` opens a project's ornament, `?skip=1` skips the light-up.
- Build: `sh games-source/tree/build.sh` writes `tree/app.js` (three r160 + esbuild).

## Wallet lookup (rewritten 2026-12-26)
`wallet.js` reads Robinhood Chain straight from its public node; the Blockscout explorer is a second source when it answers.
- Token metadata is fetched as a plain file with **no `Accept` header**. Asked for `application/json`, arweave.net returns a
  wrapper about the upload instead of the file, with no image in it; that is why no 1KiSS piece could be listed.
- The node answers at most 10,000,000 blocks per log query, rate-limits in bursts (HTTP 429) and is several machines, some a
  few blocks behind. Calls retry up to six times, the newest log span ends at `latest`, and at most six calls run at once.
- A wallet's pieces come from its Transfer logs in and out, newest first, so a creator wallet that minted hundreds and kept
  a few costs two queries per span, not hundreds of `ownerOf` calls.
- `rhPartnerNfts` returns its list with `failed`, `down`, `held` and `unlisted`, and the drawer says which of those happened.
  "The node did not answer" is never shown as "this wallet holds nothing"; there is a Try again link.
- ipfs.io refuses plain requests now; metadata and images fall back to gateway.pinata.cloud.
- A piece whose picture cannot be fetched from a browser (Hood Survivors' metadata host sends no CORS header) is listed with
  its collection's card as a stand-in.

### Pacing and the lookup report (2026-12-27)
- Measured on the public node: a steady 4 log queries a second pass; at 8 a second about a quarter are refused with HTTP 429;
  40 plain calls a second all pass. The limits move around during the day.
- `wallet.js` therefore paces itself: log queries on their own line (burst of 6, then 3.5 a second), plain calls bundled up to
  15 per request (4 requests a second). A 429 pauses everything briefly and halves the pace for the rest of the lookup.
- The history walk stops at each collection's first mint block (`BORN`); add a new collection's block there, or it walks to 0.
- A log filter with several values in one topic position is limited to 100,000 blocks by the node; keep one value per position.
- Every lookup prints `[KiSS Tree] wallet lookup` and a per-collection table to the console, and failure messages carry a
  **Copy details** link with the same report as text (wallet, browser, requests, 429 count, per-collection result).
- Typical cost: a wallet with two pieces, 7 requests in under a second; a creator wallet holding in twelve collections,
  about 180 requests in about 30 seconds, pieces appearing from the first second.

### Pictures (2026-12-27, build 13)
- ipfs.io, dweb.link, w3s.link and nftstorage.link stopped serving plain requests in December 2026, and the block explorer
  and several collections write those hosts into their metadata. `ipfsPath()` reduces any IPFS address (ipfs://, /ipfs/ path,
  or cid.ipfs.host) to its content id and path, and `ipfs()` serves it from `GATEWAYS` (ipfs.filebase.io, then
  gateway.pinata.cloud, then gw.ipfs-lens.dev; all three checked working and CORS-open). Re-check that list if art goes missing.
- images.weserv.nl cannot fetch arweave.net or IPFS gateways (404), so it is only the last resort for other hosts in `loadImage`.
- The picker keeps its tiles between redraws (pieces stream in; rebuilding restarted every picture). A picture that fails
  moves to the next gateway, then to the collection's card. The first 30 tiles load at once, later ones as scrolled to.
- tokenURI calls go four to a bundle with a 45 s wait and one retry: on-chain pictures make those answers large.
- Pace is now 2.5 log queries and 2.5 call bundles a second; a 429 slows it by a third and good answers let it recover.

## OpenSea index through a relay (2026-12-27, build 14)

The lookup now asks OpenSea first, then the chain.

- `relay/kiss-tree-nfts.ts` is the source of a Supabase Edge Function deployed on the **Degen Daycare** project
  (`https://dvuyitufzmleoqnqjasl.supabase.co/functions/v1/kiss-tree-nfts`). It reads the OpenSea key from the
  secrets already stored on that project and calls OpenSea's "NFTs by account" for `chain/robinhood`.
  The key never reaches the page or this repo. The function is read-only, answers only for
  christmasislands.co (and localhost), reuses a wallet's answer for a minute and spends at most 90 OpenSea
  requests a minute.
- `indexNfts()` in `wallet.js` calls it once. Its pieces fill the picker straight away.
- `rhPartnerNfts()` then asks each contract how many the wallet holds (one bundled request). Where the index lists
  exactly that many, the index is taken and the chain is not walked. Where the two disagree, that collection is
  walked from Transfer logs as before. If the relay does not answer, everything is walked as before.
- Pictures from the index come from OpenSea's image host (`i2c.seadn.io`, CORS open, 500px unless `?w=` is given).

Measured 2026-12-27 against the real chain: a 32-piece wallet in 0.5 s (was 17 s), the 99-piece creator wallet in
7 s (was about a minute; OpenSea was missing six pieces in three collections there, which the chain walk filled in).

To add a collection: add it to `projects.js` and its first-mint block to `BORN` in `wallet.js`. The relay needs no change.

## Foxes, on Ethereum (2026-12-27, build 15)

Foxes (`opensea.io/collection/justfoxes`, contract `0xf3735222c5ce5720bf9eba23a8f647b521b698ce`, 2,500 pieces, ids 1 to 2500)
is on **Ethereum**, which is why it could not be found among the fox collections on Robinhood Chain.

- `projects.js`: the Foxes entry carries `chain: 'eth'`, `os: 'justfoxes'` and `maxId: 2500`. `partnerContracts()` now
  takes a chain (default `'rh'`), and `partnerOf()` matches contract and chain.
- Relay: `&s=justfoxes` asks OpenSea for that collection in the wallet on Ethereum; the answer comes back under `eth`
  and can fail without spoiling the Robinhood Chain answer.
- `ethPartnerNfts()` in `wallet.js`: one `balanceOf` on a public Ethereum node (publicnode, then cloudflare-eth; both
  send CORS headers). If OpenSea lists exactly that many, they are taken. If not, `ownerOf` is asked for every id through
  Multicall3, 500 to a request (six requests, about a second), and missing pictures are read from `tokenURI`.
- Shared-tree links (`?t=`) carry Ethereum pieces too and restore them through `ethTokenInstance()`.
- Pixel Hood Minis is credited to Pixelord (as on its OpenSea page). VAMPS and Foxes have no byline yet.
