class BlockchainAddress {
  _address: string;

  constructor(address: string) {
    this.validateAddress(address);
    this._address = address;
  }

  get address(): string {
    return this._address;
  }

  private validateAddress(address: string): void {
    if (!address || address.length < 10) {
      // TODO - use a custom error class
      throw new Error("Address is required");
    }
  }

  toChecksum(): string {
    // TODO: convert to checksum address
    return this._address;
  }

  toLowerCase(): string {
    return this._address.toLowerCase();
  }
}

export default BlockchainAddress;
