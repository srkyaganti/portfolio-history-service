interface IFileService {
  saveFile: (fileId: string, data: any) => Promise<string>
  getSignedFileUrl: (path: string) => Promise<string>
}

export { type IFileService }
