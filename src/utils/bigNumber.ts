import { BigNumber } from "bignumber.js";

type StringOrNumber = number | string | BigNumber;

const multiply = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.multipliedBy(num2);
};

const div = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.div(num2);
};

const add = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.plus(num2);
};

const sub = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.minus(num2);
};

const isGreaterThan = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.isGreaterThan(num2);
};

const isEqual = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.isEqualTo(num2);
};

const wrap = (num1: StringOrNumber) => new BigNumber(num1);

const toFixed = (num1: StringOrNumber) =>
  BigNumber.isBigNumber(num1) ? num1.toFixed() : new BigNumber(num1).toFixed();

const pow = (num1: StringOrNumber, num2: StringOrNumber) => {
  num1 = BigNumber.isBigNumber(num1) ? num1 : new BigNumber(num1);
  num2 = BigNumber.isBigNumber(num2) ? num2 : new BigNumber(num2);
  return num1.pow(num2);
};

export { multiply, wrap, div, add, sub, toFixed, isGreaterThan, pow, isEqual };
