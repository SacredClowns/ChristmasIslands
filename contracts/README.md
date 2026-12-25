# Christmas Islands contracts (Robinhood Chain)

Updated 2026-12-25. Nothing here is deployed yet: the owner launches from `/captain/` with her own wallet.

## What is here
- `IslandRites.sol`: one ERC-721 for the pieces of all twelve islands.
  - **When:** the whole island opens at `opens`; `closes` 0 = no closing time (`setWindow`).
  - **How many:** 111 per island to start. The owner can raise a cap at any time (`setCap(island, n)`, `setCapAll(n)`), never below what is minted.
  - **Who:** a separate gate contract (`gate`, `setGate`). A key mints once per island, whoever holds it. `walletLimit` (1 at launch, 0 = none) caps pieces per wallet per island.
  - **Dynamic:** a holder can replay an island and `reseal` their piece with the new run (`setResealOpen`). Each change emits ERC-4906 `MetadataUpdate`.
  - **Open metadata:** tokenURI comes from, in order: `renderer` (a contract, `setRenderer`), a per-token override (`setTokenURI`), `metadataRoot` + id + `.json` (`setMetadataRoot`), or the JSON built on chain. `contractURI` is settable. The play record is emitted in `PieceData`; the newest one for a token is current.
  - Free by default (`setPrice`), pausable, 7.5% royalties (ERC-2981), two-step ownership. Token id = island * 100000 + edition.
- `IslandGates.sol`:
  - `RabbitGate`: the caller holds a Robin Rabbit that is not approved for sale. A contract cannot read marketplace order books, so "not listed" means: no single-token approval, no approval from the holder to any marketplace in `markets` (`setMarkets`; OpenSea's conduit `0x1E0049783F008A0085193E00003D00cd54003c71` at launch), and, if `root` is set, the rabbit is on the owner's Merkle snapshot of unlisted rabbits (`setRoot`). `why(who, id, proof)` returns the reason a rabbit is refused.
  - `HolderGate`: any holder of one collection (for example the Ferry Ticket), no listing check.
- `FerryTicket.sol`: the 333-ticket contract from the earlier plan. Not part of the rabbit launch.
- `TestRabbits.sol`: stand-in rabbits for local tests and testnet practice.
- `*.json`: compiled ABI + bytecode (solc 0.8.26, viaIR, optimizer 200, evm paris, OpenZeppelin 5.1.0).
- `captain-src/`: the Captain's Cabin source, `compile.js`, `test.js` (contract tests on a local chain) and `e2e.js` (browser run on a local chain: launch, mint, update, listed-rabbit refusal, no-rabbit refusal, viewer).

## What "open to change" covers, and what it does not
The owner can change who may mint, how many pieces there are, when the islands are open, the price, where metadata comes from, and whether holders can update pieces. The owner cannot change who owns a piece, and the mint and transfer rules of the token itself are fixed in this contract. Changing those would need a new contract.

## Build and test
```
cd contracts/captain-src
npm i solc@0.8.26 @openzeppelin/contracts@5.1.0 ethers@6 ganache@7
node compile.js ..            # writes ../*.json
node test.js ..               # contract tests
PLAYWRIGHT=<path to playwright> CHROME=<path to chrome> node e2e.js
esbuild captain.js --bundle --minify --format=iife --loader:.json=json --outfile=../../captain/captain.js
```

## Going live
1. Open `/captain/` (or `/captain/?testnet` for a practice run), connect the owner wallet, check the Robin Rabbits address and the marketplace list, press Launch (two confirmations).
2. Send the config box it shows to whoever maintains the site; the addresses go into `config.json` (`rites`, `gate`, `rabbits`, `ritesFromBlock`).
3. `games-source/src/config.js` `opens` should match the contract's opening time.

## Not checked
The real Robinhood Chain (public node limits on log queries, a real wallet app), whether OpenSea's conduit is the contract rabbit listings approve on this chain, and marketplace display of the pieces.
