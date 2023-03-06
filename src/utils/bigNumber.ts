import { BigNumber } from "bignumber.js";

type StringOrNumber = number | string | BigNumber;

class BigNumberUtils {
  private constructor() {}

  static multiply(num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return BigNumberUtils.from(num1).multipliedBy(BigNumberUtils.from(num2));
  }

  static divide(num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return BigNumberUtils.from(num1).dividedBy(BigNumberUtils.from(num2));
  }

  static add(num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return BigNumberUtils.from(num1).plus(BigNumberUtils.from(num2));
  }

  static sub(num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return BigNumberUtils.from(num1).minus(BigNumberUtils.from(num2));
  }

  static isGreaterThan(num1: StringOrNumber, num2: StringOrNumber): Boolean {
    return BigNumberUtils.from(num1).isGreaterThan(BigNumberUtils.from(num2));
  }

  static isEqual(num1: StringOrNumber, num2: StringOrNumber): Boolean {
    return BigNumberUtils.from(num1).isEqualTo(BigNumberUtils.from(num2));
  }

  static from(num1: StringOrNumber): BigNumber {
    const result = new BigNumber(num1);
    if (result.isNaN()) {
      // TODO: add custom and detailed error here
      throw new Error(`Invalid number: ${num1}`);
    }

    return result;
  }

  static toFixed(num1: StringOrNumber): string {
    return BigNumberUtils.from(num1).toFixed();
  }

  static pow(num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return BigNumberUtils.from(num1).pow(BigNumberUtils.from(num2));
  }
}
export { BigNumberUtils };
