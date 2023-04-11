import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { type File } from 'buffer'
import { inject, injectable } from 'tsyringe'
import { IAWSClient } from '../../interfaces/IAWSClient'
import { type IFileRepository } from '../../interfaces/IFileRepository'
import { IServiceConfig } from '../../interfaces/IServiceConfig'

@injectable()
class FileRepository implements IFileRepository {
  constructor(
    @inject('IServiceConfig')
    private readonly config: IServiceConfig,

    @inject('IAWSClient')
    private readonly awsClient: IAWSClient
  ) {}

  private async saveFileToDisk(file: File): Promise<void> {}
  private async saveFileToS3(fileId: string, file: Buffer): Promise<string> {
    const now = Date.now()
    const directoryPath = this.config.AWS_PORTFOLIO_HISTORY_DIRECTORY_PATH
    const bucketName = this.config.AWS_PORTFOLIO_HISTORY_BUCKET_NAME
    const fileKey = `${directoryPath}/${fileId}_${now}.json`
    // TODO: try multipart upload
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: fileKey,
      Body: file,
      ContentEncoding: 'base64',
      ContentType: 'application/json'
    })

    try {
      const response = await this.awsClient.s3.send(command)
      console.log({ response })
      return fileKey
    } catch (error) {
      console.log(error)
      throw new Error('Failed to save file to S3')
    }
  }

  private async createSignedUrl(filePath: string): Promise<string> {
    const bucketName = this.config.AWS_PORTFOLIO_HISTORY_BUCKET_NAME
    const params = {
      Bucket: bucketName,
      Key: filePath
    }

    const command = new GetObjectCommand(params)

    return await getSignedUrl(this.awsClient.s3 as any, command as any, {
      expiresIn: 3600
    })
  }

  async saveFile(fileId: string, file: Buffer): Promise<string> {
    // if (this.config.env === CloudEnvironmentsEnum.LOCAL) {
    //   await this.saveFileToDisk(file, path)
    // } else {
    //   await this.saveFileToS3(file, path)
    // }
    return await this.saveFileToS3(fileId, file)
  }

  async getSignedFileUrl(filePath: string): Promise<string> {
    return await this.createSignedUrl(filePath)
  }
}

export { FileRepository }
