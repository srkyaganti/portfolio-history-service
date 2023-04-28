import {
  NotificationPublisherEnum,
  type NotificationEventsEnum
} from '../../enums/Notifications'
import { CSLogger } from '../../logger/Logger'
import { type INotificationRepository } from './INotificationRepository'
import { type INotificationService } from './INotificationService'
import { NotificationRepository } from './NotificationRepository'

class NotificationService implements INotificationService {
  private readonly logger: CSLogger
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
