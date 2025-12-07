/**
 * Type Definitions for Smart Expense Tracker
 */

export interface Transaction {
  id: string;
  amount: number;
  type: 'debit' | 'credit';
  date: Date;
  bankName: string;
  description: string;
  category?: string;
  smsId?: string;
  notes?: string;
  isManual: boolean;
}

export interface BankBalance {
  id: string;
  bankName: string;
  balance: number;
  lastUpdated: Date;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface MonthlyExpense {
  month: string;
  year: number;
  totalExpense: number;
  transactions: Transaction[];
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface SMSMessage {
  id: string;
  sender: string;
  body: string;
  timestamp: number;
  read: boolean;
}

export interface OnboardingState {
  hasSeenSplash: boolean;
  hasCompletedOnboarding: boolean;
  smsPermissionGranted: boolean;
}

export interface AppState {
  onboarding: OnboardingState;
  transactions: Transaction[];
  bankBalances: BankBalance[];
  categories: ExpenseCategory[];
  isLoading: boolean;
  error: string | null;
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  MainApp: undefined;
  Dashboard: undefined;
  AddExpense: { transactionId?: string } | undefined;
  TransactionHistory: undefined;
};
