import React, { useMemo } from 'react';
import { View, Text, ScrollView, useColorScheme } from 'react-native';
import { AchievementBadge } from './AchievementBadge';
import { Progress } from '../types';
import {
  categories,
  getBooksByCategory,
  getCategoryTotalChapters,
} from '../data/bibleData';

interface AchievementsSectionProps {
  readProgress: Progress;
}

export function AchievementsSection({ readProgress }: AchievementsSectionProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const categoryProgress = useMemo(() => {
    return categories.map((cat) => {
      const books = getBooksByCategory(cat.name);
      const totalChapters = getCategoryTotalChapters(cat.name);
      let readChapters = 0;

      books.forEach((book) => {
        for (let i = 1; i <= book.chapters; i++) {
          if (readProgress[`${book.id}-${i}`]) {
            readChapters++;
          }
        }
      });

      const progress = totalChapters > 0 ? (readChapters / totalChapters) * 100 : 0;
      return {
        category: cat.name,
        progress,
        isComplete: progress === 100,
      };
    });
  }, [readProgress]);

  return (
    <View className="py-4">
      <Text
        className={`text-lg font-bold px-5 mb-3 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        Conquistas
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {categoryProgress.map((item) => (
          <AchievementBadge
            key={item.category}
            category={item.category}
            isComplete={item.isComplete}
            progress={item.progress}
          />
        ))}
      </ScrollView>
    </View>
  );
}
