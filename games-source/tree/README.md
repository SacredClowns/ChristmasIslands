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
