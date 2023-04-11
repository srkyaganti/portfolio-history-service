interface IFileRepository {
  saveFile: (fileId: string, file: Buffer) => Promise<string>
  getSignedFileUrl: (path: string) => Promise<string>
}

export { type IFileRepository }
