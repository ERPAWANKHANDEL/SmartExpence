/**
 * Navigation Types
 */

import { NavigationProp, RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  MainApp: undefined;
  Dashboard: undefined;
  AddExpense: { transactionId?: string } | undefined;
  TransactionHistory: undefined;
};

export type SplashScreenNavigationProp = NavigationProp<
  RootStackParamList,
  'Splash'
>;
export type OnboardingScreenNavigationProp = NavigationProp<
  RootStackParamList,
  'Onboarding'
>;
export type DashboardScreenNavigationProp = NavigationProp<
  RootStackParamList,
  'Dashboard'
>;
export type AddExpenseScreenNavigationProp = NavigationProp<
  RootStackParamList,
  'AddExpense'
>;
export type TransactionHistoryScreenNavigationProp = NavigationProp<
  RootStackParamList,
  'TransactionHistory'
>;

export type SplashScreenRouteProp = RouteProp<RootStackParamList, 'Splash'>;
export type OnboardingScreenRouteProp = RouteProp<
  RootStackParamList,
  'Onboarding'
>;
export type DashboardScreenRouteProp = RouteProp<RootStackParamList, 'Dashboard'>;
export type AddExpenseScreenRouteProp = RouteProp<
  RootStackParamList,
  'AddExpense'
>;
export type TransactionHistoryScreenRouteProp = RouteProp<
  RootStackParamList,
  'TransactionHistory'
>;
