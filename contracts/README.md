# Christmas Islands contracts (Robinhood Chain)

Parked 2026-12-06 while the islands are finished. Nothing here is deployed.

- `FerryTicket.sol`: 333 tickets, price in wei (~$15), `boardingOpens` time (paused() reads true before it), gift, addExperience registry, 7.5% royalty, metadata at christmasislands.co/meta/{id}.json.
- `IslandRites.sol`: 12 islands, 111 each, island i open 24h from firstOpen + i days (Dec 13 00:00 ET = 1797138000), one mint per Ferry Ticket per island, free (gas only). Metadata is fully on chain (data: JSON, image from site gallery, animation_url = islands/N/?piece=ID); the play record is emitted in PieceData, so no Pinata/IPFS is needed.
- `*.json`: ABI + bytecode (solc 0.8.26, viaIR, optimizer 200, evm paris, OpenZeppelin 5.1.0).
- `captain-src/`: source for `captain/captain.js` (one-button launch: both contracts + registration; `?testnet` for chain 46630), plus compile.js, test.js (contract tests, all pass on ganache) and e2e.js (Playwright run of captain launch, booth, island mint, gating, viewer against a local chain).

Build: `npm i solc@0.8.26 @openzeppelin/contracts@5.1.0 ethers@6 ganache@7 esbuild playwright`, `node compile.js <contracts dir>`, `node test.js <contracts dir>`, then `esbuild captain-src/captain.js --bundle --minify --format=iife --outfile=../captain/captain.js`.

Open item: the `?piece=ID` viewer in islands/mint.js does not finish drawing yet (stays on the island card); minting itself works.
After deploy: put {ticket, fromBlock, rites, ritesFromBlock} from the captain page into config.json.
