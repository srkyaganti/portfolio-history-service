interface IInterActivityFile<T> {
  pack: (input: T) => string | Buffer

  unpack: (input: string | Buffer) => T
}
