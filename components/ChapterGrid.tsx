import React, { useMemo } from 'react';
import { View, Text, Pressable, useColorScheme } from 'react-native';
import { BibleBook } from '../data/bibleData';
import { Progress } from '../types';

interface ChapterGridProps {
  book: BibleBook;
  readProgress: Progress;
  onToggleChapter: (bookId: string, chapter: number) => void;
}

export function ChapterGrid({
  book,
  readProgress,
  onToggleChapter,
}: ChapterGridProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const chapters = useMemo(() => {
    return Array.from({ length: book.chapters }, (_, i) => i + 1);
  }, [book.chapters]);

  return (
    <View className="flex-row flex-wrap p-3 pt-0">
      {chapters.map((chapter) => {
        const isRead = readProgress[`${book.id}-${chapter}`];
        return (
          <Pressable
            key={chapter}
            onPress={() => onToggleChapter(book.id, chapter)}
            className={`w-10 h-10 m-1 rounded-lg items-center justify-center ${
              isRead
                ? 'bg-emerald-500'
                : isDark
                  ? 'bg-slate-700'
                  : 'bg-slate-200'
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                isRead ? 'text-white' : isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {chapter}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
