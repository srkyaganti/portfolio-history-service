interface IFileRepository {
  saveFile: (fileId: string, file: Buffer) => Promise<string>
  getFile: (filePath: string) => Promise<Buffer>
  getSignedFileUrl: (path: string) => Promise<string>
}

export { type IFileRepository }
