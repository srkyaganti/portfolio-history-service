import {
  HttpClient,
  HttpMethod,
  type IHttpClient
} from '../../clients/HttpClient'
import Config from '../../config'
import { type NotificationEventsEnum } from '../../enums/Notifications'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
import { CSLogger } from '../../logger/Logger'
import { type INotificationRepository } from './INotificationRepository'
import {
  type ICoinshiftCoreNotificationRequest,
  type ICoinshiftCoreNotificationResponse
} from './INotificationService'

class NotificationRepository implements INotificationRepository {
  private readonly httpClient: IHttpClient
  private readonly config: IServiceConfig
  private readonly logger: CSLogger
  constructor() {
    this.httpClient = new HttpClient()
    this.config = new Config()
    this.logger = new CSLogger()
  }

  async publishNotificationToProvider(
    eventName: NotificationEventsEnum,
    data: any,
    publisher: string
  ): Promise<any> {
    try {
      const notificationResponse = await this.httpClient.call<
        ICoinshiftCoreNotificationRequest,
        ICoinshiftCoreNotificationResponse
      >({
        method: HttpMethod.POST,
        url: `${this.config.coinshiftCoreAPIBaseUrl}/notifications/publish`,
        headers: {
          'x-client-id': 'api_key',
          'x-client-secret': 'api_secret'
        },
        data: { eventName, notificationBody: data },
        config: {
          retryConfig: {
            maxRetries: 2
          }
        }
      })
      if (notificationResponse !== undefined || notificationResponse !== null) {
        return notificationResponse
      }
    } catch (notificationErr) {
      this.logger.error({ notificationErr })
    }
  }
}

export { NotificationRepository }
