import { S3Client } from '@aws-sdk/client-s3'
import { inject, injectable, singleton } from 'tsyringe'
import { type IAWSClient } from '../interfaces/IAWSClient'
import { IServiceConfig } from '../interfaces/IServiceConfig'

@injectable()
@singleton()
class AWSClient implements IAWSClient {
  s3: S3Client

  constructor(
    @inject('IServiceConfig')
    private readonly config: IServiceConfig
  ) {
    this.s3 = new S3Client({
      region: this.config.AWS_REGION
    })
  }
}

export { AWSClient }
