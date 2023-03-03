import dotenv from "dotenv";

dotenv.config();

const networkMapping = {
  1: {
    networkRpcUrl: process.env.MAINNET_RPC_URL,
    multiCallContractAddress: "0x5Eb3fa2DFECdDe21C950813C665E9364fa609bD2",
  },
  137: {
    networkRpcUrl: process.env.POLYGON_RPC_URL,
    multiCallContractAddress: "0x504293610af571675991fb38e77c23103b9a4984",
  },
  56: {
    networkRpcUrl: process.env.BNB_CHAIN_RPC_URL,
    multiCallContractAddress: "0x2cC1971Ed2aB00BF83c9d800051Cfc2E409f865a",
  },
  43114: {
    networkRpcUrl: process.env.AVALANCHE_RPC_URL,
    multiCallContractAddress: "0x2b14Cd0A35B08dED055F22f0173ffe23AaEB8967",
  },
  42161: {
    networkRpcUrl: process.env.ARBITRUM_RPC_URL,
    multiCallContractAddress: "0x43B6CA5Bdf77eE13E6D4dDFbAE003b4e2A5d8F1F",
  },
  100: {
    networkRpcUrl: process.env.GNOSIS_CHAIN_RPC_URL,
    multiCallContractAddress: "0xD9258d391a8520754d6974A558a0d7Dd293D6f66",
  },
  10: {
    networkRpcUrl: process.env.OPTIMISM_RPC_URL,
    multiCallContractAddress: "0x616c8A1a3D8a10611286C60b30E60d0B03F835B8",
  },
  5: {
    networkRpcUrl: process.env.GOERLI_RPC_URL,
    multiCallContractAddress: "0xD9258d391a8520754d6974A558a0d7Dd293D6f66",
  },
} as Record<number, Record<string, string>>;

const config = {
  env: process.env.NODE_ENV,
  networks: networkMapping,
};

export { config };
