/**
 * Dashboard Screen Component
 * Shows total balance, monthly expenses, and recent transactions
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors, Spacing, FontSize, Shadows } from '../theme/theme';
import { useExpenseStore } from '../store/expenseStore';
import { Transaction } from '../types';

interface DashboardScreenProps {
  onNavigateToAddExpense?: () => void;
  onNavigateToTransactionHistory?: () => void;
  navigation?: any;
}

const DashboardCard: React.FC<{
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  color: string;
}> = ({ title, value, subtitle, icon, color }) => (
  <View style={[styles.card, { borderLeftColor: color, borderLeftWidth: 4 }]}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
    <Text style={styles.cardValue}>{value}</Text>
    {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
  </View>
);

const TransactionItem: React.FC<{ transaction: Transaction }> = ({
  transaction,
}) => (
  <View style={styles.transactionItem}>
    <View style={styles.transactionLeft}>
      <View
        style={[
          styles.transactionIcon,
          {
            backgroundColor:
              transaction.type === 'debit'
                ? 'rgba(239, 68, 68, 0.1)'
                : 'rgba(16, 185, 129, 0.1)',
          },
        ]}>
        <Text style={styles.transactionIconText}>
          {transaction.type === 'debit' ? '↓' : '↑'}
        </Text>
      </View>
      <View>
        <Text style={styles.transactionTitle}>{transaction.description}</Text>
        <Text style={styles.transactionDate}>
          {new Date(transaction.date).toLocaleDateString()}
        </Text>
      </View>
    </View>
    <Text
      style={[
        styles.transactionAmount,
        {
          color:
            transaction.type === 'debit'
              ? Colors.danger
              : Colors.success,
        },
      ]}>
      {transaction.type === 'debit' ? '-' : '+'}₹{transaction.amount.toFixed(2)}
    </Text>
  </View>
);

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigateToAddExpense,
  onNavigateToTransactionHistory,
  navigation,
}) => {
  const store = useExpenseStore();

  const totalBalance = store.getTotalBalance();
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const monthlyExpenses = store.getTotalExpenses(currentMonth, currentYear);
  const monthlyIncome = store.getTotalIncome(currentMonth, currentYear);
  const lastTransactions = store.getLastTransactions(5);

  const currentDate = new Date();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.subGreeting}>Your Financial Overview</Text>
        </View>

        {/* Balance Card */}
        <View style={[styles.balanceCard, Shadows.lg]}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>₹{totalBalance.toFixed(2)}</Text>
          <View style={styles.balanceFooter}>
            <View>
              <Text style={styles.balanceSmall}>+₹{monthlyIncome.toFixed(2)}</Text>
              <Text style={styles.balanceSmallLabel}>Income</Text>
            </View>
            <View style={styles.balanceDivider} />
            <View>
              <Text style={[styles.balanceSmall, { color: Colors.danger }]}>
                -₹{monthlyExpenses.toFixed(2)}
              </Text>
              <Text style={styles.balanceSmallLabel}>Expenses</Text>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <DashboardCard
            title="Monthly Expenses"
            value={`₹${monthlyExpenses.toFixed(2)}`}
            subtitle={monthName}
            icon="📊"
            color={Colors.danger}
          />
          <DashboardCard
            title="Total Transactions"
            value={store.transactions.length.toString()}
            icon="📝"
            color={Colors.info}
          />
        </View>

        {/* Recent Transactions */}
        <View style={styles.recentContainer}>
          <View style={styles.recentHeader}>
            <Text style={styles.recentTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={onNavigateToTransactionHistory}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {lastTransactions.length > 0 ? (
            <View style={styles.transactionsList}>
              {lastTransactions.map((transaction) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📭</Text>
              <Text style={styles.emptyStateText}>No transactions yet</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={onNavigateToAddExpense}
        activeOpacity={0.7}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray50,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.gray900,
  },
  subGreeting: {
    fontSize: FontSize.md,
    color: Colors.gray600,
    marginTop: Spacing.xs,
  },
  balanceCard: {
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: 16,
  },
  balanceLabel: {
    fontSize: FontSize.sm,
    color: Colors.gray100,
    fontWeight: '600',
  },
  balanceAmount: {
    fontSize: FontSize.xxxl,
    fontWeight: '700',
    color: Colors.white,
    marginVertical: Spacing.md,
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  balanceSmall: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.success,
  },
  balanceSmallLabel: {
    fontSize: FontSize.xs,
    color: Colors.gray100,
    marginTop: Spacing.xs,
  },
  balanceDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  statsContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  cardIcon: {
    fontSize: FontSize.xl,
    marginRight: Spacing.sm,
  },
  cardTitle: {
    fontSize: FontSize.sm,
    color: Colors.gray600,
    fontWeight: '600',
  },
  cardValue: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.gray900,
    marginBottom: Spacing.xs,
  },
  cardSubtitle: {
    fontSize: FontSize.xs,
    color: Colors.gray500,
  },
  recentContainer: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  recentTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.gray900,
  },
  seeAllText: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
  transactionsList: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  transactionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionIconText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  transactionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.gray900,
  },
  transactionDate: {
    fontSize: FontSize.xs,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  transactionAmount: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  emptyState: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  emptyStateText: {
    fontSize: FontSize.md,
    color: Colors.gray500,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.lg,
    right: Spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
  },
  fabIcon: {
    fontSize: 32,
    color: Colors.white,
    fontWeight: '700',
  },
});
