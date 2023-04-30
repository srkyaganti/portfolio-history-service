interface IFileService {
  saveFile: (
    fileId: string,
    data: any,
    appendTimestamp?: boolean
  ) => Promise<string>
  getSignedFileUrl: (path: string) => Promise<string>
  getFile: (filePath: string) => Promise<Buffer>
}

export { type IFileService }
