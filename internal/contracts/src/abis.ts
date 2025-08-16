// TODO: Add contract ABIs - these will be generated from the compiled contracts

// Placeholder ABIs - these need to be replaced with actual ABIs after contract compilation
export const gameNFTAbi = [
  // TODO: Add GameNFT contract ABI
  {
    inputs: [
      { name: "tokenId", type: "uint256" },
      { name: "user", type: "address" },
    ],
    name: "hasDownloadAccess",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "tokenId", type: "uint256" }],
    name: "ownerOf",
    outputs: [{ name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "tokenId", type: "uint256" }],
    name: "getWalrusStorageId",
    outputs: [{ name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

export const gameStoreAbi = [
  // TODO: Add GameStore contract ABI
  {
    inputs: [{ name: "gameId", type: "uint256" }],
    name: "gameListings",
    outputs: [
      { name: "gameId", type: "uint256" },
      { name: "title", type: "string" },
      { name: "developer", type: "string" },
      { name: "description", type: "string" },
      { name: "price", type: "uint256" },
      { name: "walrusStorageId", type: "string" },
      { name: "isActive", type: "bool" },
      { name: "developer_address", type: "address" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserLibrary",
    outputs: [{ name: "", type: "uint256[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "gameId", type: "uint256" }],
    name: "purchaseGame",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      { name: "title", type: "string" },
      { name: "developer", type: "string" },
      { name: "description", type: "string" },
      { name: "price", type: "uint256" },
      { name: "walrusStorageId", type: "string" },
    ],
    name: "listGame",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

// TODO: After contracts are compiled, replace these with:
// import { GameNFT__factory, GameStore__factory } from "../../apps/contracts/typechain-types";
// export const gameNFTAbi = GameNFT__factory.abi;
// export const gameStoreAbi = GameStore__factory.abi;
