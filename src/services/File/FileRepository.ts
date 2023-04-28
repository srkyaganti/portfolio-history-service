import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { AWSClient } from '../../clients/AWSClient'
import { type IAWSClient } from '../../clients/IAWSClient'
import Config from '../../config'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
import { CSLogger } from '../../logger/Logger'
import { type IFileRepository } from './IFileRepository'

class FileRepository implements IFileRepository {
  private readonly bucketName: string
  private readonly config: IServiceConfig
  private readonly awsClient: IAWSClient
  private readonly logger: CSLogger
  constructor() {
    this.config = new Config()
    this.awsClient = new AWSClient()
    this.bucketName = this.config.AWS_PORTFOLIO_HISTORY_BUCKET_NAME
    this.logger = new CSLogger()
  }

  // private async saveFileToDisk(file: File): Promise<void> {}
  private async saveFileToS3(
    fileId: string,
    file: Buffer,
    appendTimestamp = false
  ): Promise<string> {
    const now = Date.now()
    const directoryPath = this.config.AWS_PORTFOLIO_HISTORY_DIRECTORY_PATH

    const fileKey = `${directoryPath}/${fileId}${
      appendTimestamp ? `_${now}` : ''
    }.json`
    // TODO: try multipart upload
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: fileKey,
      Body: file,
      ContentEncoding: 'base64',
      ContentType: 'application/json'
    })

    try {
      await this.awsClient.s3.send(command)
      return fileKey
    } catch (saveFileError) {
      throw new Error('Failed to save file to S3')
    }
  }

  private async getFileFromS3(filePath: string): Promise<Buffer> {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: filePath
    })

    try {
      const response = await this.awsClient.s3.send(command)
      const responseString = await response.Body?.transformToString('utf-8')

      return Buffer.from(responseString as string, 'utf-8')
    } catch (getFileError) {
      this.logger.info({ getFileError })
      throw new Error('Failed to get file from S3')
    }
  }

  private async createSignedUrl(filePath: string): Promise<string> {
    const params = {
      Bucket: this.bucketName,
      Key: filePath
    }

    const command = new GetObjectCommand(params)

    return await getSignedUrl(this.awsClient.s3 as any, command as any, {
      expiresIn: 3600
    })
  }

  async saveFile(
    fileId: string,
    file: Buffer,
    appendTimestamp = false
  ): Promise<string> {
    // if (this.config.env === CloudEnvironmentsEnum.LOCAL) {
    //   await this.saveFileToDisk(file, path)
    // } else {
    //   await this.saveFileToS3(file, path)
    // }
    return await this.saveFileToS3(fileId, file, appendTimestamp)
  }

  async getFile(filePath: string): Promise<Buffer> {
    return await this.getFileFromS3(filePath)
  }

  async getSignedFileUrl(filePath: string): Promise<string> {
    return await this.createSignedUrl(filePath)
  }
}

export { FileRepository }
