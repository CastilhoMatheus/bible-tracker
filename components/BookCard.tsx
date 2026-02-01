import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react-native';
import { ChapterGrid } from './ChapterGrid';
import { BibleBook, getCategoryColor } from '../data/bibleData';
import { Progress } from '../types';

interface BookCardProps {
  book: BibleBook;
  readProgress: Progress;
  isExpanded: boolean;
  isLastActive: boolean;
  onToggleExpand: () => void;
  onToggleChapter: (bookId: string, chapter: number) => void;
  onCheckAll: () => void;
}

export function BookCard({
  book,
  readProgress,
  isExpanded,
  isLastActive,
  onToggleExpand,
  onToggleChapter,
  onCheckAll,
}: BookCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const categoryColor = getCategoryColor(book.category);

  // Calculate book progress
  const bookProgress = useMemo(() => {
    let read = 0;
    for (let i = 1; i <= book.chapters; i++) {
      if (readProgress[`${book.id}-${i}`]) {
        read++;
      }
    }
    return {
      read,
      total: book.chapters,
      percentage: book.chapters > 0 ? (read / book.chapters) * 100 : 0,
    };
  }, [book, readProgress]);

  const isComplete = bookProgress.percentage === 100;

  return (
    <View
      className={`mx-4 mb-3 rounded-2xl overflow-hidden ${
        isDark ? 'bg-slate-800' : 'bg-white'
      }`}
      style={{
        borderWidth: isLastActive ? 2 : 0,
        borderColor: isLastActive ? '#d97706' : 'transparent',
      }}
    >
      <TouchableOpacity
        onPress={onToggleExpand}
        className="p-4"
        activeOpacity={0.7}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center">
              {isLastActive && (
                <View className="bg-amber-600 px-2 py-0.5 rounded-full mr-2">
                  <Text className="text-xs text-white font-medium">
                    Continuar
                  </Text>
                </View>
              )}
              <Text
                className={`text-lg font-bold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {book.name}
              </Text>
              {isComplete && (
                <CheckCircle2
                  size={18}
                  color="#10b981"
                  strokeWidth={2}
                  style={{ marginLeft: 8 }}
                />
              )}
            </View>
            <View className="flex-row items-center mt-1">
              <View
                className="px-2 py-0.5 rounded-full"
                style={{ backgroundColor: categoryColor + '20' }}
              >
                <Text style={{ color: categoryColor, fontSize: 12, fontWeight: '500' }}>
                  {book.category}
                </Text>
              </View>
              <Text
                className={`ml-2 text-sm ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {bookProgress.read}/{bookProgress.total} capítulos
              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            {!isComplete && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  onCheckAll();
                }}
                className={`mr-3 px-3 py-1.5 rounded-full ${
                  isDark ? 'bg-slate-700' : 'bg-slate-100'
                }`}
              >
                <Text
                  className={`text-xs font-medium ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  Marcar todos
                </Text>
              </TouchableOpacity>
            )}
            {isExpanded ? (
              <ChevronUp
                size={24}
                color={isDark ? '#94a3b8' : '#64748b'}
                strokeWidth={2}
              />
            ) : (
              <ChevronDown
                size={24}
                color={isDark ? '#94a3b8' : '#64748b'}
                strokeWidth={2}
              />
            )}
          </View>
        </View>

        {/* Progress Bar */}
        <View
          className={`h-2 mt-3 rounded-full overflow-hidden ${
            isDark ? 'bg-slate-700' : 'bg-slate-200'
          }`}
        >
          <View
            className="h-full rounded-full"
            style={{
              width: `${bookProgress.percentage}%`,
              backgroundColor: isComplete ? '#10b981' : categoryColor,
            }}
          />
        </View>
      </TouchableOpacity>

      {/* Chapter Grid - only rendered when expanded */}
      {isExpanded && (
        <ChapterGrid
          book={book}
          readProgress={readProgress}
          onToggleChapter={onToggleChapter}
        />
      )}
    </View>
  );
}
