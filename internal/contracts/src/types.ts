// TODO: Define TypeScript types for the game store contracts

export interface GameMetadata {
  title: string;
  developer: string;
  description: string;
  walrusStorageId: string;
  price: bigint;
  isActive: boolean;
}

export interface GameListing {
  gameId: number;
  title: string;
  developer: string;
  description: string;
  price: bigint;
  walrusStorageId: string;
  isActive: boolean;
  developer_address: string;
}

export interface GameNFTInfo {
  tokenId: number;
  owner: string;
  metadata: GameMetadata;
  hasDownloadAccess: boolean;
}

// TODO: Add types for Walrus storage integration
export interface WalrusStorageInfo {
  storageId: string;
  downloadUrl: string;
  fileSize: number;
  uploadTimestamp: number;
}

// TODO: Add types for user library
export interface UserLibrary {
  games: GameNFTInfo[];
  totalGames: number;
}

// TODO: Add types for publisher dashboard
export interface PublisherStats {
  gamesPublished: number;
  totalSales: bigint;
  totalRevenue: bigint;
  activeListings: GameListing[];
}

// TODO: Add contract event types
export interface GameMintedEvent {
  tokenId: bigint;
  buyer: string;
  title: string;
}

export interface GamePurchasedEvent {
  gameId: bigint;
  buyer: string;
  price: bigint;
}

export interface GameListedEvent {
  gameId: bigint;
  title: string;
  price: bigint;
  developer: string;
}
