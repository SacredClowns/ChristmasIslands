// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/*
  Christmas Islands · The Ferry Ticket
  ERC-721 on Robinhood Chain (mainnet 4663, testnet 46630). 333 tickets, numbered 1..333.

  The ticket is a lifetime pass. Every Christmas Islands experience, the twelve islands of 2026
  and anything added later (NYE, V2, ...), checks ferryTicket.ownerOf(ticketId) == msg.sender.
  No island count is baked in here: new experiences are announced with addExperience(), which the
  site reads to draw the stamps on each ticket.

  - Public mint opens at boardingOpens (Dec 13 2026 00:00 ET by default) and stays open until all 333
    are issued. Before that, paused() reads true, so the site's booth shows boarding as not yet open.
    The owner can still gift() before boarding opens. Price is in wei; the owner keeps it near $15.
  - Metadata lives at baseURI + id + ".json" (served by christmasislands.co, no pinning service needed).
*/

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

contract FerryTicket is ERC721, ERC2981, Ownable {
    using Strings for uint256;

    uint256 public constant MAX_SUPPLY = 333;
    uint256 public constant MAX_PER_TX = 10;

    uint256 public price;        // wei per ticket
    uint256 public totalSupply;  // tickets issued so far; ids are 1..totalSupply
    bool private _paused;
    uint64 public boardingOpens; // unix time public boarding starts
    string private _base;

    struct Experience { address contractAddress; string name; uint64 addedAt; }
    Experience[] private _experiences;

    event TicketIssued(uint256 indexed ticketId, address indexed passenger);
    event ExperienceAdded(uint256 indexed index, address indexed contractAddress, string name);

    error SoldOut();
    error WrongPrice();
    error Paused();
    error BadQuantity();

    constructor(uint256 priceWei, string memory baseURI_, address royaltyTo, uint64 opens)
        ERC721("Christmas Islands Ferry Ticket", "FERRY")
        Ownable(msg.sender)
    {
        price = priceWei;
        _base = baseURI_;
        boardingOpens = opens;
        _setDefaultRoyalty(royaltyTo, 750); // 7.5%
    }

    // ---- passengers ----
    function board(uint256 quantity) external payable {
        if (paused()) revert Paused();
        if (quantity == 0 || quantity > MAX_PER_TX) revert BadQuantity();
        if (totalSupply + quantity > MAX_SUPPLY) revert SoldOut();
        if (msg.value != price * quantity) revert WrongPrice();
        _issue(msg.sender, quantity);
    }

    /// True while the owner has paused boarding or before boarding opens.
    function paused() public view returns (bool) { return _paused || block.timestamp < boardingOpens; }
    function remaining() external view returns (uint256) { return MAX_SUPPLY - totalSupply; }
    function isPassenger(address who) external view returns (bool) { return balanceOf(who) > 0; }

    function experienceCount() external view returns (uint256) { return _experiences.length; }
    function experience(uint256 i) external view returns (address contractAddress, string memory name, uint64 addedAt) {
        Experience storage e = _experiences[i];
        return (e.contractAddress, e.name, e.addedAt);
    }

    function tokenURI(uint256 id) public view override returns (string memory) {
        _requireOwned(id);
        return string.concat(_base, id.toString(), ".json");
    }

    // ---- owner ----
    function gift(address to, uint256 quantity) external onlyOwner {
        if (quantity == 0) revert BadQuantity();
        if (totalSupply + quantity > MAX_SUPPLY) revert SoldOut();
        _issue(to, quantity);
    }
    function addExperience(address contractAddress, string calldata name) external onlyOwner {
        _experiences.push(Experience(contractAddress, name, uint64(block.timestamp)));
        emit ExperienceAdded(_experiences.length - 1, contractAddress, name);
    }
    function setPrice(uint256 p) external onlyOwner { price = p; }
    function setPaused(bool p) external onlyOwner { _paused = p; }
    function setBoardingOpens(uint64 t) external onlyOwner { boardingOpens = t; }
    function setBaseURI(string calldata b) external onlyOwner { _base = b; }
    function setRoyalty(address to, uint96 bps) external onlyOwner { _setDefaultRoyalty(to, bps); }
    function withdraw(address payable to) external onlyOwner {
        (bool ok,) = to.call{value: address(this).balance}("");
        require(ok, "withdraw failed");
    }

    function _issue(address to, uint256 quantity) private {
        uint256 first = totalSupply + 1;
        totalSupply += quantity; // count first, so a reentrant board() from onERC721Received sees the new supply
        for (uint256 id = first; id < first + quantity; id++) {
            _safeMint(to, id);
            emit TicketIssued(id, to);
        }
    }

    function supportsInterface(bytes4 id) public view override(ERC721, ERC2981) returns (bool) {
        return super.supportsInterface(id);
    }
}
