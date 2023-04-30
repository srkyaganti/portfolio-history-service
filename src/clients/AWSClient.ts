import { S3Client } from '@aws-sdk/client-s3'
import Config from '../config'
import { type IServiceConfig } from '../interfaces/IServiceConfig'
import { type IAWSClient } from './IAWSClient'

class AWSClient implements IAWSClient {
  s3: S3Client
  private readonly config: IServiceConfig

  constructor() {
    this.config = new Config()
    this.s3 = new S3Client({
      region: this.config.AWS_REGION
    })
  }
}

export { AWSClient }
