// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/*
  Christmas Islands · The Twelve Islands
  One ERC-721 for all twelve island pieces on Robinhood Chain (mainnet 4663, testnet 46630).

  Built to stay open to change without a new collection:
  - WHO MAY MINT is a separate gate contract (`gate`, see IslandGates.sol) that the owner can swap at any time.
    The launch gate is RabbitGate: the caller must hold a Robin Rabbit that is not approved for sale.
    A key (a rabbit number) mints once per island, whoever holds it: no repeats. `walletLimit` caps how many
    pieces one wallet may mint on one island (1 at launch; 0 = no limit).
  - HOW MANY: each island starts with 111 pieces. The owner can raise a cap at any time (setCap / setCapAll),
    never below what is already minted.
  - WHEN: all twelve islands are open from `opens` until `closes` (0 = no closing time).
  - DYNAMIC PIECES: a holder can replay an island and `reseal` their piece with the new run (when resealOpen).
    Every change emits ERC-4906 MetadataUpdate so marketplaces refresh.
  - OPEN METADATA: tokenURI comes from, in order: `renderer` (a contract the owner can set), a per-token
    override, `metadataRoot` + id + ".json", or the JSON built on chain here. The play record (`data`,
    compressed by the site) is emitted in PieceData; the newest one for a token is its current record.
  - Token id = island * 100000 + edition, e.g. 400047 = Island V, No. 047 (room for a raised cap).
