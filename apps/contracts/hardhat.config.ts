import "@nomicfoundation/hardhat-toolbox";
import "@typechain/hardhat";
import { HardhatUserConfig } from "hardhat/config";

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545",
    },
    flowTestnet: {
      url: "https://testnet.evm.nodes.onflow.org",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 545,
    },
    flowMainnet: {
      url: "https://mainnet.evm.nodes.onflow.org",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 747,
    },
  },
  typechain: {
    outDir: "typechain-types",
    target: "ethers-v6",
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  etherscan: {
    // Flow EVM doesn't use traditional Etherscan, but we can configure for potential verification
    apiKey: {
      flowTestnet: "YOUR_API_KEY_HERE",
      flowMainnet: "YOUR_API_KEY_HERE",
    },
    customChains: [
      {
        network: "flowTestnet",
        chainId: 545,
        urls: {
          apiURL: "https://evm-testnet.flowscan.org/api",
          browserURL: "https://evm-testnet.flowscan.org",
        },
      },
      {
        network: "flowMainnet",
        chainId: 747,
        urls: {
          apiURL: "https://evm.flowscan.org/api",
          browserURL: "https://evm.flowscan.org",
        },
      },
    ],
  },
};

export default config;
