# Contract changes for traits (IslandRites v3)

Nothing here is deployed. The parked contracts are on branch `claude/project-thread-o3qi7m` (`contracts/IslandRites.sol`). These are the changes that make every trait in `traits.json` readable on OpenSea from the chain itself, with no metadata server.

## 1. Mint takes `genes` instead of `finish`

```solidity
function mint(uint8 island, uint256 ticketId, string calldata title, uint32 genes, uint32 score, bytes calldata data)
```

`genes` = byte0 finish (0 Frost, 1 Silver, 2 Gilded, 3 Starlit), byte1 earned level (0..3), byte2 style index, byte3 version (0). `Piece` stores `uint32 genes` in place of `uint8 finish`. Range checks are delegated to the lore contract: `require(lore.validGenes(island, genes))`.

Earned traits are asserted by the client, exactly like `finish` and `score` today. That is acceptable for a free, ticket-gated mint; the luck-based traits below are never client-supplied.

## 2. Tide seeds: fated traits that nobody can game

Robinhood Chain returns a constant for `block.prevrandao`, and `blockhash` is only good for recent blocks (docs.robinhood.com/chain/differences-from-ethereum). So the fated traits use commit-reveal:

- At launch the captain commits 24 hashes: `dawnHash[i]` and `duskHash[i]` for each island. `commitTides(bytes32[12] dawn, bytes32[12] dusk)`, once.
- `revealDawn(i, seed)` when island i opens: sets the **Visitor** for every ticket on that island. Players see their visitor in the reveal that night.
- `revealDusk(i, seed)` when island i closes: sets the **Omen** of every piece minted there. This is the **Tide Reading**: every morning at midnight ET the previous island's Omens appear on OpenSea at once.
- Each reveal checks `keccak256(abi.encode(seed)) == hash`. One captain transaction per night does both (dusk of yesterday, dawn of today).
- Seeds are derived from one signature of the captain's wallet (`seed_i = keccak256(sig, "dawn", i)`), so they can always be re-derived from the wallet and never have to be stored anywhere.

Until a seed is revealed, the trait reads `Unread (the tide is still out)`.

## 3. Exact counts, not odds

Visitor rank = `perm(dawnSeed ^ mix32(island + 101), 333, ticketId - 1)`; Omen rank = `perm(duskSeed ^ mix32(island + 211), 111, edition - 1)`. `perm` is a 24-round swap-or-not shuffle over uint32 math (see `traits.js`, port it line for line). Because it is a permutation, every island has exactly 3 Wrens among the 333 tickets and exactly 1 Thirteenth Island among its 111 editions. Bands are in `traits.json` (`visitor_curve`, `omen.values[].count`). If an island does not sell out, the unminted editions keep their omens in the sea.

## 4. Voyage traits from state the contract already has

- **Wake / Islands Kept**: count `ticketUsed[j][ticketId]` for j < island. Evaluated in `tokenURI`, so it is live: a piece's Wake is fixed at mint (earlier islands only).
- **Guiding Star / Home Water**: the ticket's star, baked into the lore contract as 333 nibbles (167 bytes) from `guiding-stars.json`.

## 5. A separate, freezable lore contract

All names (12 islands × earned/style/visitor values, omens, finishes) are about 6 KB of strings, too much to add to IslandRites under the 24 KB limit. Put them in `IslandLore`:

```solidity
interface IIslandLore {
  function validGenes(uint8 island, uint32 genes) external view returns (bool);
  function tokenJSON(uint8 island, uint16 edition, uint16 ticketId, string calldata title, uint32 genes,
                     uint32 score, uint256 keptMask, bytes32 dawnSeed, bytes32 duskSeed, string calldata site)
    external view returns (string memory);
}
```

IslandRites keeps `setLore(address)` plus `freezeLore()` (one-way) so collectors can see the traits can no longer change. `tokenURI` gathers state and calls `lore.tokenJSON`.

## 6. Collection page

Add `contractURI()` returning `metadata/collection-islands.json` (and the same on FerryTicket with `collection-ferry.json`), so OpenSea picks up the name, story, banner and 7.5% royalty.

## 7. Per-piece image

OpenSea's grid uses `image`. Today every piece on an island shares one gallery image. The templates point at `gallery/piece/{tokenId}.png`: render each minted piece's still from its PieceData (the site's `?piece=` viewer already redraws it) and publish it, or return an on-chain SVG card frame from the lore contract with the finish colour, title and traits as a fallback.
