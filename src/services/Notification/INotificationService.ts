import {
  type NotificationEventsEnum,
  type NotificationPublisherEnum
} from '../../enums/Notifications'

interface INotificationService {
  publishNotification: <T>(
    eventName: NotificationEventsEnum,
    data: T,
    publisher?: NotificationPublisherEnum
  ) => Promise<any>
}

interface ICoinshiftCoreNotificationRequest {
  eventName: NotificationEventsEnum
  notificationBody: any
}

interface ICoinshiftCoreNotificationResponse {
  status: string
}

export {
  type INotificationService,
  type ICoinshiftCoreNotificationRequest,
  type ICoinshiftCoreNotificationResponse
}
