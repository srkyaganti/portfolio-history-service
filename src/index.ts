import { getAccountBalances } from "./accountBalances";
import { tokenList } from "./utils/tokens";

(async () => {
  const result = await getAccountBalances({
    networkId: 137,
    accounts: [
      {
        address: "0xbbFa09C4F305aC1Fa500Dde404390416Cc5656E3",
        networkId: 137,
      },
    ],
    tokens: tokenList,
    options: {
      blockHeight: 0,
    },
  });

  console.log({ result });
})();
