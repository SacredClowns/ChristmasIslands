// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {IERC20, SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

// DRAFT. Fixed recipients. Supports ETH and ordinary non-rebasing, fee-free ERC20 royalties.
contract EqualRoyalties is ReentrancyGuard {
    using SafeERC20 for IERC20;
    address payable public immutable creator;
    address payable public immutable miles;
    mapping(address => mapping(address => uint256)) public paid;
    event Released(address indexed asset,address indexed recipient,uint256 amount);
    constructor(address payable a,address payable b) {
        require(a!=address(0) && b!=address(0) && a!=b,"invalid wallets");
        creator=a; miles=b;
    }
    receive() external payable {}
    // Anyone can trigger payment. The destinations cannot be changed.
    function release(address asset,address payable to) external nonReentrant {
        require(to==creator || to==miles,"recipient");
        uint256 balance=asset==address(0)?address(this).balance:IERC20(asset).balanceOf(address(this));
        uint256 half=(balance+paid[asset][creator]+paid[asset][miles])/2;
        uint256 amount=half-paid[asset][to];
        require(amount>0,"nothing due");
        paid[asset][to]=half;
        if(asset==address(0)){
            (bool ok,)=to.call{value:amount}("");
            require(ok,"payment failed");
        } else IERC20(asset).safeTransfer(to,amount);
        emit Released(asset,to,amount);
    }
}

contract MidnightOrnaments is ERC721, ERC2981, ReentrancyGuard {
    // Owner manages metadata and future supply. No right to seize tokens or redirect royalties.
    address public owner;
    address public pendingOwner;
    mapping(uint256 => string) public tokenOverride;
    string public contractURI;
    event OwnershipTransferred(address indexed previousOwner,address indexed newOwner);
    event OwnershipTransferStarted(address indexed previousOwner,address indexed proposedOwner);
    event MetadataUpdate(uint256 _tokenId);
    event BatchMetadataUpdate(uint256 _fromTokenId,uint256 _toTokenId);
    event ContractURIUpdated();
    event RootChanged(string root);
    event OverrideChanged(uint256 indexed id,string uri);
    modifier onlyOwner(){ require(msg.sender==owner,"owner only"); _; }
    function transferOwnership(address next) external onlyOwner {
        pendingOwner=next; // zero cancels a nomination, never removes the owner
        emit OwnershipTransferStarted(owner,next);
    }
    function acceptOwnership() external {
        require(msg.sender==pendingOwner,"not nominated");
        emit OwnershipTransferred(owner,msg.sender);
        owner=msg.sender;
        delete pendingOwner;
    }
    function _validate(string memory uri,bool directory) private pure {
        bytes memory b=bytes(uri);
        require(b.length>8 && b.length<=512,"URI length");
        require(bytes8(b)==bytes8("https://") || bytes7(b)==bytes7("ipfs://"),"HTTPS or IPFS");
        if(directory) require(b[b.length-1]==0x2f,"trailing slash");
    }
    function setMetadataRoot(string calldata root) external onlyOwner {
        _validate(root,true);
        metadataRoot=root;
        emit RootChanged(root);
        emit BatchMetadataUpdate(1,nextId-1);
    }
    function setTokenURI(uint256 id,string calldata uri) external onlyOwner {
        _requireOwned(id);
        if(bytes(uri).length!=0) _validate(uri,false);
        tokenOverride[id]=uri; // empty restores default
        emit OverrideChanged(id,uri);
        emit MetadataUpdate(id);
    }
    function setContractURI(string calldata uri) external onlyOwner {
        _validate(uri,false);
        contractURI=uri;
        emit ContractURIUpdated();
    }
    function refreshMetadata(uint256 first,uint256 last) external onlyOwner {
        require(first>0 && first<=last && last<nextId,"range");
        if(first==last) emit MetadataUpdate(first);
        else emit BatchMetadataUpdate(first,last);
    }
    uint256 public supplyLimit=111;
    uint256 public nextId=112;
    event SupplyLimitRaised(uint256 previousLimit,uint256 newLimit);
    function increaseSupplyLimit(uint256 newLimit) external onlyOwner {
        require(newLimit>supplyLimit && newLimit<type(uint256).max,"increase only");
        emit SupplyLimitRaised(supplyLimit,newLimit);
        supplyLimit=newLimit;
    }
    // Each new edition requires an explicit recipient and published metadata.
    function issueAdditional(uint256 expectedId,address recipient,string calldata uri) external onlyOwner nonReentrant {
        require(totalMinted>=111 && expectedId==nextId && expectedId<=supplyLimit,"check supply and ID");
        _validate(uri,false);
        tokenOverride[expectedId]=uri;
        nextId++;
        totalMinted++;
        _safeMint(recipient,expectedId);
    }
    address public immutable issuer;
    EqualRoyalties public immutable royalties;
    uint256 public immutable reserved;
    uint256 public totalMinted;
    string public metadataRoot;
    constructor(address payable creator,address payable miles,uint8[7] memory keep,string memory root)
        ERC721("The Midnight Ornaments","MILES") {
        _validate(root,true);
        owner=creator;
        emit OwnershipTransferred(address(0),creator);
        contractURI=string.concat(root,"collection.json");
        metadataRoot=root;
        issuer=msg.sender;
        royalties=new EqualRoyalties(creator,miles);
        _setDefaultRoyalty(address(royalties),1000);
        uint256 mask;
        for(uint256 i=0;i<7;i++){
            uint256 id=keep[i];
            uint256 bit=uint256(1)<<id;
            require(id>0 && id<=111 && mask&bit==0,"invalid selection");
            mask|=bit;
        }
        reserved=mask;
    }
    function initialRecipient(uint256 id) public view returns(address){
        require(id>0 && id<=111,"invalid id");
        return reserved&(uint256(1)<<id)!=0 ? royalties.creator() : royalties.miles();
    }
    function issue(uint8[] calldata ids) external nonReentrant {
        require(msg.sender==issuer && ids.length>0 && ids.length<=20,"issuer or batch");
        for(uint256 i=0;i<ids.length;i++){
            _safeMint(initialRecipient(ids[i]),ids[i]);
            totalMinted++;
        }
    }
    function tokenURI(uint256 id) public view override returns(string memory){
        _requireOwned(id);
        if(bytes(tokenOverride[id]).length>0) return tokenOverride[id];
        return string.concat(metadataRoot,Strings.toString(id),".json");
    }
    function supportsInterface(bytes4 id) public view override(ERC721,ERC2981) returns(bool){
        return id==0x49064906 || super.supportsInterface(id);
    }
}
