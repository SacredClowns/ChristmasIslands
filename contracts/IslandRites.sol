// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/*
  Christmas Islands · The Twelve Islands
  One ERC-721 for all twelve island pieces on Robinhood Chain (mainnet 4663, testnet 46630).

  - Island i (0..11) opens at firstOpen + i days (Dec 13 2026 00:00 ET for Island I) and stays open 24 hours.
  - Each island has 111 editions, numbered from 1 in the order they are minted.
  - Minting needs a Ferry Ticket: the caller must own `ticketId`. Each ticket mints once per island.
  - Everything lives on chain, no pinning service:
      * the piece's play record (`data`, compressed by the site) is emitted in PieceData,
      * tokenURI is a data: JSON built here, with image from the site and animation_url pointing at the
        living piece, which the site redraws from PieceData.
  - Token id = island * 1000 + edition, e.g. 4047 = Island V, No. 047.
*/

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";
import {Base64} from "@openzeppelin/contracts/utils/Base64.sol";

contract IslandRites is ERC721, ERC2981, Ownable {
    using Strings for uint256;

    uint8 public constant ISLANDS = 12;
    uint16 public constant EDITIONS = 111;
    uint256 public constant WINDOW = 1 days;
    uint256 public constant MAX_TITLE = 64;
    uint256 public constant MAX_DATA = 12000;

    IERC721 public ferryTicket;
    uint64 public firstOpen;   // Dec 13 2026 00:00 ET = 1797138000
    uint256 public price;      // wei; 0 = free with a ticket (gas only)
    bool public paused;
    string public site;        // e.g. "https://christmasislands.co/"

    uint256 public totalMinted;
    uint16[ISLANDS] public minted;                              // per-island count
    mapping(uint8 => mapping(uint256 => bool)) public ticketUsed; // island => ticketId => used

    struct Piece { uint8 island; uint16 edition; uint8 finish; uint32 score; uint16 ticketId; string title; }
    mapping(uint256 => Piece) private _pieces;

    event RiteMinted(uint256 indexed tokenId, uint8 indexed island, uint16 edition, uint256 indexed ticketId, address maker);
    event PieceData(uint256 indexed tokenId, bytes data);

    error IslandClosed();
    error IslandFull();
    error NotTicketHolder();
    error TicketAlreadyUsed();
    error WrongPrice();
    error Paused();
    error BadIsland();
    error BadTitle();
    error BadData();

    constructor(address ticket, uint64 opens, address royaltyTo, string memory site_)
        ERC721("Christmas Islands: The Twelve Islands", "ISLE")
        Ownable(msg.sender)
    {
        ferryTicket = IERC721(ticket);
        firstOpen = opens;
        site = site_;
        _setDefaultRoyalty(royaltyTo, 750); // 7.5%
    }

    // ---- reads ----
    function opensAt(uint8 island) public view returns (uint256) { return uint256(firstOpen) + uint256(island) * WINDOW; }
    function isOpen(uint8 island) public view returns (bool) {
        uint256 o = opensAt(island);
        return block.timestamp >= o && block.timestamp < o + WINDOW;
    }
    function piece(uint256 tokenId) external view returns (Piece memory) { _requireOwned(tokenId); return _pieces[tokenId]; }

    // ---- mint ----
    /// @param island 0..11
    /// @param ticketId a Ferry Ticket the caller owns, not yet used on this island
    /// @param title the piece's generated name (printable text, no quotes or backslashes)
    /// @param finish 0 Frost, 1 Silver, 2 Gilded
    /// @param data the compressed play record the site redraws the piece from
    function mint(uint8 island, uint256 ticketId, string calldata title, uint8 finish, uint32 score, bytes calldata data)
        external payable returns (uint256 tokenId)
    {
        if (paused) revert Paused();
        if (island >= ISLANDS) revert BadIsland();
        if (!isOpen(island)) revert IslandClosed();
        if (minted[island] >= EDITIONS) revert IslandFull();
        if (ferryTicket.ownerOf(ticketId) != msg.sender) revert NotTicketHolder();
        if (ticketUsed[island][ticketId]) revert TicketAlreadyUsed();
        if (msg.value != price) revert WrongPrice();
        if (finish > 2) revert BadTitle();
        if (data.length == 0 || data.length > MAX_DATA) revert BadData();
        _checkTitle(bytes(title));

        ticketUsed[island][ticketId] = true;
        uint16 edition = ++minted[island];
        tokenId = uint256(island) * 1000 + edition;
        _pieces[tokenId] = Piece(island, edition, finish, score, uint16(ticketId), title);
        totalMinted++;
        emit RiteMinted(tokenId, island, edition, ticketId, msg.sender);
        emit PieceData(tokenId, data);
        _safeMint(msg.sender, tokenId);
    }

    // Titles go into JSON as-is, so only allow printable text: no control characters, quotes or backslashes.
    function _checkTitle(bytes memory t) private pure {
        if (t.length == 0 || t.length > MAX_TITLE) revert BadTitle();
        for (uint256 i; i < t.length; i++) {
            bytes1 c = t[i];
            if (c < 0x20 || c == 0x22 || c == 0x5c || c == 0x7f) revert BadTitle();
        }
    }

    // ---- metadata, fully on chain ----
    function islandName(uint8 i) public pure returns (string memory) {
        return [
            "The Isle of First Snow", "Bell Tower Isle", "Lantern Reach", "Ribbon Strand",
            "Glassblower's Cove", "The Evergreen", "The Long Table", "Aurora Point",
            "The Frozen Lake", "Ember Isle", "Chimney Row", "The Star Mooring"
        ][i];
    }
    function _roman(uint8 i) private pure returns (string memory) {
        return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][i];
    }
    function _finish(uint8 f) private pure returns (string memory) { return ["Frost", "Silver", "Gilded"][f]; }
    function _pad3(uint256 n) private pure returns (string memory) {
        return n < 10 ? string.concat("00", n.toString()) : n < 100 ? string.concat("0", n.toString()) : n.toString();
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        Piece storage p = _pieces[tokenId];
        string memory isle = string.concat("Island ", _roman(p.island), unicode" · ", islandName(p.island));
        string memory no = string.concat("No. ", _pad3(p.edition), " of 111");
        string memory view_ = string.concat(site, "islands/", uint256(p.island + 1).toString(), "/?piece=", tokenId.toString());
        bytes memory json = abi.encodePacked(
            '{"name":"', p.title, unicode" · ", no, '",',
            '"description":"', isle, ". ", no,
            ". Drawn from one player's run on Christmas Islands and minted with Ferry Ticket #", uint256(p.ticketId).toString(),
            '. No two are alike. Open it to watch it move.",',
            '"image":"', site, "gallery/island-", uint256(p.island + 1).toString(), '.jpg",',
            '"animation_url":"', view_, '","external_url":"', view_, '",',
            '"attributes":[{"trait_type":"Island","value":"', isle, '"},',
            '{"trait_type":"Finish","value":"', _finish(p.finish), '"},',
            '{"trait_type":"Edition","display_type":"number","value":', uint256(p.edition).toString(), ',"max_value":111},',
            '{"trait_type":"Score","display_type":"number","value":', uint256(p.score).toString(), "},",
            '{"trait_type":"Ferry Ticket","value":"#', uint256(p.ticketId).toString(), '"}]}'
        );
        return string.concat("data:application/json;base64,", Base64.encode(json));
    }

    // ---- owner ----
    function setPrice(uint256 p) external onlyOwner { price = p; }
    function setPaused(bool p) external onlyOwner { paused = p; }
    function setFirstOpen(uint64 t) external onlyOwner { firstOpen = t; }
    function setFerryTicket(address t) external onlyOwner { ferryTicket = IERC721(t); }
    function setSite(string calldata s) external onlyOwner { site = s; }
    function setRoyalty(address to, uint96 bps) external onlyOwner { _setDefaultRoyalty(to, bps); }
    function withdraw(address payable to) external onlyOwner { (bool ok,) = to.call{value: address(this).balance}(""); require(ok, "withdraw failed"); }

    function supportsInterface(bytes4 id) public view override(ERC721, ERC2981) returns (bool) {
        return super.supportsInterface(id);
    }
}
