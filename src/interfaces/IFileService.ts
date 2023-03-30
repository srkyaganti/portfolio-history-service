
interface IFileService {

  saveFile: (jobId: string, data: any) => Promise<string>
  getSignedFileUrl: (path: string) => Promise<string>

}

export {
  type IFileService
}
