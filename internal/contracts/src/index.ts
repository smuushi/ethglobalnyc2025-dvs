// TODO: Export contract interaction utilities for the game store

export * from "./types";
export * from "./hooks";
export * from "./abis";

// TODO: Add contract addresses for different networks
export const CONTRACT_ADDRESSES = {
  flowTestnet: {
    gameNFT: "0x...", // TODO: Add deployed contract address
    gameStore: "0x...", // TODO: Add deployed contract address
  },
  flowMainnet: {
    gameNFT: "0x...", // TODO: Add deployed contract address  
    gameStore: "0x...", // TODO: Add deployed contract address
  },
} as const;

// TODO: Add helper functions for contract interactions
export const getContractAddress = (
  contract: "gameNFT" | "gameStore",
  chainId: number
) => {
  // TODO: Implement contract address resolution based on chain ID
  switch (chainId) {
    case 545: // Flow Testnet
      return CONTRACT_ADDRESSES.flowTestnet[contract];
    case 747: // Flow Mainnet
      return CONTRACT_ADDRESSES.flowMainnet[contract];
    default:
      throw new Error(`Unsupported chain ID: ${chainId}`);
  }
};
