import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';
import { Platform } from 'react-native';
import { navigate } from '../navigation/NavigationService';

export const initPushNotify = () => {
  console.log('initPushNotify');

  PushNotification.configure({
    onRegister: async function (token: any) {
      const _token = await messaging().getToken();
      console.log(token);
      console.log(_token);
    },

    onNotification: function (notification: any) {
      console.log('NOTIFICATION:', notification);
      
      // Handle notification click to refresh Cars screen
      if (notification.userInteraction) {
        // Navigate to Cars screen with refresh param
        navigate('Cars', { refresh: Date.now() });
      }
    },

    onAction: function (notification: any) {
      console.log('ACTION:', notification.action);
      console.log('NOTIFICATION:', notification);

      if (notification.data) {
        fireNotification(
          'CAU Notification',
          notification?.data?.message,
          notification?.data
        );
      }
    },

    onRegistrationError: function (err: any) {
      console.error(err.message, err);
    },

    permissions: {
      alert: true,
      badge: true,
      sound: true
    },
    channelId: '1',
    popInitialNotification: true,
    requestPermissions: true
  });

  PushNotification.createChannel(
    {
      channelId: '1',
      channelName: 'My channel',
      channelDescription: 'A channel to categorise your notifications',
      playSound: true,
      soundName: 'default',
      importance: 4,
      vibrate: true
    },
    created => console.log(`createChannel returned '${created}'`)
  );

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });

 
};

export const fireNotification = (title: string, message: string, data: any) => {
  PushNotification.localNotification({
    channelId: '1',
    autoCancel: true,
    vibrate: true,
    vibration: 300,
    group: 'group',
    priority: 'high',
    visibility: 'private',
    importance: 'high',
    allowWhileIdle: false,
    ignoreInForeground: false,
    title,
    message,
    playSound: true,
    smallIcon: 'ic_notification',
    largeIcon: 'ic_launcher_round',
    userInfo: Platform.select({ ios: { data }, android: data })
  });
};
