import { type File } from 'buffer'
import { inject, injectable } from 'tsyringe'
import { IFileRepository } from '../../interfaces/IFileRepository'
import { type IFileService } from '../../interfaces/IFileService'

@injectable()
class FileService implements IFileService {
  constructor (
    @inject('IFileRepository')
    private readonly fileRepository: IFileRepository
  ) {}

  async saveFile (file: File, path: string): Promise<void> {
  }

  async getSignedFileUrl (fileId: string): Promise<string> {
    return ''
  }
}

export {
  FileService
}
