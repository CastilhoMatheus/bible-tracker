import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationPreferences } from '../types';
import {
  NOTIFICATION_PREFS_KEY,
  DEFAULT_NOTIFICATION_HOUR,
  DEFAULT_NOTIFICATION_MINUTE,
  NOTIFICATION_MESSAGE,
  NOTIFICATION_TITLE,
  NOTIFICATION_IDENTIFIER,
} from '../constants/notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const defaultPrefs: NotificationPreferences = {
  enabled: false,
  hour: DEFAULT_NOTIFICATION_HOUR,
  minute: DEFAULT_NOTIFICATION_MINUTE,
};

export function useNotifications() {
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPrefs);
  const [isLoading, setIsLoading] = useState(true);
  const [permissionStatus, setPermissionStatus] = useState<string | null>(null);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATION_PREFS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as NotificationPreferences;
        setPreferences(parsed);
        if (parsed.enabled) {
          await scheduleNotification(parsed.hour, parsed.minute);
        }
      }
    } catch (error) {
      console.error('Error loading notification preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePreferences = async (newPrefs: NotificationPreferences) => {
    try {
      await AsyncStorage.setItem(NOTIFICATION_PREFS_KEY, JSON.stringify(newPrefs));
      setPreferences(newPrefs);
    } catch (error) {
      console.error('Error saving notification preferences:', error);
    }
  };

  const requestPermissions = async (): Promise<boolean> => {
    if (!Device.isDevice) {
      console.log('Notifications require a physical device');
      return false;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('daily-reminder', {
        name: 'Lembrete Diário',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    setPermissionStatus(finalStatus);
    return finalStatus === 'granted';
  };

  const scheduleNotification = async (hour: number, minute: number) => {
    await Notifications.cancelScheduledNotificationAsync(NOTIFICATION_IDENTIFIER);

    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_IDENTIFIER,
      content: {
        title: NOTIFICATION_TITLE,
        body: NOTIFICATION_MESSAGE,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
  };

  const cancelNotification = async () => {
    await Notifications.cancelScheduledNotificationAsync(NOTIFICATION_IDENTIFIER);
  };

  const toggleEnabled = useCallback(async (enabled: boolean) => {
    if (enabled) {
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        return false;
      }
      await scheduleNotification(preferences.hour, preferences.minute);
    } else {
      await cancelNotification();
    }

    const newPrefs = { ...preferences, enabled };
    await savePreferences(newPrefs);
    return true;
  }, [preferences]);

  const updateTime = useCallback(async (hour: number, minute: number) => {
    const newPrefs = { ...preferences, hour, minute };
    await savePreferences(newPrefs);

    if (preferences.enabled) {
      await scheduleNotification(hour, minute);
    }
  }, [preferences]);

  return {
    preferences,
    isLoading,
    permissionStatus,
    toggleEnabled,
    updateTime,
  };
}
