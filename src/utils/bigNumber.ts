import { BigNumber } from 'bignumber.js'
import { type StringOrNumber } from '../index.types'
import { type IBigNumberUtils } from '../interfaces/IBigNumberUtils'

class BigNumberUtils implements IBigNumberUtils {
  public from (num: StringOrNumber): BigNumber {
    const result = new BigNumber(num)
    if (result.isNaN()) {
      // TODO: add custom and detailed error here
      throw new Error(`Invalid number: ${num}`)
    }

    return result
  }

  public multiply (num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return this.from(num1).multipliedBy(this.from(num2))
  }

  public divide (num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return this.from(num1).dividedBy(this.from(num2))
  }

  public add (num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return this.from(num1).plus(this.from(num2))
  }

  public sub (num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return this.from(num1).minus(this.from(num2))
  }

  public isGreaterThan (num1: StringOrNumber, num2: StringOrNumber): boolean {
    return this.from(num1).isGreaterThan(this.from(num2))
  }

  public isEqual (num1: StringOrNumber, num2: StringOrNumber): boolean {
    return this.from(num1).isEqualTo(this.from(num2))
  }

  public toFixed (num: StringOrNumber): string {
    return this.from(num).toFixed()
  }

  public pow (num1: StringOrNumber, num2: StringOrNumber): BigNumber {
    return this.from(num1).pow(this.from(num2))
  }
}
export { BigNumberUtils }
