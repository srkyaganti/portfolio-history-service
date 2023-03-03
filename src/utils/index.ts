const getNativeTokenInfo = (networkId: string | number) => {
  switch (Number(networkId)) {
    case 1:
      return {
        id: "1_0x0000000000000000000000000000000000000000",
        networkId: 1,
        symbol: "ETH",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "weth",
      };
    case 5:
      return {
        id: "5_0x0000000000000000000000000000000000000000",
        networkId: 5,
        symbol: "ETH",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "weth",
      };
    case 10:
      return {
        id: "10_0x0000000000000000000000000000000000000000",
        networkId: 10,
        symbol: "OETH",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "weth",
      };
    case 56:
      return {
        id: "56_0x0000000000000000000000000000000000000000",
        networkId: 56,
        symbol: "BNB",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "wbnb",
      };
    case 137:
      return {
        id: "137_0x0000000000000000000000000000000000000000",
        networkId: 137,
        symbol: "MATIC",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "matic-network",
      };
    case 43114:
      return {
        id: "43114_0x0000000000000000000000000000000000000000",
        networkId: 43114,
        symbol: "AVAX",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "avalanche-2",
      };
    case 42161:
      return {
        id: "42161_0x0000000000000000000000000000000000000000",
        networkId: 42161,
        symbol: "AETH",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "weth",
      };
    case 100:
      return {
        id: "100_0x0000000000000000000000000000000000000000",
        networkId: 100,
        symbol: "XDAI",
        address: "0x0000000000000000000000000000000000000000",
        decimal: 18,
        priceSourceId: "xdai",
      };
    default:
      throw new Error(
        `Unsupported networkId: ${typeof networkId} ${networkId}`
      );
  }
};

export { getNativeTokenInfo };
