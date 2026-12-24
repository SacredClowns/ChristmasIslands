# The KiSS Tree (christmasislands.co/tree/)

A separate partner experience: a white Christmas tree under the aurora with neon accents, silver garland,
a pink neon KiSS + satin bow topper, and a gold or silver picture-frame ornament for every participating project.
Players can hang an NFT from their Robinhood Chain wallet (read-only: one Blockscout request per partner collection, with the chain node as backup) or an
uploaded image, then share a postcard or a link (`?hang=<contract>-<tokenId>`) that shows their ornament to friends.

- Partners: edit `projects.js`. Set `img` to a CORS-served image (e.g. `/tree/art/<slug>.png`) to use a project's real art,
  `url` to add a "Visit" button. The tree lays out any number of ornaments automatically.
- Deep links: `?o=<slug>` opens a project's ornament, `?skip=1` skips the light-up.
- Build: `sh games-source/tree/build.sh` writes `tree/app.js` (three r160 + esbuild).
