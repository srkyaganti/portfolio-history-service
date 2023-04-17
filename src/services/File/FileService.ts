import { inject, injectable } from 'tsyringe'
import { IFileRepository } from './IFileRepository'
import { type IFileService } from './IFileService'

@injectable()
class FileService implements IFileService {
  constructor(
    @inject('IFileRepository')
    private readonly fileRepository: IFileRepository
  ) {}

  async saveFile(fileId: string, data: any): Promise<string> {
    const dataBuffer = Buffer.from(JSON.stringify(data))
    return await this.fileRepository.saveFile(fileId, dataBuffer)
  }

  async getFile(filePath: string): Promise<Buffer> {
    return await this.fileRepository.getFile(filePath)
  }

  async getSignedFileUrl(fileId: string): Promise<string> {
    return await this.fileRepository.getSignedFileUrl(fileId)
  }
}

export { FileService }
