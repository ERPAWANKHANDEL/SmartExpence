/**
 * Root Navigator Setup
 * Simple approach - conditional rendering without NativeStackNavigator
 */

import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { SplashScreen } from '../screens/SplashScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { AddExpenseScreen } from '../screens/AddExpenseScreen';
import { TransactionHistoryScreen } from '../screens/TransactionHistoryScreen';
import { useExpenseStore } from '../store/expenseStore';

export type NavigationState = 'Splash' | 'Onboarding' | 'Dashboard' | 'AddExpense' | 'TransactionHistory';

export const RootNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<NavigationState>('Splash');
  const [editingTransactionId, setEditingTransactionId] = useState<string | undefined>();
  const store = useExpenseStore();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const hasCompletedOnboarding = await AsyncStorage.getItem(
          'hasCompletedOnboarding',
        );

        if (hasCompletedOnboarding === 'true') {
          store.completeOnboarding();
          setCurrentScreen('Dashboard');
        } else {
          setCurrentScreen('Onboarding');
        }
      } catch (error) {
        console.error('Error initializing app:', error);
        setCurrentScreen('Onboarding');
      }
    };

    // Show splash for 2 seconds
    const timer = setTimeout(() => {
      initializeApp();
    }, 2000);

    return () => clearTimeout(timer);
  }, [store]);

  const handleOnboardingComplete = async () => {
    await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
    store.completeOnboarding();
    setCurrentScreen('Dashboard');
  };

  const handleNavigateToDashboard = () => {
    setCurrentScreen('Dashboard');
  };

  const handleNavigateToAddExpense = (transactionId?: string) => {
    setEditingTransactionId(transactionId);
    setCurrentScreen('AddExpense');
  };

  const handleNavigateToTransactionHistory = () => {
    setCurrentScreen('TransactionHistory');
  };

  const handleAddExpenseComplete = () => {
    setEditingTransactionId(undefined);
    setCurrentScreen('Dashboard');
  };

  // Render based on current screen
  switch (currentScreen) {
    case 'Splash':
      return <SplashScreen />;

    case 'Onboarding':
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;

    case 'Dashboard':
      return (
        <DashboardScreen
          onNavigateToAddExpense={() => handleNavigateToAddExpense()}
          onNavigateToTransactionHistory={handleNavigateToTransactionHistory}
        />
      );

    case 'AddExpense':
      return (
        <AddExpenseScreen
          transactionId={editingTransactionId}
          onComplete={handleAddExpenseComplete}
        />
      );

    case 'TransactionHistory':
      return (
        <TransactionHistoryScreen
          onEditTransaction={(transactionId: string) => {
            handleNavigateToAddExpense(transactionId);
          }}
        />
      );

    default:
      return <SplashScreen />;
  }
};
