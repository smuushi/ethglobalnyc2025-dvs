// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title GameNFT
 * @dev NFT contract representing ownership of digital games
 * Each NFT represents a game license that grants download access
 */
contract GameNFT is ERC721, ERC721URIStorage, Ownable {
    using Strings for uint256;

    // TODO: Implement game metadata structure
    struct GameMetadata {
        string title;
        string developer;
        string description;
        string walrusStorageId; // Walrus storage identifier for game files
        uint256 price;
        bool isActive;
    }

    // TODO: Add mapping for game metadata
    mapping(uint256 => GameMetadata) public gameMetadata;
    
    // TODO: Add mapping for Walrus access control
    mapping(uint256 => mapping(address => bool)) public downloadAccess;
    
    uint256 private _nextTokenId;
    
    // TODO: Add events for game operations
    event GameMinted(uint256 indexed tokenId, address indexed buyer, string title);
    event GameTransferred(uint256 indexed tokenId, address indexed from, address indexed to);
    event DownloadAccessed(uint256 indexed tokenId, address indexed user);

    constructor(
        string memory name,
        string memory symbol
    ) ERC721(name, symbol) Ownable(msg.sender) {
        // TODO: Initialize contract with default values
    }

    /**
     * @dev Mint a new game NFT
     * TODO: Implement minting logic with payment handling
     */
    function mintGame(
        address to,
        string memory title,
        string memory developer,
        string memory description,
        string memory walrusStorageId,
        uint256 price
    ) public onlyOwner returns (uint256) {
        // TODO: Add payment verification
        // TODO: Validate game metadata
        // TODO: Store Walrus storage reference
        
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        
        // TODO: Set game metadata
        gameMetadata[tokenId] = GameMetadata({
            title: title,
            developer: developer,
            description: description,
            walrusStorageId: walrusStorageId,
            price: price,
            isActive: true
        });
        
        // TODO: Grant initial download access
        downloadAccess[tokenId][to] = true;
        
        emit GameMinted(tokenId, to, title);
        return tokenId;
    }

    /**
     * @dev Check if user has download access for a game
     * TODO: Implement access control logic for Walrus integration
     */
    function hasDownloadAccess(uint256 tokenId, address user) public view returns (bool) {
        // TODO: Verify NFT ownership
        // TODO: Check if game is still active
        // TODO: Return download permission
        return ownerOf(tokenId) == user && gameMetadata[tokenId].isActive;
    }

    /**
     * @dev Grant download access (for marketplace/transfer scenarios)
     * TODO: Implement access granting logic
     */
    function grantDownloadAccess(uint256 tokenId, address user) public {
        // TODO: Verify caller permissions
        // TODO: Update access mapping
        // TODO: Emit access granted event
        require(ownerOf(tokenId) == msg.sender, "Not token owner");
        downloadAccess[tokenId][user] = true;
    }

    /**
     * @dev Revoke download access (for security or transfer scenarios)
     * TODO: Implement access revocation logic
     */
    function revokeDownloadAccess(uint256 tokenId, address user) public {
        // TODO: Verify caller permissions
        // TODO: Update access mapping
        // TODO: Handle edge cases
        require(ownerOf(tokenId) == msg.sender, "Not token owner");
        downloadAccess[tokenId][user] = false;
    }

    /**
     * @dev Get Walrus storage ID for a game
     * TODO: Implement secure storage ID retrieval
     */
    function getWalrusStorageId(uint256 tokenId) public view returns (string memory) {
        // TODO: Verify caller has access
        // TODO: Return Walrus storage identifier
        require(hasDownloadAccess(tokenId, msg.sender), "No download access");
        return gameMetadata[tokenId].walrusStorageId;
    }

    /**
     * @dev Override transfer to handle download access
     * TODO: Implement transfer logic with access management
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal virtual {
        // TODO: Revoke access from previous owner
        // TODO: Grant access to new owner
        // TODO: Handle marketplace scenarios
        if (from != address(0) && to != address(0)) {
            downloadAccess[tokenId][from] = false;
            downloadAccess[tokenId][to] = true;
            emit GameTransferred(tokenId, from, to);
        }
    }

    // TODO: Implement the following required overrides
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        // TODO: Return proper metadata URI
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
