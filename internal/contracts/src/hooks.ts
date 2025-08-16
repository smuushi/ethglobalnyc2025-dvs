// TODO: Implement React hooks for contract interactions
import {
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { gameNFTAbi, gameStoreAbi } from "./abis";
import { getContractAddress } from "./index";
import type { GameListing, GameMetadata } from "./types";

// TODO: Hook for reading game listings
export function useGameListing(gameId: number, chainId: number) {
  return useReadContract({
    address: getContractAddress("gameStore", chainId) as `0x${string}`,
    abi: gameStoreAbi,
    functionName: "gameListings",
    args: [BigInt(gameId)],
  });
}

// TODO: Hook for reading user's game library
export function useUserLibrary(userAddress: string, chainId: number) {
  return useReadContract({
    address: getContractAddress("gameStore", chainId) as `0x${string}`,
    abi: gameStoreAbi,
    functionName: "getUserLibrary",
    args: [userAddress as `0x${string}`],
  });
}

// TODO: Hook for checking NFT ownership
export function useGameNFTOwnership(tokenId: number, chainId: number) {
  return useReadContract({
    address: getContractAddress("gameNFT", chainId) as `0x${string}`,
    abi: gameNFTAbi,
    functionName: "ownerOf",
    args: [BigInt(tokenId)],
  });
}

// TODO: Hook for checking download access
export function useDownloadAccess(
  tokenId: number,
  userAddress: string,
  chainId: number
) {
  return useReadContract({
    address: getContractAddress("gameNFT", chainId) as `0x${string}`,
    abi: gameNFTAbi,
    functionName: "hasDownloadAccess",
    args: [BigInt(tokenId), userAddress as `0x${string}`],
  });
}

// TODO: Hook for getting Walrus storage ID
export function useWalrusStorageId(tokenId: number, chainId: number) {
  return useReadContract({
    address: getContractAddress("gameNFT", chainId) as `0x${string}`,
    abi: gameNFTAbi,
    functionName: "getWalrusStorageId",
    args: [BigInt(tokenId)],
  });
}

// TODO: Hook for purchasing games
export function usePurchaseGame() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const purchaseGame = (gameId: number, price: bigint, chainId: number) => {
    writeContract({
      address: getContractAddress("gameStore", chainId) as `0x${string}`,
      abi: gameStoreAbi,
      functionName: "purchaseGame",
      args: [BigInt(gameId)],
      value: price,
    });
  };

  return {
    purchaseGame,
    hash,
    isPending,
    error,
  };
}

// TODO: Hook for listing games (publishers)
export function useListGame() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const listGame = (
    title: string,
    developer: string,
    description: string,
    price: bigint,
    walrusStorageId: string,
    chainId: number
  ) => {
    writeContract({
      address: getContractAddress("gameStore", chainId) as `0x${string}`,
      abi: gameStoreAbi,
      functionName: "listGame",
      args: [title, developer, description, price, walrusStorageId],
    });
  };

  return {
    listGame,
    hash,
    isPending,
    error,
  };
}

// TODO: Hook for transaction confirmation
export function useTransactionConfirmation(hash: `0x${string}` | undefined) {
  return useWaitForTransactionReceipt({
    hash,
  });
}
