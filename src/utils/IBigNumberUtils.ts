import type BigNumber from 'bignumber.js'
import { type StringOrNumber } from '../index.types'

interface IBigNumberUtils {
  add: (num1: StringOrNumber, num2: StringOrNumber) => BigNumber
  divide: (num1: StringOrNumber, num2: StringOrNumber) => BigNumber
  from: (num: StringOrNumber) => BigNumber
  isEqual: (num1: StringOrNumber, num2: StringOrNumber) => boolean
  isGreaterThan: (num1: StringOrNumber, num2: StringOrNumber) => boolean
  multiply: (num1: StringOrNumber, num2: StringOrNumber) => BigNumber
  pow: (num1: StringOrNumber, num2: StringOrNumber) => BigNumber
  sub: (num1: StringOrNumber, num2: StringOrNumber) => BigNumber
  toFixed: (num: StringOrNumber) => string
}

export { type IBigNumberUtils }
