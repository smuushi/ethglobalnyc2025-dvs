import { expect } from "chai";
import { ethers } from "hardhat";
import { GameNFT, GameStore } from "../typechain-types";

describe("GameStore", function () {
  let gameNFT: GameNFT;
  let gameStore: GameStore;
  let owner: any;
  let publisher: any;
  let buyer: any;

  beforeEach(async function () {
    [owner, publisher, buyer] = await ethers.getSigners();

    // TODO: Deploy GameNFT contract
    const GameNFT = await ethers.getContractFactory("GameNFT");
    gameNFT = await GameNFT.deploy("Game Store NFT", "GAME");
    await gameNFT.waitForDeployment();

    // TODO: Deploy GameStore contract
    const GameStore = await ethers.getContractFactory("GameStore");
    gameStore = await GameStore.deploy(await gameNFT.getAddress());
    await gameStore.waitForDeployment();
  });

  describe("Game Listing", function () {
    it("Should allow publishers to list games", async function () {
      // TODO: Test game listing functionality
      const tx = await gameStore.connect(publisher).listGame(
        "Test Game",
        "Test Developer",
        "A test game description",
        ethers.parseEther("0.1"),
        "walrus_storage_id_123"
      );

      await expect(tx)
        .to.emit(gameStore, "GameListed")
        .withArgs(0, "Test Game", ethers.parseEther("0.1"), publisher.address);
    });

    it("Should store game metadata correctly", async function () {
      // TODO: Test game metadata storage
      await gameStore.connect(publisher).listGame(
        "Test Game",
        "Test Developer", 
        "A test game description",
        ethers.parseEther("0.1"),
        "walrus_storage_id_123"
      );

      const game = await gameStore.gameListings(0);
      expect(game.title).to.equal("Test Game");
      expect(game.price).to.equal(ethers.parseEther("0.1"));
      expect(game.isActive).to.be.true;
    });
  });

  describe("Game Purchase", function () {
    beforeEach(async function () {
      // List a game for testing purchases
      await gameStore.connect(publisher).listGame(
        "Test Game",
        "Test Developer",
        "A test game description", 
        ethers.parseEther("0.1"),
        "walrus_storage_id_123"
      );
    });

    it("Should allow users to purchase games", async function () {
      // TODO: Test game purchase functionality
      const tx = await gameStore.connect(buyer).purchaseGame(0, {
        value: ethers.parseEther("0.1")
      });

      await expect(tx)
        .to.emit(gameStore, "GamePurchased")
        .withArgs(0, buyer.address, ethers.parseEther("0.1"));
    });

    it("Should reject insufficient payment", async function () {
      // TODO: Test payment validation
      await expect(
        gameStore.connect(buyer).purchaseGame(0, {
          value: ethers.parseEther("0.05")
        })
      ).to.be.revertedWith("Insufficient payment");
    });

    it("Should add game to user library", async function () {
      // TODO: Test library management
      await gameStore.connect(buyer).purchaseGame(0, {
        value: ethers.parseEther("0.1")
      });

      const userLibrary = await gameStore.getUserLibrary(buyer.address);
      expect(userLibrary).to.include(0);
    });
  });

  describe("Download Access", function () {
    it("Should verify download access for NFT owners", async function () {
      // TODO: Test download access verification
      // This test needs to be implemented once NFT minting is connected
    });

    it("Should provide Walrus storage credentials", async function () {
      // TODO: Test Walrus integration
      // This test needs to be implemented once Walrus integration is complete
    });
  });

  describe("Platform Management", function () {
    it("Should allow owner to update platform fees", async function () {
      // TODO: Test platform fee management
      const newFee = 500; // 5%
      await gameStore.updatePlatformFee(newFee);
      expect(await gameStore.platformFeePercentage()).to.equal(newFee);
    });

    it("Should reject fees above maximum", async function () {
      // TODO: Test fee validation
      await expect(
        gameStore.updatePlatformFee(1500) // 15%
      ).to.be.revertedWith("Fee too high");
    });
  });
});
