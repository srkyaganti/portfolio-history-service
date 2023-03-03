import Web3 from "web3";

const web3 = new Web3();

const getRpcWeb3Instance = (url: string) =>
  new Web3(new Web3.providers.HttpProvider(url));

const getWsWeb3Instance = (url: string) =>
  new Web3(new Web3.providers.WebsocketProvider(url));

const toCheckSum = (address: string) => {
  try {
    return web3.utils.toChecksumAddress(address);
  } catch (error) {
    return false;
  }
};

const checkCheckSum = (address: string) => {
  try {
    return web3.utils.checkAddressChecksum(address);
  } catch (error) {
    return false;
  }
};

export {
  web3,
  getRpcWeb3Instance,
  getWsWeb3Instance,
  toCheckSum,
  checkCheckSum,
};
