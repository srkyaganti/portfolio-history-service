import { type File } from 'buffer'

interface IFileService {

  saveFile: (file: File, path: string) => Promise<void>
  getSignedFileUrl: (path: string) => Promise<string>

}

export {
  type IFileService
}
