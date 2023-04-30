import {
  type NotificationEventsEnum,
  type NotificationPublisherEnum
} from '../../enums/Notifications'

interface INotificationRepository {
  publishNotificationToProvider: (
    event: NotificationEventsEnum,
    data: any,
    publisher: NotificationPublisherEnum
  ) => Promise<any>
}

export { type INotificationRepository }
