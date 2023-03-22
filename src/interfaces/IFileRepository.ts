import { type File } from 'buffer'

interface IFileRepository {

  saveFile: (file: File, path: string) => Promise<void>
  getSignedFileUrl: (path: string) => Promise<string>

}

export {
  type IFileRepository
}
