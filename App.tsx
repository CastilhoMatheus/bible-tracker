import './global.css';
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  useColorScheme,
  StatusBar,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { bibleData } from './data/bibleData';
import { useProgress } from './hooks/useProgress';
import { LoadingScreen } from './components/LoadingScreen';
import { DashboardHeader } from './components/DashboardHeader';
import { AchievementsSection } from './components/AchievementsSection';
import { BookCard } from './components/BookCard';
import { NotificationSettings } from './components/NotificationSettings';
import { useNotifications } from './hooks/useNotifications';

export default function App() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const {
    readProgress,
    lastActiveBook,
    expandedBook,
    isLoading,
    totalProgress,
    handleToggleChapter,
    handleCheckAll,
    toggleExpandedBook,
  } = useProgress();

  const {
    preferences: notificationPrefs,
    isLoading: notificationLoading,
    toggleEnabled: toggleNotifications,
    updateTime: updateNotificationTime,
  } = useNotifications();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#0f172a' : '#f1f5f9'}
      />
      <SafeAreaView
        className={`flex-1 ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}
        edges={['top']}
      >
        {/* Sticky Header */}
        <DashboardHeader
          progress={totalProgress.percentage}
          totalRead={totalProgress.totalRead}
        />

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
        >
          {/* Notification Settings */}
          <View className="mt-4">
            <NotificationSettings
              preferences={notificationPrefs}
              isLoading={notificationLoading}
              onToggleEnabled={toggleNotifications}
              onUpdateTime={updateNotificationTime}
            />
          </View>

          {/* Achievements Section */}
          <AchievementsSection readProgress={readProgress} />

          {/* Books Section */}
          <View className="pb-8">
            <Text
              className={`text-lg font-bold px-5 mb-3 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Livros
            </Text>

            {bibleData.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                readProgress={readProgress}
                isExpanded={expandedBook === book.id}
                isLastActive={lastActiveBook === book.id}
                onToggleExpand={() => toggleExpandedBook(book.id)}
                onToggleChapter={handleToggleChapter}
                onCheckAll={() => handleCheckAll(book)}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
