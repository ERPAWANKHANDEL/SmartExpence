/**
 * Smart Expense Tracker App
 * Main app component with navigation setup
 */

import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar, Text } from 'react-native';
import { RootNavigator } from './src/navigation/RootNavigator';
import { Colors } from './src/theme/theme';
import { useExpenseStore } from './src/store/expenseStore';

const App = () => {
  const store = useExpenseStore();

  useEffect(() => {
    // Initialize app on startup
    const initializeApp = async () => {
      // Load any persisted state here
      // Example: Load transactions from database
      try {
        // TODO: Load from database
        store.setLoading(false);
      } catch (error) {
        console.error('Error initializing app:', error);
        store.setError('Failed to initialize app');
        store.setLoading(false);
      }
    };

    initializeApp();
  }, [store]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.white}
          translucent={false}
        />
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;

