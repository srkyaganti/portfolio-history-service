import {
  NotificationPublisherEnum,
  type NotificationEventsEnum
} from '../../enums/Notifications'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import { type INotificationRepository } from './INotificationRepository'
import { type INotificationService } from './INotificationService'
import { NotificationRepository } from './NotificationRepository'

class NotificationService implements INotificationService {
  private readonly logger: ILogger
  private readonly notificationRepository: INotificationRepository
  constructor() {
    this.logger = new CSLogger()
    this.notificationRepository = new NotificationRepository()
  }

  async publishNotification<T>(
    eventName: NotificationEventsEnum,
    data: T,
    publisher = NotificationPublisherEnum.COINSHIFT_CORE
  ): Promise<any> {
    return await this.notificationRepository.publishNotificationToProvider(
      eventName,
      data,
      publisher
    )
  }
}
export { NotificationService }
