/* eslint-disable @typescript-eslint/no-unused-expressions */
import { expect } from 'chai'
import 'mocha'
import 'reflect-metadata'
import { BigNumberUtils } from './bigNumber'

describe('BigNumberUtils', () => {
  const BigNumberUtilsInstance = new BigNumberUtils()
  describe('should throw error when you try to send wrong input', () => {
    it('should add two numbers', () => {
      expect(() => BigNumberUtilsInstance.add('arun', 'rakesh')).throws(
        Error,
        'Invalid number: arun'
      )
    })
  })

  describe('multiply', () => {
    it('should multiply two numbers', () => {
      const result = BigNumberUtilsInstance.multiply(2, 3)
      expect(result.toString()).to.equal('6')
    })

    it('should multiply two strings', () => {
      const result = BigNumberUtilsInstance.multiply('2', '3')
      expect(result.toString()).to.equal('6')
    })

    it('should multiply two big decimals', () => {
      const result = BigNumberUtilsInstance.multiply('0.1', '0.2')
      expect(result.toString()).to.equal('0.02')
    })
  })

  describe('divide', () => {
    it('should divide two numbers', () => {
      const result = BigNumberUtilsInstance.divide(10, 2)
      expect(result.toString()).to.equal('5')
    })

    it('should divide two strings', () => {
      const result = BigNumberUtilsInstance.divide('10', '2')
      expect(result.toString()).to.equal('5')
    })

    it('should divide two big decimals', () => {
      const result = BigNumberUtilsInstance.divide('0.2', '0.1')
      expect(result.toString()).to.equal('2')
    })
  })

  describe('add', () => {
    it('should add two numbers', () => {
      const result = BigNumberUtilsInstance.add(2, 3)
      expect(result.toString()).to.equal('5')
    })

    it('should add two strings', () => {
      const result = BigNumberUtilsInstance.add('2', '3')
      expect(result.toString()).to.equal('5')
    })

    it('should add two big decimals', () => {
      const result = BigNumberUtilsInstance.add('0.1', '0.2')
      expect(result.toString()).to.equal('0.3')
    })
  })

  describe('sub', () => {
    it('should subtract two numbers', () => {
      const result = BigNumberUtilsInstance.sub(5, 3)
      expect(result.toString()).to.equal('2')
    })

    it('should subtract two strings', () => {
      const result = BigNumberUtilsInstance.sub('5', '3')
      expect(result.toString()).to.equal('2')
    })

    it('should subtract two big decimals', () => {
      const result = BigNumberUtilsInstance.sub('0.3', '0.1')
      expect(result.toString()).to.equal('0.2')
    })
  })

  describe('isGreaterThan', () => {
    it('should return true when first number is greater than second number', () => {
      const result = BigNumberUtilsInstance.isGreaterThan(10, 2)
      expect(result).to.be.true
    })

    it('should return false when first number is smaller than second number', () => {
      const result = BigNumberUtilsInstance.isGreaterThan(2, 10)
      expect(result).to.be.false
    })

    it('should return false when both numbers are equal', () => {
      const result = BigNumberUtilsInstance.isGreaterThan(5, 5)
      expect(result).to.be.false
    })
  })

  describe('isEqual', () => {
    it('should return true when both numbers are equal', () => {
      const result = BigNumberUtilsInstance.isEqual(5, 5)
      expect(result).to.be.true
    })

    it('should return false when both numbers are not equal', () => {
      const result = BigNumberUtilsInstance.isEqual(5, 10)
      expect(result).to.be.false
    })
  })

  describe('from', () => {
    it('should create a BigNumber from a number', () => {
      const result = BigNumberUtilsInstance.from(5)
      expect(result.toString()).to.equal('5')
    })

    it('should create a BigNumber from a string', () => {
      const result = BigNumberUtilsInstance.from('5')
      expect(result.toString()).to.equal('5')
    })

    it('should create a BigNumber from a big decimal', () => {
      const result = BigNumberUtilsInstance.from('0.1')
      expect(result.toString()).to.equal('0.1')
    })
  })

  describe('toFixed', () => {
    it('should convert a number to a string with fixed decimal places', () => {
      const result = BigNumberUtilsInstance.toFixed(5.1234)
      expect(result).to.equal('5')
    })

    it('should convert a string to a string with fixed decimal places', () => {
      const result = BigNumberUtilsInstance.toFixed('5.1234')
      expect(result).to.equal('5')
    })

    it('should convert a big decimal to a string with fixed decimal places', () => {
      const result = BigNumberUtilsInstance.toFixed('0.1234')
      expect(result).to.equal('0')
    })
  })

  describe('pow', () => {
    it('should raise a number to a power', () => {
      const result = BigNumberUtilsInstance.pow(2, 3)
      expect(result.toString()).to.equal('8')
    })

    it('should raise a string to a power', () => {
      const result = BigNumberUtilsInstance.pow('2', '3')
      expect(result.toString()).to.equal('8')
    })

    it('should raise a big decimal to a power', () => {
      const result = BigNumberUtilsInstance.pow('0.1', '2')
      expect(result.toString()).to.equal('0.01')
    })
  })

  describe('NaN', () => {
    it('should throw an error when "NaN" is supplied in number', () => {
      expect(() => BigNumberUtilsInstance.add('NaN', '3')).to.throw()
    })
  })
})
