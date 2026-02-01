import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  useColorScheme,
  Platform,
  Alert,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Bell, Clock } from 'lucide-react-native';
import { NotificationPreferences } from '../types';

interface NotificationSettingsProps {
  preferences: NotificationPreferences;
  isLoading: boolean;
  onToggleEnabled: (enabled: boolean) => Promise<boolean>;
  onUpdateTime: (hour: number, minute: number) => Promise<void>;
}

export function NotificationSettings({
  preferences,
  isLoading,
  onToggleEnabled,
  onUpdateTime,
}: NotificationSettingsProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleToggle = async (value: boolean) => {
    const success = await onToggleEnabled(value);
    if (!success && value) {
      Alert.alert(
        'Permissão Necessária',
        'Por favor, permita notificações nas configurações do dispositivo para receber lembretes.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleTimeChange = async (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }

    if (event.type === 'set' && selectedDate) {
      await onUpdateTime(selectedDate.getHours(), selectedDate.getMinutes());
      if (Platform.OS === 'ios') {
        setShowTimePicker(false);
      }
    } else if (event.type === 'dismissed') {
      setShowTimePicker(false);
    }
  };

  const getTimeDate = () => {
    const date = new Date();
    date.setHours(preferences.hour);
    date.setMinutes(preferences.minute);
    date.setSeconds(0);
    return date;
  };

  const formatTime = (hour: number, minute: number) => {
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return null;
  }

  return (
    <View
      className={`mx-4 mb-4 rounded-2xl overflow-hidden ${
        isDark ? 'bg-slate-800' : 'bg-white'
      }`}
    >
      <View className="p-4">
        <View className="flex-row items-center mb-3">
          <Bell size={20} color={isDark ? '#f59e0b' : '#d97706'} strokeWidth={2} />
          <Text
            className={`text-base font-semibold ml-2 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Lembrete Diário
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className={isDark ? 'text-slate-300' : 'text-slate-600'}>
            Ativar lembrete
          </Text>
          <Switch
            value={preferences.enabled}
            onValueChange={handleToggle}
            trackColor={{ false: isDark ? '#475569' : '#cbd5e1', true: '#f59e0b' }}
            thumbColor={preferences.enabled ? '#fff' : '#f4f4f5'}
          />
        </View>

        {preferences.enabled && (
          <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <View className="flex-row items-center">
              <Clock size={18} color={isDark ? '#94a3b8' : '#64748b'} strokeWidth={2} />
              <Text className={`ml-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Horário
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowTimePicker(true)}
              className={`px-4 py-2 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}
            >
              <Text
                className={`text-base font-medium ${
                  isDark ? 'text-amber-400' : 'text-amber-600'
                }`}
              >
                {formatTime(preferences.hour, preferences.minute)}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {showTimePicker && (
        <DateTimePicker
          value={getTimeDate()}
          mode="time"
          is24Hour={true}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
        />
      )}
    </View>
  );
}
