import { Platform } from 'react-native'
import AsyncStorage from '@react-native-community/async-storage'
import * as Notifications from 'expo-notifications'
import * as Permissions from 'expo-permissions'
import Constants from 'expo-constants'

const NOTIFICATION_KEY = 'flashcards:notifications'

const supportsNotifications = Constants.isDevice && (Platform.OS === 'ios' || Platform.OS === 'android')

export async function clearLocalNotification () {
  supportsNotifications &&
  AsyncStorage.removeItem(NOTIFICATION_KEY)
    .then(Notifications.cancelAllScheduledNotificationsAsync)
}

export async function setLocalNotification ({ tomorrow = false } = {}) {
  supportsNotifications &&
  AsyncStorage.getItem(NOTIFICATION_KEY)
    .then(JSON.parse)
    .then((data) => {
      data === null &&
      Permissions.getAsync(Permissions.NOTIFICATIONS)
        .then(({ status }) => {
          return status === 'granted'
            ? { status }
            : Permissions.askAsync(Permissions.NOTIFICATIONS)
        })
        .then(({ status }) => {
          if (status === 'granted') {
            Notifications.cancelAllScheduledNotificationsAsync()

            const trigger = new Date()
            const today = trigger.getDate()

            const notificationTime = new Date(
              trigger.getFullYear(), trigger.getMonth(), today,
              20, 0, 0
            )

            trigger.setDate(trigger >= notificationTime || tomorrow ? today + 1 : today)
            trigger.setHours(notificationTime.getHours())
            trigger.setMinutes(notificationTime.getMinutes())
            trigger.setSeconds(notificationTime.getSeconds())

            Notifications.scheduleNotificationAsync({
              content: {
                title: 'Take your quiz!',
                body: "⏰ don't forget to take your daily quiz!"
              },
              trigger
            })

            AsyncStorage.setItem(NOTIFICATION_KEY, JSON.stringify(trigger))
          }
        })
    })
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    priority: 'max'
  }),
  handleSuccess: async () => {
    clearLocalNotification()
      .then(() => setLocalNotification({ tomorrow: true }))
  }
})
