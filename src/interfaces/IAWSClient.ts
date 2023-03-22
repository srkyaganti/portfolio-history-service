import { type S3Client } from '@aws-sdk/client-s3'

interface IAWSClient {
  s3: S3Client
}

export {
  type IAWSClient
}
