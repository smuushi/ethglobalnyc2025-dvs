import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);
  console.log(
    "Account balance:",
    (await deployer.provider.getBalance(deployer.address)).toString(),
  );

  // TODO: Deploy GameNFT contract
  console.log("Deploying GameNFT...");
  const GameNFT = await ethers.getContractFactory("GameNFT");
  const gameNFT = await GameNFT.deploy("Game Store NFT", "GAME");
  await gameNFT.waitForDeployment();
  
  const gameNFTAddress = await gameNFT.getAddress();
  console.log("GameNFT deployed to:", gameNFTAddress);

  // TODO: Deploy GameStore contract
  console.log("Deploying GameStore...");
  const GameStore = await ethers.getContractFactory("GameStore");
  const gameStore = await GameStore.deploy(gameNFTAddress);
  await gameStore.waitForDeployment();
  
  const gameStoreAddress = await gameStore.getAddress();
  console.log("GameStore deployed to:", gameStoreAddress);

  // TODO: Set up contract permissions
  console.log("Setting up contract permissions...");
  // GameStore needs to be able to mint NFTs
  // await gameNFT.transferOwnership(gameStoreAddress);

  // TODO: Save deployment addresses for frontend
  const deployments = {
    gameNFT: gameNFTAddress,
    gameStore: gameStoreAddress,
    network: (await ethers.provider.getNetwork()).name,
    chainId: (await ethers.provider.getNetwork()).chainId,
  };

  console.log("Deployment summary:", deployments);
  
  // TODO: Write deployment info to file for frontend consumption
  // const fs = require("fs");
  // fs.writeFileSync(
  //   "./deployments.json",
  //   JSON.stringify(deployments, null, 2)
  // );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
