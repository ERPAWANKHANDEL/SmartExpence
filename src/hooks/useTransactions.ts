/**
 * Custom Hooks for Smart Expense Tracker
 */

import { useCallback, useEffect, useState } from 'react';
import { useExpenseStore } from '../store/expenseStore';

/**
 * Hook to fetch transactions for current month
 */
export function useCurrentMonthTransactions() {
  const store = useExpenseStore();
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  return store.getTransactionsByMonth(month, year);
}

/**
 * Hook to fetch total expenses for current month
 */
export function useCurrentMonthExpenses() {
  const store = useExpenseStore();
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  return store.getTotalExpenses(month, year);
}

/**
 * Hook to fetch total income for current month
 */
export function useCurrentMonthIncome() {
  const store = useExpenseStore();
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  return store.getTotalIncome(month, year);
}

/**
 * Hook to fetch category spending
 */
export function useCategorySpending(month?: number, year?: number) {
  const store = useExpenseStore();
  const now = new Date();

  return store.getCategorySpending(
    month || now.getMonth() + 1,
    year || now.getFullYear(),
  );
}

/**
 * Hook to fetch last N transactions
 */
export function useLastTransactions(count: number = 5) {
  const store = useExpenseStore();
  return store.getLastTransactions(count);
}

/**
 * Hook for transaction search and filtering
 */
export function useTransactionFilter(
  searchText: string,
  categoryFilter?: string,
  bankFilter?: string,
) {
  const store = useExpenseStore();
  const [filtered, setFiltered] = useState(store.transactions);

  useEffect(() => {
    let result = store.transactions;

    if (searchText) {
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(searchText.toLowerCase()) ||
          t.bankName.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    if (categoryFilter) {
      result = result.filter((t) => t.category === categoryFilter);
    }

    if (bankFilter) {
      result = result.filter((t) => t.bankName === bankFilter);
    }

    setFiltered(result);
  }, [searchText, categoryFilter, bankFilter, store.transactions]);

  return filtered;
}

/**
 * Hook for debounced search
 */
export function useDebouncedSearch(
  initialValue: string = '',
  delay: number = 300,
) {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return { value, setValue, debouncedValue };
}

/**
 * Hook to detect if user has scrolled
 */
export function useScrollDetection() {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback((scrollY: number) => {
    setIsScrolled(scrollY > 0);
  }, []);

  return { isScrolled, handleScroll };
}

/**
 * Hook for form handling
 */
export function useFormState<T extends Record<string, any>>(
  initialState: T,
) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState<Partial<T>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback((name: keyof T, value: any) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const handleBlur = useCallback((name: keyof T) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const setFieldError = useCallback((name: keyof T, error: string) => {
    setErrors((prev) => ({ ...prev, [name]: error }));
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialState);
    setErrors({});
    setTouched({});
  }, [initialState]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    setFieldError,
    resetForm,
    setValues,
  };
}

/**
 * Hook to handle async operations with loading state
 */
export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate: boolean = true,
) {
  const [state, setState] = useState<{
    status: 'idle' | 'pending' | 'success' | 'error';
    data: T | null;
    error: Error | null;
  }>({
    status: 'idle',
    data: null,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ status: 'pending', data: null, error: null });
    try {
      const response = await asyncFunction();
      setState({ status: 'success', data: response, error: null });
      return response;
    } catch (error) {
      setState({
        status: 'error',
        data: null,
        error: error instanceof Error ? error : new Error(String(error)),
      });
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { ...state, execute };
}
