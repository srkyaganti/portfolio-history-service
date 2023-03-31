import { inject, injectable } from 'tsyringe'
import { IFileRepository } from '../../interfaces/IFileRepository'
import { type IFileService } from '../../interfaces/IFileService'

@injectable()
class FileService implements IFileService {
  constructor (
    @inject('IFileRepository')
    private readonly fileRepository: IFileRepository
  ) {}

  async saveFile (jobId: string, data: any): Promise<string> {
    const dataBuffer = Buffer.from(JSON.stringify(data))
    return await this.fileRepository.saveFile(jobId, dataBuffer)
  }

  async getSignedFileUrl (fileId: string): Promise<string> {
    return await this.fileRepository.getSignedFileUrl(fileId)
  }
}

export {
  FileService
}
