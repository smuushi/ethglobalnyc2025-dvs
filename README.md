# 🎮 Decentralized Game Store

> Give game ownership back to the players - No censorship, true ownership, freedom to resell

A decentralized videogame storefront built on Flow EVM that uses NFTs to represent game ownership and Walrus storage for censorship-resistant game distribution.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Yarn 4+
- MetaMask or compatible Web3 wallet

### Development Setup

1. **Install dependencies**
   ```bash
   corepack enable
   yarn install
   ```

2. **Start development servers**
   ```bash
   yarn dev:web  # Start frontend only
   # or
   yarn dev      # Start all services
   ```

3. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Architecture

This project uses a modern monorepo structure with:

- **Frontend**: Next.js + ChakraUI + TypeScript
- **Smart Contracts**: Hardhat + Flow EVM + OpenZeppelin
- **Web3 Integration**: Wagmi + Viem + RainbowKit
- **Storage**: Walrus for game files (TODO)

## 📁 Project Structure

```
game-store/
├── apps/
│   ├── web/                 # Next.js frontend
│   └── contracts/           # Smart contracts (Flow EVM)
├── internal/
│   ├── contracts/           # Contract interaction hooks
│   ├── core/               # Business logic (TODO)
│   └── validation/         # Zod schemas (TODO)
├── tooling/
│   ├── eslint-config/      # Shared ESLint config
│   └── tsconfig/           # Shared TypeScript config
└── packages/               # External packages (TODO)
```

## 🎯 Core Features (MVP)

### ✅ Completed
- [x] Monorepo structure with Turborepo
- [x] Flow EVM integration with Wagmi
- [x] Basic frontend with wallet connection
- [x] Smart contract templates with TODOs

### 🚧 In Progress (TODOs)
- [ ] GameNFT contract implementation
- [ ] GameStore marketplace contract
- [ ] Walrus storage integration
- [ ] Game upload/download system
- [ ] User library interface
- [ ] Publisher dashboard

### 🎮 User Flows

1. **Game Publishing**
   - Developer uploads game files to Walrus
   - Creates listing with metadata and price
   - Game becomes available for purchase

2. **Game Purchasing**
   - User browses game catalog
   - Purchases game with Flow tokens
   - Receives NFT representing ownership
   - Gains download access

3. **Game Transfer**
   - NFT owner can transfer/sell their game
   - Download access automatically transfers
   - Original owner loses access

## 🔧 Smart Contracts

### GameNFT.sol
- ERC721 NFT representing game ownership
- Links to Walrus storage for game files
- Controls download access based on ownership

### GameStore.sol
- Marketplace for buying/selling games
- Handles payments and royalties
- Manages game listings and metadata

## 🌐 Flow EVM Integration

This project is built specifically for Flow EVM, leveraging:

- **Fast finality**: ~10 seconds (vs weeks for other L2s)
- **Low costs**: <$0.01 per transaction
- **EVM compatibility**: Deploy existing Solidity contracts
- **Flow features**: Access to native VRF and account abstraction

### Network Configuration

- **Testnet**: Chain ID 545
- **Mainnet**: Chain ID 747
- **RPC**: Configured in `apps/web/src/lib/wagmi.ts`

## 📦 Development Commands

```bash
# Development
yarn dev              # Start all apps
yarn dev:web          # Start frontend only

# Building
yarn build            # Build all packages
yarn typecheck        # Type check all packages

# Smart Contracts
yarn workspace @game-store/contracts compile
yarn workspace @game-store/contracts test
yarn workspace @game-store/contracts deploy:flow-testnet

# Linting & Formatting
yarn lint             # Lint all packages
yarn format           # Format with Prettier
```

## 🔐 Environment Setup

1. **Copy environment files**
   ```bash
   cp .env.example .env.local
   cp apps/web/.env.example apps/web/.env.local
   ```

2. **Get WalletConnect Project ID**
   - Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
   - Create a new project
   - Copy the Project ID to your `.env.local`

3. **Configure Flow EVM**
   - Add your private key for contract deployment
   - Update contract addresses after deployment

## 🚀 Deployment

### Smart Contracts

```bash
# Deploy to Flow Testnet
yarn workspace @game-store/contracts deploy:flow-testnet

# Update contract addresses in frontend
# Edit apps/web/.env.local with deployed addresses
```

### Frontend

```bash
# Deploy to Vercel
vercel --prod

# Or build for static hosting
yarn build:web
```

## 🔄 TODO: Walrus Integration

The storage layer integration is planned with the following architecture:

1. **Game Upload**: Publishers upload to Walrus, get storage ID
2. **Access Control**: Smart contracts verify NFT ownership
3. **Download**: Frontend fetches from Walrus with proof of ownership
4. **Transfer**: Ownership changes automatically update access

## 📚 Key Technologies

- **[Flow EVM](https://developers.flow.com/build/flow#flow-evm)**: Ethereum-compatible blockchain
- **[Wagmi](https://wagmi.sh/)**: React hooks for Ethereum
- **[ChakraUI](https://chakra-ui.com/)**: Component library
- **[Turborepo](https://turbo.build/)**: Monorepo build system
- **[Hardhat](https://hardhat.org/)**: Ethereum development environment

## 🤝 Contributing

This is a hackathon project scaffold. The implementation is filled with TODOs that need to be completed:

1. Smart contract logic implementation
2. Walrus storage integration
3. Frontend component development
4. Testing and deployment scripts

## 📄 License

MIT License - see LICENSE file for details

---

**Built for ETH Global NYC 2024** 🗽
