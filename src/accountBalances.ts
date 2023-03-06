import { MultiCall, ShapeWithLabel } from "eth-multicall";
import erc20Abi from "./abis/evm/erc20.json";
import { config } from "./config";
import { IAccount, IToken } from "./index.types";
import { getNativeTokenInfo } from "./utils";

import { AbiItem } from "web3-utils";
import { BigNumberUtils } from "./utils/bigNumber";
import { getRpcWeb3Instance } from "./utils/web3";

interface IOptions {
  blockHeight: number;
}

interface IGetAccountBalance {
  networkId: keyof typeof config.networks;
  accounts: IAccount[];
  tokens: IToken[];
  options: IOptions;
}

interface IMultiCallBalanceRequests {
  balance: string;
  decimals: number;
  uniqueIdentifier: string;
  symbol: string;
}

const getAccountBalances = async ({
  networkId,
  accounts,
  tokens,
  options = {} as IOptions,
}: IGetAccountBalance) => {
  const networkConfig = config.networks[networkId];

  const web3 = getRpcWeb3Instance(networkConfig.networkRpcUrl);
  try {
    const erc20 = erc20Abi as AbiItem[];

    const multiCall = new MultiCall(
      web3,
      networkConfig.multiCallContractAddress
    );

    const requests = [] as IMultiCallBalanceRequests[];

    tokens.forEach(({ address: tokenAddress, symbol, networkId }) => {
      tokenAddress = web3.utils.toChecksumAddress(tokenAddress);

      const accountsByNetwork = accounts.filter(
        ({ networkId: accountNetworkId }) => accountNetworkId === networkId
      );
      try {
        const ecr20Contract = new web3.eth.Contract(erc20, tokenAddress);
        requests.push(
          ...accountsByNetwork.map(
            ({ address: accountAddress, networkId }) => ({
              balance: ecr20Contract.methods.balanceOf(accountAddress),
              decimals: ecr20Contract.methods.decimals(),
              uniqueIdentifier: `${networkId}#${accountAddress}#${tokenAddress}`,
              symbol,
            })
          )
        );
      } catch (error) {
        console.error(error);
      }
    });

    const multiCallResponse = await multiCall.all(
      [requests as unknown as ShapeWithLabel[]],
      options
    );

    const result = {} as Record<string, Record<string, number>>;
    const accountBalances = multiCallResponse.flat(2);
    for (const accountBalance of accountBalances) {
      const { uniqueIdentifier } = accountBalance;
      let { balance, decimals } = accountBalance;
      const [networkId, accountAddress, tokenAddress] =
        uniqueIdentifier.split("#");
      const key = `${networkId}_${accountAddress}`;
      if (decimals == null && balance == null) {
        balance = await web3.eth.getBalance(accountAddress);
        decimals = 18;
      }
      const transformedBalance =
        decimals > 0
          ? BigNumberUtils.divide(balance, 10 ** decimals)
              .decimalPlaces(18)
              .toNumber()
          : BigNumberUtils.from(balance).decimalPlaces(18).toNumber();

      if (!result[key]) {
        result[key] = {};
      }

      if (transformedBalance > 0) {
        result[key][tokenAddress] = transformedBalance;
      }
    }

    const nativeTokenInfo = getNativeTokenInfo(networkId);

    const nativeTokenBalances = await Promise.all(
      accounts.map(({ address: accountAddress }) =>
        web3.eth.getBalance(accountAddress, options.blockHeight)
      )
    );

    for (let i = 0; i < accounts.length; i++) {
      const { address: accountAddress, networkId } = accounts[i];
      const balance = nativeTokenBalances[i];
      const transformedBalance = BigNumberUtils.divide(
        balance,
        10 ** nativeTokenInfo.decimal
      )
        .decimalPlaces(nativeTokenInfo.decimal)
        .toNumber();
      const key = `${networkId}_${accountAddress}`;
      if (!result[key]) {
        result[key] = {};
      }

      if (transformedBalance > 0) {
        result[key][nativeTokenInfo.address] = transformedBalance;
      }
    }

    return result;
  } catch (error) {
    console.error(
      `Error while getting balance of ${JSON.stringify(accounts)}`,
      error
    );
    throw error;
  }
};

export { getAccountBalances };
