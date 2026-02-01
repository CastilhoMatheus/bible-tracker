import React from 'react';
import { View, Text, useColorScheme } from 'react-native';
import { BookOpen } from 'lucide-react-native';
import { TOTAL_CHAPTERS } from '../data/bibleData';

interface DashboardHeaderProps {
  progress: number;
  totalRead: number;
}

export function DashboardHeader({ progress, totalRead }: DashboardHeaderProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      className={`px-5 py-6 ${
        isDark ? 'bg-slate-800/80' : 'bg-white/80'
      } border-b ${isDark ? 'border-slate-700' : 'border-slate-200'}`}
    >
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <BookOpen
            size={28}
            color={isDark ? '#10b981' : '#059669'}
            strokeWidth={2}
          />
          <Text
            className={`text-2xl font-bold ml-3 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Leitura Bíblica
          </Text>
        </View>
        <View className="items-end">
          <Text
            className={`text-3xl font-bold ${
              isDark ? 'text-emerald-400' : 'text-emerald-600'
            }`}
          >
            {progress.toFixed(1)}%
          </Text>
          <Text
            className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
          >
            {totalRead}/{TOTAL_CHAPTERS} capítulos
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View
        className={`h-3 rounded-full overflow-hidden ${
          isDark ? 'bg-slate-700' : 'bg-slate-200'
        }`}
      >
        <View
          className="h-full bg-emerald-500 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </View>
    </View>
  );
}
