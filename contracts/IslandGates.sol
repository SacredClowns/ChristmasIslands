// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/*
  Christmas Islands · gates
  A gate answers one question for the Islands contract: may this wallet mint this island with this key?
  The Islands contract records which keys have been used, so a gate only has to say who qualifies.
  The owner of the Islands contract can point it at a different gate at any time.
*/

import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import {Ownable, Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import {MerkleProof} from "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";

interface IIslandGate {
    function allowed(address who, uint8 island, uint256 keyId, bytes calldata proof) external view returns (bool);
    function keyName() external view returns (string memory);
}

/// Robin Rabbit holders whose rabbit is not up for sale.
/// A contract cannot read marketplace order books (most listings are signed off chain), so "not listed" is
/// checked by what the chain does show:
///   1. the rabbit has no single-token approval,
///   2. the holder has not approved any marketplace in `markets` to move their rabbits,
///   3. if `root` is set, the rabbit is in the owner's snapshot of unlisted rabbits (a Merkle root).
contract RabbitGate is IIslandGate, Ownable2Step {
    IERC721 public immutable rabbits;
    address[] public markets;   // marketplace operator contracts (conduits) that count as "listed" when approved
    bytes32 public root;        // 0 = no snapshot check
    string public keyName = "Robin Rabbit";

    event MarketsSet(address[] markets);
    event RootSet(bytes32 root);

    constructor(address rabbits_, address[] memory markets_) Ownable(msg.sender) { rabbits = IERC721(rabbits_); markets = markets_; }

    /// 0 allowed · 1 not the holder · 2 the rabbit is approved to someone · 3 the holder approved a marketplace · 4 not in the snapshot
    function why(address who, uint256 id, bytes calldata proof) public view returns (uint8) {
        try rabbits.ownerOf(id) returns (address o) { if (o != who) return 1; } catch { return 1; }
        if (rabbits.getApproved(id) != address(0)) return 2;
        for (uint256 i; i < markets.length; i++) if (rabbits.isApprovedForAll(who, markets[i])) return 3;
        if (root != bytes32(0)) {
            if (proof.length == 0) return 4;
            bytes32[] memory p = abi.decode(proof, (bytes32[]));
            if (!MerkleProof.verify(p, root, keccak256(bytes.concat(keccak256(abi.encode(id)))))) return 4;
        }
        return 0;
    }
    function allowed(address who, uint8, uint256 id, bytes calldata proof) external view returns (bool) { return why(who, id, proof) == 0; }
    function marketCount() external view returns (uint256) { return markets.length; }

    function setMarkets(address[] calldata m) external onlyOwner { markets = m; emit MarketsSet(m); }
    function setRoot(bytes32 r) external onlyOwner { root = r; emit RootSet(r); }
    function setKeyName(string calldata n) external onlyOwner { keyName = n; }
}

/// Anyone who holds a token of one collection (for example the Ferry Ticket). No listing check.
contract HolderGate is IIslandGate {
    IERC721 public immutable token;
    string public keyName;
    constructor(address token_, string memory keyName_) { token = IERC721(token_); keyName = keyName_; }
    function allowed(address who, uint8, uint256 id, bytes calldata) external view returns (bool) {
        try token.ownerOf(id) returns (address o) { return o == who; } catch { return false; }
    }
}
