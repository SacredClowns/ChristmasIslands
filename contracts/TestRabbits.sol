// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
// Test stand-in for the Robin Rabbits collection (local chain and testnet practice runs only).
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
contract TestRabbits is ERC721 {
    uint256 public next = 1;
    constructor() ERC721("Test Rabbits", "TRBT") {}
    function mint(address to, uint256 n) external { for (uint256 i; i < n; i++) _mint(to, next++); }
}
