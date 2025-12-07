/**
 * Transaction History Screen Component
 * Displays all transactions with filtering and search
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Text,
  TouchableOpacity,
  TextInput,
  SectionList,
} from 'react-native';
import { Colors, Spacing, FontSize, Shadows } from '../theme/theme';
import { useExpenseStore } from '../store/expenseStore';
import { Transaction } from '../types';

interface TransactionHistoryScreenProps {
  onEditTransaction?: (transactionId: string) => void;
  navigation?: any;
}

export const TransactionHistoryScreen: React.FC<
  TransactionHistoryScreenProps
> = ({ onEditTransaction, navigation }) => {
  const store = useExpenseStore();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  const allTransactions = store.transactions;
  const categories = store.getCategories();

  // Filter transactions
  const filteredTransactions = allTransactions.filter((t) => {
    const matchesSearch =
      t.description.toLowerCase().includes(searchText.toLowerCase()) ||
      t.bankName.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = !selectedCategory || t.category === selectedCategory;
    const matchesBank = !selectedBank || t.bankName === selectedBank;
    return matchesSearch && matchesCategory && matchesBank;
  });

  // Group by date
  const groupedTransactions = filteredTransactions.reduce(
    (acc, transaction) => {
      const dateKey = new Date(transaction.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      const existingGroup = acc.find((g) => g.title === dateKey);
      if (existingGroup) {
        existingGroup.data.push(transaction);
      } else {
        acc.push({
          title: dateKey,
          data: [transaction],
        });
      }

      return acc;
    },
    [] as Array<{ title: string; data: Transaction[] }>,
  );

  const handleDeleteTransaction = (transactionId: string) => {
    store.deleteTransaction(transactionId);
  };

  const uniqueBanks = Array.from(
    new Set(allTransactions.map((t) => t.bankName)),
  );

  const TransactionItemComponent: React.FC<{ item: Transaction }> = ({
    item: transaction,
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
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionTitle}>{transaction.description}</Text>
          <Text style={styles.transactionMeta}>
            {transaction.bankName} • {transaction.category || 'Uncategorized'}
          </Text>
        </View>
      </View>
      <View style={styles.transactionRight}>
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
        <TouchableOpacity
          onPress={() => {
            if (onEditTransaction) {
              onEditTransaction(transaction.id);
            }
          }}>
          <Text style={styles.actionButton}>Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search transactions..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={Colors.gray400}
          />
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[
            { id: 'cat', label: 'Categories' },
            ...categories.map((c) => ({
              id: c.id,
              label: c.name,
              isCategory: true,
            })),
          ]}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedCategory === item.id && styles.filterChipActive,
              ]}
              onPress={() => {
                if (item.id === 'cat') {
                  setSelectedCategory(null);
                } else {
                  setSelectedCategory(
                    selectedCategory === item.id ? null : item.id,
                  );
                }
              }}>
              <Text
                style={[
                  styles.filterChipText,
                  selectedCategory === item.id && styles.filterChipTextActive,
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      {/* Bank Filter */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[
            { id: 'all', label: 'All Banks' },
            ...uniqueBanks.map((b) => ({ id: b, label: b })),
          ]}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedBank === item.id && styles.filterChipActive,
              ]}
              onPress={() => {
                if (item.id === 'all') {
                  setSelectedBank(null);
                } else {
                  setSelectedBank(selectedBank === item.id ? null : item.id);
                }
              }}>
              <Text
                style={[
                  styles.filterChipText,
                  selectedBank === item.id && styles.filterChipTextActive,
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      {/* Transactions List */}
      {filteredTransactions.length > 0 ? (
        <SectionList
          sections={groupedTransactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TransactionItemComponent item={item} />
          )}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.sectionHeader}>{title}</Text>
          )}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyText}>No transactions found</Text>
          <Text style={styles.emptySubtext}>
            Try adjusting your filters or search
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray50,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray100,
    borderRadius: 8,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.gray900,
  },
  filterContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 16,
    backgroundColor: Colors.gray100,
    marginRight: Spacing.sm,
    marginVertical: Spacing.xs,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: FontSize.sm,
    color: Colors.gray700,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  sectionHeader: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.gray600,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.gray50,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    marginVertical: Spacing.xs,
    borderRadius: 8,
    ...Shadows.sm,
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
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.gray900,
  },
  transactionMeta: {
    fontSize: FontSize.xs,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: FontSize.md,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  actionButton: {
    fontSize: FontSize.xs,
    color: Colors.primary,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  emptyText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.gray900,
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: FontSize.md,
    color: Colors.gray600,
  },
});
