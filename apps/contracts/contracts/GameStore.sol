// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./GameNFT.sol";

/**
 * @title GameStore
 * @dev Main marketplace contract for buying/selling game NFTs
 * Handles payments and integrates with Walrus storage
 */
contract GameStore is Ownable, ReentrancyGuard {
    
    GameNFT public gameNFT;
    
    // TODO: Add game listing structure
    struct GameListing {
        uint256 gameId;
        string title;
        string developer;
        string description;
        uint256 price; // in wei (Flow)
        string walrusStorageId;
        bool isActive;
        address payable developer_address;
    }

    // TODO: Add mappings for store operations
    mapping(uint256 => GameListing) public gameListings;
    mapping(address => uint256[]) public publisherGames;
    mapping(address => uint256[]) public userLibrary;
    
    uint256 public nextGameId;
    uint256 public platformFeePercentage = 250; // 2.5%
    uint256 public constant PERCENTAGE_BASE = 10000;
    
    // TODO: Add events for store operations
    event GameListed(uint256 indexed gameId, string title, uint256 price, address indexed developer);
    event GamePurchased(uint256 indexed gameId, address indexed buyer, uint256 price);
    event GameDelisted(uint256 indexed gameId);
    event PlatformFeeUpdated(uint256 newFee);

    constructor(address _gameNFT) Ownable(msg.sender) {
        // TODO: Initialize with GameNFT contract address
        gameNFT = GameNFT(_gameNFT);
    }

    /**
     * @dev List a new game for sale
     * TODO: Implement game listing with Walrus integration
     */
    function listGame(
        string memory title,
        string memory developer,
        string memory description,
        uint256 price,
        string memory walrusStorageId
    ) public returns (uint256) {
        // TODO: Validate input parameters
        // TODO: Verify Walrus storage exists
        // TODO: Create game listing
        
        uint256 gameId = nextGameId++;
        
        gameListings[gameId] = GameListing({
            gameId: gameId,
            title: title,
            developer: developer,
            description: description,
            price: price,
            walrusStorageId: walrusStorageId,
            isActive: true,
            developer_address: payable(msg.sender)
        });
        
        // TODO: Add to publisher's game list
        publisherGames[msg.sender].push(gameId);
        
        emit GameListed(gameId, title, price, msg.sender);
        return gameId;
    }

    /**
     * @dev Purchase a game and mint NFT
     * TODO: Implement purchase logic with payment distribution
     */
    function purchaseGame(uint256 gameId) public payable nonReentrant {
        // TODO: Validate game exists and is active
        // TODO: Verify payment amount
        // TODO: Handle payment distribution
        // TODO: Mint NFT to buyer
        // TODO: Add to user library
        
        GameListing storage game = gameListings[gameId];
        require(game.isActive, "Game not available");
        require(msg.value >= game.price, "Insufficient payment");
        
        // TODO: Calculate platform fee and developer payment
        uint256 platformFee = (game.price * platformFeePercentage) / PERCENTAGE_BASE;
        uint256 developerPayment = game.price - platformFee;
        
        // TODO: Transfer payments
        game.developer_address.transfer(developerPayment);
        // Platform fee stays in contract for now (TODO: implement withdrawal)
        
        // TODO: Mint game NFT to buyer
        gameNFT.mintGame(
            msg.sender,
            game.title,
            game.developer,
            game.description,
            game.walrusStorageId,
            game.price
        );
        
        // TODO: Add to user's library
        userLibrary[msg.sender].push(gameId);
        
        emit GamePurchased(gameId, msg.sender, game.price);
    }

    /**
     * @dev Get user's game library
     * TODO: Implement library retrieval
     */
    function getUserLibrary(address user) public view returns (uint256[] memory) {
        // TODO: Return array of game IDs owned by user
        return userLibrary[user];
    }

    /**
     * @dev Get publisher's listed games
     * TODO: Implement publisher game retrieval
     */
    function getPublisherGames(address publisher) public view returns (uint256[] memory) {
        // TODO: Return array of game IDs published by user
        return publisherGames[publisher];
    }

    /**
     * @dev Verify user can download a game
     * TODO: Implement download verification for Walrus integration
     */
    function canUserDownload(address user, uint256 gameId) public view returns (bool) {
        // TODO: Check NFT ownership through GameNFT contract
        // TODO: Verify game is still active
        // TODO: Return download permission
        return true; // Placeholder
    }

    /**
     * @dev Get download credentials for Walrus
     * TODO: Implement secure download credential generation
     */
    function getDownloadCredentials(uint256 gameId) public view returns (string memory) {
        // TODO: Verify caller owns the game NFT
        // TODO: Generate secure download token/credentials
        // TODO: Return Walrus access information
        
        GameListing memory game = gameListings[gameId];
        require(canUserDownload(msg.sender, gameId), "No download access");
        
        return game.walrusStorageId;
    }

    /**
     * @dev Delist a game (only by publisher)
     * TODO: Implement game delisting
     */
    function delistGame(uint256 gameId) public {
        // TODO: Verify caller is the publisher
        // TODO: Mark game as inactive
        // TODO: Handle existing NFT holders
        
        GameListing storage game = gameListings[gameId];
        require(game.developer_address == msg.sender, "Not the publisher");
        
        game.isActive = false;
        emit GameDelisted(gameId);
    }

    /**
     * @dev Update platform fee (only owner)
     * TODO: Implement fee management
     */
    function updatePlatformFee(uint256 newFeePercentage) public onlyOwner {
        // TODO: Validate fee percentage
        // TODO: Update platform fee
        require(newFeePercentage <= 1000, "Fee too high"); // Max 10%
        platformFeePercentage = newFeePercentage;
        emit PlatformFeeUpdated(newFeePercentage);
    }

    /**
     * @dev Withdraw platform fees (only owner)
     * TODO: Implement fee withdrawal
     */
    function withdrawPlatformFees() public onlyOwner {
        // TODO: Calculate available fees
        // TODO: Transfer to owner
        payable(owner()).transfer(address(this).balance);
    }
}