*/

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {Ownable, Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import {IIslandGate} from "./IslandGates.sol";

interface IIslandRenderer { function tokenURI(uint256 tokenId) external view returns (string memory); }
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";
import {Base64} from "@openzeppelin/contracts/utils/Base64.sol";

contract IslandRites is ERC721, ERC2981, Ownable2Step {
    using Strings for uint256;

    uint8 public constant ISLANDS = 12;
    uint16 public constant START_CAP = 111;
    uint256 public constant MAX_TITLE = 64;
    uint256 public constant MAX_DATA = 12000;

    IIslandGate public gate;        // who may mint; swappable
    address public renderer;        // optional IIslandRenderer; 0 = use the rules below
    string public metadataRoot;     // optional: metadataRoot + tokenId + ".json"
    mapping(uint256 => string) public tokenOverride; // optional per-token URI
    string public contractURI;      // collection-level metadata (ERC-7572)
    bool public resealOpen = true;  // holders may update their piece from a new run
    uint8 public walletLimit = 1;   // pieces one wallet may mint per island; 0 = no limit
    uint64 public opens;       // the whole island opens (unix seconds)
    uint64 public closes;      // 0 = stays open
    uint16[ISLANDS] public cap; // editions per island; starts at 111 each, the owner can raise it
    string public art;         // image base: art + "<island 1..12>.jpg"
    uint256 public price;      // wei; 0 = free with a ticket (gas only)
    bool public paused;
    string public site;        // e.g. "https://christmasislands.co/"

    uint256 public totalMinted;
    uint16[ISLANDS] public minted;                              // per-island count
    mapping(address => mapping(uint8 => mapping(uint256 => bool))) public keyUsed; // gate => island => key => used
    mapping(uint8 => mapping(address => uint16)) public walletMints;               // island => wallet => count

    struct Piece { uint8 island; uint16 edition; uint8 finish; uint32 score; uint64 keyId; address gate; string title; }
    mapping(uint256 => Piece) private _pieces;

    event RiteMinted(uint256 indexed tokenId, uint8 indexed island, uint16 edition, uint256 indexed keyId, address maker);
    event Resealed(uint256 indexed tokenId, uint8 finish, uint32 score);
    event GateSet(address gate);
    event MetadataUpdate(uint256 _tokenId);                              // ERC-4906
    event BatchMetadataUpdate(uint256 _fromTokenId, uint256 _toTokenId);  // ERC-4906
    event ContractURIUpdated();                                           // ERC-7572
    event PieceData(uint256 indexed tokenId, bytes data);
    event CapSet(uint8 indexed island, uint16 cap);
    event WindowSet(uint64 opens, uint64 closes);

    error IslandClosed();
    error IslandFull();
    error NotAllowed();        // the gate refused: not the holder, or the key is approved for sale
    error KeyAlreadyUsed();    // this key has already minted this island
    error WalletLimit();
    error NotPieceOwner();
    error ResealClosed();
    error WrongPrice();
    error Paused();
    error BadIsland();
    error BadTitle();
    error BadData();
    error BadFinish();
    error CapBelowMinted();

    constructor(address gate_, uint64 opens_, address royaltyTo, string memory site_)
        ERC721("Christmas Islands: The Twelve Islands", "ISLE")
        Ownable(msg.sender)
    {
        gate = IIslandGate(gate_);
        opens = opens_;
        site = site_;
        art = string.concat(site_, "islands/art/heirloom-");
        for (uint8 i = 0; i < ISLANDS; i++) cap[i] = START_CAP;
        _setDefaultRoyalty(royaltyTo, 750); // 7.5%
    }

    // ---- reads ----
    function isOpen(uint8 island) public view returns (bool) {
        return island < ISLANDS && block.timestamp >= opens && (closes == 0 || block.timestamp < closes);
    }
    function caps() external view returns (uint16[ISLANDS] memory) { return cap; }
    function mintedAll() external view returns (uint16[ISLANDS] memory) { return minted; }
    function piece(uint256 tokenId) external view returns (Piece memory) { _requireOwned(tokenId); return _pieces[tokenId]; }

    // ---- mint ----
    /// @param island 0..11
    /// @param keyId the key the gate checks (at launch: a Robin Rabbit the caller holds, not approved for sale)
    /// @param title the piece's generated name (printable text, no quotes or backslashes)
    /// @param finish 0 Frost, 1 Silver, 2 Gilded, 3 Starlit
    /// @param data the compressed play record the site redraws the piece from
    /// @param proof whatever the gate needs (empty for most gates)
    function mint(uint8 island, uint256 keyId, string calldata title, uint8 finish, uint32 score, bytes calldata data, bytes calldata proof)
        external payable returns (uint256 tokenId)
    {
        if (paused) revert Paused();
        if (island >= ISLANDS) revert BadIsland();
        if (!isOpen(island)) revert IslandClosed();
        if (minted[island] >= cap[island]) revert IslandFull();
        IIslandGate g = gate;
        if (keyId > type(uint64).max || !g.allowed(msg.sender, island, keyId, proof)) revert NotAllowed();
        if (keyUsed[address(g)][island][keyId]) revert KeyAlreadyUsed();
        if (walletLimit != 0 && walletMints[island][msg.sender] >= walletLimit) revert WalletLimit();
        if (msg.value != price) revert WrongPrice();
        _checkRun(bytes(title), finish, data);

        keyUsed[address(g)][island][keyId] = true;
        walletMints[island][msg.sender]++;
        uint16 edition = ++minted[island];
        tokenId = uint256(island) * 100000 + edition;
        _pieces[tokenId] = Piece(island, edition, finish, score, uint64(keyId), address(g), title);
        totalMinted++;
        emit RiteMinted(tokenId, island, edition, keyId, msg.sender);
        emit PieceData(tokenId, data);
        _safeMint(msg.sender, tokenId);
    }

    /// A holder replays the island and seals the new run into the piece they already own.
    function reseal(uint256 tokenId, string calldata title, uint8 finish, uint32 score, bytes calldata data) external {
        if (paused) revert Paused();
        if (!resealOpen) revert ResealClosed();
        if (_ownerOf(tokenId) != msg.sender) revert NotPieceOwner();
        _checkRun(bytes(title), finish, data);
        Piece storage p = _pieces[tokenId];
        p.title = title; p.finish = finish; p.score = score;
        emit PieceData(tokenId, data);
        emit Resealed(tokenId, finish, score);
        emit MetadataUpdate(tokenId);
    }

    function _checkRun(bytes memory title, uint8 finish, bytes calldata data) private pure {
        if (finish > 3) revert BadFinish();
        if (data.length == 0 || data.length > MAX_DATA) revert BadData();
        _checkTitle(title);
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
    function _finish(uint8 f) private pure returns (string memory) { return ["Frost", "Silver", "Gilded", "Starlit"][f]; }
    function _pad3(uint256 n) private pure returns (string memory) {
        return n < 10 ? string.concat("00", n.toString()) : n < 100 ? string.concat("0", n.toString()) : n.toString();
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        if (renderer != address(0)) return IIslandRenderer(renderer).tokenURI(tokenId);
        if (bytes(tokenOverride[tokenId]).length != 0) return tokenOverride[tokenId];
        if (bytes(metadataRoot).length != 0) return string.concat(metadataRoot, tokenId.toString(), ".json");
        Piece storage p = _pieces[tokenId];
        string memory key = _keyName(p.gate);
        string memory isle = string.concat("Island ", _roman(p.island), unicode" · ", islandName(p.island));
        string memory no = string.concat("No. ", _pad3(p.edition));
        string memory view_ = string.concat(site, "islands/", uint256(p.island + 1).toString(), "/?piece=", tokenId.toString());
        bytes memory json = abi.encodePacked(
            '{"name":"', p.title, unicode" · ", no, '",',
            '"description":"', isle, ". ", no,
            ". Drawn from one player's run on Christmas Islands and minted with ", key, " #", uint256(p.keyId).toString(),
            '. No two are alike, and its holder can replay the island to change it. Open it to watch it move.",',
            '"image":"', art, uint256(p.island + 1).toString(), '.jpg",',
            '"animation_url":"', view_, '","external_url":"', view_, '",',
            '"attributes":[{"trait_type":"Island","value":"', isle, '"},',
            '{"trait_type":"Finish","value":"', _finish(p.finish), '"},',
            '{"trait_type":"Edition","display_type":"number","value":', uint256(p.edition).toString(), ',"max_value":', uint256(cap[p.island]).toString(), "},",
            '{"trait_type":"Score","display_type":"number","value":', uint256(p.score).toString(), "},",
            '{"trait_type":"', key, '","value":"#', uint256(p.keyId).toString(), '"}]}'
        );
        return string.concat("data:application/json;base64,", Base64.encode(json));
    }

    function _keyName(address g) private view returns (string memory) {
        try IIslandGate(g).keyName() returns (string memory n) { return n; } catch { return "Key"; }
    }

    // ---- owner ----
    function setGate(address g) external onlyOwner { gate = IIslandGate(g); emit GateSet(g); }
    function setWalletLimit(uint8 n) external onlyOwner { walletLimit = n; }
    function setResealOpen(bool on) external onlyOwner { resealOpen = on; }
    function setRenderer(address r) external onlyOwner { renderer = r; emit BatchMetadataUpdate(0, type(uint256).max); }
    function setMetadataRoot(string calldata root) external onlyOwner { metadataRoot = root; emit BatchMetadataUpdate(0, type(uint256).max); }
    function setTokenURI(uint256 tokenId, string calldata uri) external onlyOwner { tokenOverride[tokenId] = uri; emit MetadataUpdate(tokenId); }
    function setContractURI(string calldata uri) external onlyOwner { contractURI = uri; emit ContractURIUpdated(); }
    function refreshMetadata(uint256 first, uint256 last) external onlyOwner { emit BatchMetadataUpdate(first, last); }
    function setPrice(uint256 p) external onlyOwner { price = p; }
    function setPaused(bool p) external onlyOwner { paused = p; }
    function setWindow(uint64 opens_, uint64 closes_) external onlyOwner { opens = opens_; closes = closes_; emit WindowSet(opens_, closes_); }
    /// Raise (or set) one island's cap. Never below what is already minted.
    function setCap(uint8 island, uint16 c) public onlyOwner {
        if (island >= ISLANDS) revert BadIsland();
        if (c < minted[island]) revert CapBelowMinted();
        cap[island] = c; emit CapSet(island, c);
    }
    function setCapAll(uint16 c) external onlyOwner { for (uint8 i = 0; i < ISLANDS; i++) setCap(i, c); }
    function setArt(string calldata a) external onlyOwner { art = a; emit BatchMetadataUpdate(0, type(uint256).max); }
    function setSite(string calldata s) external onlyOwner { site = s; emit BatchMetadataUpdate(0, type(uint256).max); }
    function setRoyalty(address to, uint96 bps) external onlyOwner { _setDefaultRoyalty(to, bps); }
    function withdraw(address payable to) external onlyOwner { (bool ok,) = to.call{value: address(this).balance}(""); require(ok, "withdraw failed"); }

    function supportsInterface(bytes4 id) public view override(ERC721, ERC2981) returns (bool) {
        return id == 0x49064906 || super.supportsInterface(id); // ERC-4906
    }
}
