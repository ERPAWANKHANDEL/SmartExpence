/**
 * Expense Store - Zustand State Management
 * Manages app state including transactions, balances, and categories
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import {
  AppState,
  Transaction,
  BankBalance,
  ExpenseCategory,
  OnboardingState,
} from '../types';

interface ExpenseStoreActions {
  // Onboarding
  completeOnboarding: () => void;
  setHasSeenSplash: (seen: boolean) => void;
  setSMSPermissionGranted: (granted: boolean) => void;

  // Transactions
  addTransaction: (transaction: Transaction) => void;
  addMultipleTransactions: (transactions: Transaction[]) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getTransactionById: (id: string) => Transaction | undefined;
  getTransactionsByMonth: (month: number, year: number) => Transaction[];
  getTransactionsByCategory: (category: string) => Transaction[];
  getTransactionsByBank: (bankName: string) => Transaction[];

  // Bank Balances
  addOrUpdateBalance: (balance: BankBalance) => void;
  getBalanceByBank: (bankName: string) => BankBalance | undefined;
  getTotalBalance: () => number;

  // Categories
  addCategory: (category: ExpenseCategory) => void;
  getCategories: () => ExpenseCategory[];
  getCategoryById: (id: string) => ExpenseCategory | undefined;

  // Stats
  getTotalExpenses: (month?: number, year?: number) => number;
  getTotalIncome: (month?: number, year?: number) => number;
  getCategorySpending: (month?: number, year?: number) => Record<string, number>;
  getLastTransactions: (count: number) => Transaction[];

  // Utility
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  loadState: (state: AppState) => void;
  getState: () => AppState;
  reset: () => void;
}

const initialState: AppState = {
  onboarding: {
    hasSeenSplash: false,
    hasCompletedOnboarding: false,
    smsPermissionGranted: false,
  },
  transactions: [],
  bankBalances: [],
  categories: [],
  isLoading: false,
  error: null,
};

export const useExpenseStore = create<AppState & ExpenseStoreActions>()(
  immer((set, get) => ({
    ...initialState,

    // Onboarding
    completeOnboarding: () =>
      set((state) => {
        state.onboarding.hasCompletedOnboarding = true;
      }),
    setHasSeenSplash: (seen: boolean) =>
      set((state) => {
        state.onboarding.hasSeenSplash = seen;
      }),
    setSMSPermissionGranted: (granted: boolean) =>
      set((state) => {
        state.onboarding.smsPermissionGranted = granted;
      }),

    // Transactions
    addTransaction: (transaction: Transaction) =>
      set((state) => {
        state.transactions.push(transaction);
      }),
    addMultipleTransactions: (transactions: Transaction[]) =>
      set((state) => {
        state.transactions.push(...transactions);
      }),
    updateTransaction: (id: string, updates: Partial<Transaction>) =>
      set((state) => {
        const index = state.transactions.findIndex((t) => t.id === id);
        if (index !== -1) {
          state.transactions[index] = { ...state.transactions[index], ...updates };
        }
      }),
    deleteTransaction: (id: string) =>
      set((state) => {
        state.transactions = state.transactions.filter((t) => t.id !== id);
      }),
    getTransactionById: (id: string) => {
      const state = get();
      return state.transactions.find((t) => t.id === id);
    },
    getTransactionsByMonth: (month: number, year: number) => {
      const state = get();
      return state.transactions.filter((t) => {
        const date = new Date(t.date);
        return date.getMonth() + 1 === month && date.getFullYear() === year;
      });
    },
    getTransactionsByCategory: (category: string) => {
      const state = get();
      return state.transactions.filter((t) => t.category === category);
    },
    getTransactionsByBank: (bankName: string) => {
      const state = get();
      return state.transactions.filter((t) => t.bankName === bankName);
    },

    // Bank Balances
    addOrUpdateBalance: (balance: BankBalance) =>
      set((state) => {
        const index = state.bankBalances.findIndex(
          (b) => b.bankName === balance.bankName,
        );
        if (index !== -1) {
          state.bankBalances[index] = balance;
        } else {
          state.bankBalances.push(balance);
        }
      }),
    getBalanceByBank: (bankName: string) => {
      const state = get();
      return state.bankBalances.find((b) => b.bankName === bankName);
    },
    getTotalBalance: () => {
      const state = get();
      return state.bankBalances.reduce((sum, balance) => sum + balance.balance, 0);
    },

    // Categories
    addCategory: (category: ExpenseCategory) =>
      set((state) => {
        if (!state.categories.find((c) => c.id === category.id)) {
          state.categories.push(category);
        }
      }),
    getCategories: () => {
      const state = get();
      return state.categories;
    },
    getCategoryById: (id: string) => {
      const state = get();
      return state.categories.find((c) => c.id === id);
    },

    // Stats
    getTotalExpenses: (month?: number, year?: number) => {
      const state = get();
      let transactions = state.transactions.filter((t) => t.type === 'debit');

      if (month !== undefined && year !== undefined) {
        transactions = transactions.filter((t) => {
          const date = new Date(t.date);
          return date.getMonth() + 1 === month && date.getFullYear() === year;
        });
      }

      return transactions.reduce((sum, t) => sum + t.amount, 0);
    },
    getTotalIncome: (month?: number, year?: number) => {
      const state = get();
      let transactions = state.transactions.filter((t) => t.type === 'credit');

      if (month !== undefined && year !== undefined) {
        transactions = transactions.filter((t) => {
          const date = new Date(t.date);
          return date.getMonth() + 1 === month && date.getFullYear() === year;
        });
      }

      return transactions.reduce((sum, t) => sum + t.amount, 0);
    },
    getCategorySpending: (month?: number, year?: number) => {
      const state = get();
      let transactions = state.transactions.filter((t) => t.type === 'debit');

      if (month !== undefined && year !== undefined) {
        transactions = transactions.filter((t) => {
          const date = new Date(t.date);
          return date.getMonth() + 1 === month && date.getFullYear() === year;
        });
      }

      const spending: Record<string, number> = {};
      transactions.forEach((t) => {
        const category = t.category || 'other';
        spending[category] = (spending[category] || 0) + t.amount;
      });

      return spending;
    },
    getLastTransactions: (count: number) => {
      const state = get();
      return state.transactions.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ).slice(0, count);
    },

    // Utility
    setLoading: (loading: boolean) =>
      set((state) => {
        state.isLoading = loading;
      }),
    setError: (error: string | null) =>
      set((state) => {
        state.error = error;
      }),
    loadState: (newState: AppState) =>
      set(() => newState),
    getState: () => get(),
    reset: () =>
      set(() => initialState),
  })),
);
