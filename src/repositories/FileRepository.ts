import { type File } from 'buffer'
import { inject } from 'tsyringe'
import { IServiceConfig } from '../config/IServiceConfig'
import { CloudEnvironmentsEnum } from '../enums/CloudEnvironments'
import { IAWSClient } from '../interfaces/IAWSClient'
import { type IFileRepository } from '../interfaces/IFileRepository'

class FIleRepository implements IFileRepository {
  constructor (
    @inject('IServiceConfig')
    private readonly config: IServiceConfig,

    @inject('IAWSClient')
    private readonly awsClient: IAWSClient
  ) {}

  private async saveFileToDisk (file: File, path: string): Promise<void> {}
  private async saveFileToS3 (file: File, path: string): Promise<void> {}

  async saveFile (file: File, path: string): Promise<void> {
    if (this.config.env === CloudEnvironmentsEnum.LOCAL) {
      await this.saveFileToDisk(file, path)
    } else {
      await this.saveFileToS3(file, path)
    }
  }

  async getSignedFileUrl (path: string): Promise<string> {
    return ''
  }
}

export { FIleRepository }
