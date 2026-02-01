import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Progress } from '../types';
import { STORAGE_KEY, LAST_BOOK_KEY } from '../constants/storage';
import { BibleBook, TOTAL_CHAPTERS } from '../data/bibleData';

export function useProgress() {
  const [readProgress, setReadProgress] = useState<Progress>({});
  const [lastActiveBook, setLastActiveBook] = useState<string | null>(null);
  const [expandedBook, setExpandedBook] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from AsyncStorage
  useEffect(() => {
    const loadData = async () => {
      try {
        const [progressData, lastBook] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(LAST_BOOK_KEY),
        ]);

        if (progressData) {
          setReadProgress(JSON.parse(progressData));
        }
        if (lastBook) {
          setLastActiveBook(lastBook);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save progress to AsyncStorage
  const saveProgress = useCallback(async (newProgress: Progress) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }, []);

  // Save last active book
  const saveLastActiveBook = useCallback(async (bookId: string) => {
    try {
      await AsyncStorage.setItem(LAST_BOOK_KEY, bookId);
      setLastActiveBook(bookId);
    } catch (error) {
      console.error('Error saving last active book:', error);
    }
  }, []);

  // Toggle chapter completion
  const handleToggleChapter = useCallback(
    async (bookId: string, chapter: number) => {
      const key = `${bookId}-${chapter}`;
      const newProgress = { ...readProgress };

      if (newProgress[key]) {
        delete newProgress[key];
      } else {
        newProgress[key] = true;
      }

      // Haptic feedback
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      setReadProgress(newProgress);
      saveProgress(newProgress);
      saveLastActiveBook(bookId);
    },
    [readProgress, saveProgress, saveLastActiveBook]
  );

  // Check all chapters for a book
  const handleCheckAll = useCallback(
    async (book: BibleBook) => {
      const newProgress = { ...readProgress };

      for (let i = 1; i <= book.chapters; i++) {
        newProgress[`${book.id}-${i}`] = true;
      }

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      setReadProgress(newProgress);
      saveProgress(newProgress);
      saveLastActiveBook(book.id);
    },
    [readProgress, saveProgress, saveLastActiveBook]
  );

  // Toggle expanded book
  const toggleExpandedBook = useCallback((bookId: string) => {
    setExpandedBook((prev) => (prev === bookId ? null : bookId));
  }, []);

  // Calculate total progress
  const totalProgress = useMemo(() => {
    const totalRead = Object.keys(readProgress).length;
    const percentage = (totalRead / TOTAL_CHAPTERS) * 100;
    return { totalRead, percentage };
  }, [readProgress]);

  return {
    readProgress,
    lastActiveBook,
    expandedBook,
    isLoading,
    totalProgress,
    handleToggleChapter,
    handleCheckAll,
    toggleExpandedBook,
  };
}
