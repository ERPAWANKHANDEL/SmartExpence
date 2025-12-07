/**
 * Main App Navigator Setup
 * Manages navigation between Dashboard, AddExpense, and TransactionHistory
 */

import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, TouchableOpacity, Text } from 'react-native';

import { DashboardScreen } from '../screens/DashboardScreen';
import { AddExpenseScreen } from '../screens/AddExpenseScreen';
import { TransactionHistoryScreen } from '../screens/TransactionHistoryScreen';
import { RootStackParamList } from './types';
import { Colors, FontSize } from '../theme/theme';

const MainStack = createNativeStackNavigator<RootStackParamList>();

export const MainNavigator: React.FC = () => {
  const [editingTransactionId, setEditingTransactionId] = useState<
    string | undefined
  >();

  const headerStyle = {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  };

  const headerTitleStyle = {
    fontSize: FontSize.lg,
    fontWeight: '700' as const,
    color: Colors.gray900,
  };

  return (
    <MainStack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerTintColor: Colors.primary,
      }}>
      <MainStack.Screen
        name="Dashboard"
        options={{
          headerShown: false,
        }}>
        {() => (
          <DashboardScreen
            onNavigateToAddExpense={() => {
              setEditingTransactionId(undefined);
            }}
            onNavigateToTransactionHistory={() => {}}
          />
        )}
      </MainStack.Screen>

      <MainStack.Screen
        name="AddExpense"
        options={{
          title: 'Add Expense',
        }}>
        {({ navigation }) => (
          <AddExpenseScreen
            transactionId={editingTransactionId}
            onComplete={() => {
              setEditingTransactionId(undefined);
              navigation.goBack();
            }}
          />
        )}
      </MainStack.Screen>

      <MainStack.Screen
        name="TransactionHistory"
        options={{
          title: 'Transaction History',
        }}>
        {() => (
          <TransactionHistoryScreen
            onEditTransaction={(transactionId: string) => {
              setEditingTransactionId(transactionId);
            }}
          />
        )}
      </MainStack.Screen>
    </MainStack.Navigator>
  );
};
