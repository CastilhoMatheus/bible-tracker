import React from 'react';
import { View, Text, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export function LoadingScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaProvider>
      <View
        className={`flex-1 items-center justify-center ${
          isDark ? 'bg-slate-900' : 'bg-slate-100'
        }`}
      >
        <Text className={isDark ? 'text-white' : 'text-slate-900'}>
          Carregando...
        </Text>
      </View>
    </SafeAreaProvider>
  );
}
