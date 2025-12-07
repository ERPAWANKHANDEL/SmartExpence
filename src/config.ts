/**
 * App Configuration
 * Environment and feature flags
 */

export const CONFIG = {
  // App Info
  APP_NAME: 'Smart Expense Tracker',
  APP_VERSION: '1.0.0',
  APP_BUILD: 1,

  // API Configuration
  API_TIMEOUT: 10000,
  ENABLE_LOGGING: process.env.NODE_ENV === 'development',

  // Feature Flags
  FEATURES: {
    SMS_PARSING: true,
    MANUAL_EXPENSES: true,
    TRANSACTION_HISTORY: true,
    ANALYTICS: true,
    BIOMETRIC_AUTH: false, // Bonus feature
    CLOUD_BACKUP: false, // Bonus feature
    PUSH_NOTIFICATIONS: false, // Bonus feature
  },

  // SMS Configuration
  SMS: {
    BATCH_SIZE: 100,
    MAX_RETRIES: 3,
    SYNC_INTERVAL: 5 * 60 * 1000, // 5 minutes
    ENABLE_AUTO_SYNC: true,
  },

  // Database Configuration
  DATABASE: {
    NAME: 'smartExpenseTracker.db',
    VERSION: 1,
    RESET_ON_START: false, // Dangerous - only for development
  },

  // UI Configuration
  UI: {
    ANIMATION_DURATION: 300,
    TOAST_DURATION: 3000,
    DEBOUNCE_DELAY: 300,
  },

  // Storage Keys
  STORAGE_KEYS: {
    ONBOARDING_COMPLETE: 'hasCompletedOnboarding',
    THEME: 'appTheme',
    LANGUAGE: 'appLanguage',
    LAST_SYNC: 'lastSmsSync',
    USER_PREFERENCES: 'userPreferences',
  },

  // Bank SMS Keywords
  SUPPORTED_BANKS: [
    'AXISBANK',
    'HDFCBANK',
    'ICICIBANK',
    'KOTAKBANK',
    'YESBANK',
    'SBIBANK',
  ],

  // Transaction Categories
  CATEGORIES: [
    { id: 'food', name: 'Food', icon: '🍔', color: '#F97316' },
    { id: 'transport', name: 'Transport', icon: '🚗', color: '#06B6D4' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#EC4899' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#8B5CF6' },
    { id: 'bills', name: 'Bills', icon: '📄', color: '#6366F1' },
    { id: 'healthcare', name: 'Healthcare', icon: '⚕️', color: '#EF4444' },
    { id: 'education', name: 'Education', icon: '📚', color: '#3B82F6' },
    { id: 'savings', name: 'Savings', icon: '💰', color: '#10B981' },
    { id: 'other', name: 'Other', icon: '📌', color: '#6B7280' },
  ],

  // Error Messages
  ERRORS: {
    SMS_PERMISSION_DENIED: 'SMS permission denied. Unable to read messages.',
    DATABASE_ERROR: 'Database error occurred. Please try again.',
    INVALID_INPUT: 'Invalid input. Please check and try again.',
    UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
  },

  // Success Messages
  SUCCESS: {
    EXPENSE_ADDED: 'Expense added successfully',
    EXPENSE_UPDATED: 'Expense updated successfully',
    EXPENSE_DELETED: 'Expense deleted successfully',
    SMS_SYNCED: 'SMS synced successfully',
  },
};

export type Config = typeof CONFIG;
