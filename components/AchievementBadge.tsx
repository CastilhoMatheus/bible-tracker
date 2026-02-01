import React from 'react';
import { View, Text, useColorScheme } from 'react-native';
import { Book, Trophy } from 'lucide-react-native';
import { BibleCategory, getCategoryColor } from '../data/bibleData';

interface AchievementBadgeProps {
  category: BibleCategory;
  isComplete: boolean;
  progress: number;
}

export function AchievementBadge({
  category,
  isComplete,
  progress,
}: AchievementBadgeProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const categoryColor = getCategoryColor(category);

  return (
    <View
      className={`mr-3 p-4 rounded-2xl min-w-[120px] items-center ${
        isComplete
          ? 'bg-emerald-500'
          : isDark
            ? 'bg-slate-800'
            : 'bg-white'
      }`}
      style={{
        borderWidth: isComplete ? 0 : 2,
        borderColor: isComplete ? 'transparent' : categoryColor,
      }}
    >
      {isComplete ? (
        <Trophy size={24} color="#fff" strokeWidth={2} />
      ) : (
        <Book size={24} color={categoryColor} strokeWidth={2} />
      )}
      <Text
        className={`text-sm font-semibold mt-2 text-center ${
          isComplete ? 'text-white' : isDark ? 'text-white' : 'text-slate-800'
        }`}
        numberOfLines={2}
      >
        {category}
      </Text>
      <Text
        className={`text-xs mt-1 ${
          isComplete
            ? 'text-emerald-100'
            : isDark
              ? 'text-slate-400'
              : 'text-slate-500'
        }`}
      >
        {progress.toFixed(0)}%
      </Text>
    </View>
  );
}
