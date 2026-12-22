# Christmas Islands contracts (Robinhood Chain)

Updated 2026-12-22 for the whole-island opening. Nothing here is deployed yet: the owner launches both contracts from `/captain/` with her own wallet.

- `FerryTicket.sol`: 333 tickets, price in wei (~$15), `boardingOpens` time (paused() reads true before it), gift, addExperience registry, 7.5% royalty, metadata at christmasislands.co/meta/{id}.json.
- `IslandRites.sol`: 12 islands that all open at one moment (`opens`; `closes` 0 = no closing time; owner `setWindow`). Each island starts at 111 pieces; the owner can raise a cap at any time (`setCap(island, n)`, `setCapAll(n)`), never below what is minted. One mint per Ferry Ticket per island, free by default (`setPrice`). Four finishes: Frost, Silver, Gilded, Starlit. Token id = island * 100000 + edition. Metadata is fully on chain (data: JSON; image = `art` + island number + `.jpg`, default the heirloom stills at islands/art/, owner `setArt`; animation_url = islands/N/?piece=ID); the play record is emitted in PieceData, so no Pinata/IPFS is needed.
- `*.json`: ABI + bytecode (solc 0.8.26, viaIR, optimizer 200, evm paris, OpenZeppelin 5.1.0).
- `captain-src/`: source for `captain/captain.js` (one-button launch: both contracts + registration; `?testnet` for chain 46630), plus compile.js, test.js (contract tests, all pass on ganache) and e2e.js (Playwright run of captain launch, booth, island mint, gating, viewer against a local chain).

Build: `npm i solc@0.8.26 @openzeppelin/contracts@5.1.0 ethers@6 ganache@7 esbuild playwright`, `node compile.js <contracts dir>`, `node test.js <contracts dir>`, `PLAYWRIGHT=<path> CHROME=<path> node e2e.js` (launch, booth, island mints on a local chain), then `esbuild captain-src/captain.js --bundle --minify --format=iife --outfile=../captain/captain.js`.

Open item: the `?piece=ID` viewer in islands/mint.js has not been re-checked against the 3D islands; minting itself works end to end on a local chain.
After deploy: put {ticket, fromBlock, rites, ritesFromBlock} from the captain page into config.json.
