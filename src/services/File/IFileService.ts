interface IFileService {
  saveFile: (fileId: string, data: any) => Promise<string>
  getSignedFileUrl: (path: string) => Promise<string>
  getFile: (filePath: string) => Promise<Buffer>
}

export { type IFileService }
