import { FileRepository } from './FileRepository'
import { type IFileRepository } from './IFileRepository'
import { type IFileService } from './IFileService'

class FileService implements IFileService {
  private readonly fileRepository: IFileRepository
  constructor() {
    this.fileRepository = new FileRepository()
  }

  async saveFile(
    fileId: string,
    data: any,
    appendTimestamp = false
  ): Promise<string> {
    const dataBuffer = Buffer.from(JSON.stringify(data))
    return await this.fileRepository.saveFile(
      fileId,
      dataBuffer,
      appendTimestamp
    )
  }

  async getFile(filePath: string): Promise<Buffer> {
    return await this.fileRepository.getFile(filePath)
  }

  async getSignedFileUrl(fileId: string): Promise<string> {
    return await this.fileRepository.getSignedFileUrl(fileId)
  }
}

export { FileService }
