/**
 * Add Expense Screen Component
 * Allows manual addition of expenses with Formik validation
 */

import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { Colors, Spacing, FontSize, Shadows } from '../theme/theme';
import { useExpenseStore } from '../store/expenseStore';
import { Transaction } from '../types';

interface AddExpenseScreenProps {
  transactionId?: string;
  onComplete?: () => void;
  navigation?: any;
}

export const AddExpenseScreen: React.FC<AddExpenseScreenProps> = ({
  transactionId,
  onComplete,
  navigation,
}) => {
  const store = useExpenseStore();
  const [amount, setAmount] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [category, setCategory] = React.useState('other');
  const [date, setDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = React.useState('');
  const [showCategoryModal, setShowCategoryModal] = React.useState(false);
  const [type, setType] = React.useState<'debit' | 'credit'>('debit');

  const categories = store.getCategories();

  const handleSubmit = () => {
    if (!amount || !description) {
      alert('Please fill in all required fields');
      return;
    }

    const newTransaction: Transaction = {
      id: transactionId || `manual_${Date.now()}`,
      amount: parseFloat(amount),
      type,
      date: new Date(date),
      bankName: 'Manual',
      description,
      category,
      notes,
      isManual: true,
    };

    if (transactionId) {
      store.updateTransaction(transactionId, newTransaction);
    } else {
      store.addTransaction(newTransaction);
    }

    if (onComplete) {
      onComplete();
    }
  };

  const selectedCategory = categories.find((c) => c.id === category);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          {transactionId ? 'Edit Expense' : 'Add New Expense'}
        </Text>

        {/* Amount Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Amount *</Text>
          <View style={styles.amountContainer}>
            <Text style={styles.currencySymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
              placeholderTextColor={Colors.gray400}
            />
          </View>
        </View>

        {/* Type Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>Type</Text>
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'debit' && styles.typeButtonActive,
              ]}
              onPress={() => setType('debit')}>
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'debit' && styles.typeButtonTextActive,
                ]}>
                Debit (Expense)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'credit' && styles.typeButtonActive,
              ]}
              onPress={() => setType('credit')}>
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'credit' && styles.typeButtonTextActive,
                ]}>
                Credit (Income)
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Description *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter transaction description"
            value={description}
            onChangeText={setDescription}
            placeholderTextColor={Colors.gray400}
          />
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.categoryButton}
            onPress={() => setShowCategoryModal(true)}>
            <Text style={styles.categoryIcon}>
              {selectedCategory?.icon || '📌'}
            </Text>
            <Text style={styles.categoryName}>
              {selectedCategory?.name || 'Select Category'}
            </Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Date Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Date</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={date}
            onChangeText={setDate}
            placeholderTextColor={Colors.gray400}
          />
        </View>

        {/* Notes Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Add any additional notes"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            placeholderTextColor={Colors.gray400}
          />
        </View>
      </ScrollView>

      {/* Category Modal */}
      <Modal
        visible={showCategoryModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCategoryModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Category</Text>
            <FlatList
              data={categories}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.categoryOption}
                  onPress={() => {
                    setCategory(item.id);
                    setShowCategoryModal(false);
                  }}>
                  <Text style={styles.categoryOptionIcon}>{item.icon}</Text>
                  <Text style={styles.categoryOptionName}>{item.name}</Text>
                  {category === item.id && (
                    <Text style={styles.categoryOptionCheck}>✓</Text>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onComplete}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}>
          <Text style={styles.submitText}>
            {transactionId ? 'Update' : 'Add'} Expense
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray50,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.gray900,
    marginBottom: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.gray700,
    marginBottom: Spacing.sm,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray300,
    paddingHorizontal: Spacing.md,
    ...Shadows.sm,
  },
  currencySymbol: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
    marginRight: Spacing.sm,
  },
  amountInput: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.gray900,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray300,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.gray900,
    ...Shadows.sm,
  },
  notesInput: {
    textAlignVertical: 'top',
  },
  typeContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  typeButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray300,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  typeButtonText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.gray700,
  },
  typeButtonTextActive: {
    color: Colors.white,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray300,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    ...Shadows.sm,
  },
  categoryIcon: {
    fontSize: FontSize.xl,
    marginRight: Spacing.sm,
  },
  categoryName: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.gray900,
    fontWeight: '500',
  },
  chevron: {
    fontSize: FontSize.lg,
    color: Colors.gray400,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
    backgroundColor: Colors.white,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray300,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.gray700,
  },
  submitButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  submitText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.white,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.gray900,
    marginBottom: Spacing.md,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  categoryOptionIcon: {
    fontSize: FontSize.xl,
    marginRight: Spacing.md,
  },
  categoryOptionName: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.gray900,
    fontWeight: '500',
  },
  categoryOptionCheck: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: '700',
  },
});
