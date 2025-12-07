# Smart Expense Tracker - Quick Reference Guide

## 🚀 Quick Start (5 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start Metro bundler
npm start

# 3. In another terminal, run on device
npm run android    # Android
npm run ios        # iOS
```

---

## 📱 Key Screens

### 1. **Splash Screen**
- Location: `src/screens/SplashScreen.tsx`
- Duration: 2.5 seconds
- Animates logo and title
- Auto-transitions to next screen

### 2. **Onboarding Screen**
- Location: `src/screens/OnboardingScreen.tsx`
- 4 steps with progress bar
- Requests SMS permission
- Stores state in AsyncStorage

### 3. **Dashboard**
- Location: `src/screens/DashboardScreen.tsx`
- Shows total balance
- Monthly expenses & income
- Last 5 transactions
- FAB to add expense

### 4. **Add Expense**
- Location: `src/screens/AddExpenseScreen.tsx`
- Form with validation
- Category dropdown modal
- Edit existing expense (if `transactionId` provided)

### 5. **Transaction History**
- Location: `src/screens/TransactionHistoryScreen.tsx`
- Search transactions
- Filter by category & bank
- Grouped by date
- Edit/delete actions

---

## 🛠️ Key Files to Edit

### Add a New Bank
Edit: `src/utils/services/smsParser.ts`
```typescript
const BANK_PATTERNS = {
  NEWBANK: {
    senders: ['NEWBANK', 'NEW'],
    patterns: [/regex_pattern/i],
  },
  // ... other banks
};
```

### Add a New Category
Edit: `src/config.ts`
```typescript
CATEGORIES: [
  { id: 'newcategory', name: 'New Category', icon: '🎯', color: '#COLORCODE' },
  // ... other categories
]
```

### Customize Colors
Edit: `src/theme/theme.ts`
```typescript
export const Colors = {
  primary: '#YOUR_COLOR',
  // ... other colors
};
```

### Change App Name
Edit: `src/config.ts`
```typescript
APP_NAME: 'Your App Name',
```

---

## 📊 State Management (Zustand)

### Using the Store
```typescript
import { useExpenseStore } from '../store/expenseStore';

// In a component
const store = useExpenseStore();

// Add transaction
store.addTransaction({
  id: 'unique_id',
  amount: 100,
  type: 'debit',
  date: new Date(),
  bankName: 'AXIS',
  description: 'Coffee',
  category: 'food',
  isManual: true,
});

// Get data
const expenses = store.getTotalExpenses();
const balance = store.getTotalBalance();
const transactions = store.getLastTransactions(5);
```

---

## 💾 Database Operations

### Access Database
```typescript
import SQLite from 'react-native-sqlite-storage';
import { initializeDatabase } from '../db/schema';

// Initialize
const db = await initializeDatabase();

// Query
const result = await db.executeSql(
  'SELECT * FROM transactions WHERE type = ?',
  ['debit'],
);

// Insert
await db.executeSql(
  'INSERT INTO transactions (id, amount, type, ...) VALUES (?, ?, ?, ...)',
  [id, amount, type, ...],
);
```

---

## 🎨 Theme Colors

### Quick Color Reference
```typescript
Primary:    #2563EB  (Blue)
Secondary:  #10B981  (Green)
Success:    #10B981  (Green)
Warning:    #F59E0B  (Amber)
Danger:     #EF4444  (Red)
Info:       #0EA5E9  (Cyan)

Gray Scale:
- gray50:   #F9FAFB  (Lightest)
- gray500:  #6B7280  (Medium)
- gray900:  #111827  (Darkest)
```

---

## 📐 Spacing System

```typescript
xs:   4px
sm:   8px
md:   16px
lg:   24px
xl:   32px
xxl:  48px
```

---

## 🎯 SMS Parsing Examples

### Supported Formats

**AXIS Bank:**
```
Debit of Rs. 500 at Starbucks on 01-Jan-2025
```

**HDFC Bank:**
```
Amount INR 1500 debited from your account
```

**ICICI Bank:**
```
Rs 2000 spent using card *1234
```

### Parse SMS
```typescript
import { parseSMS } from '../utils/services/smsParser';

const smsMessage = {
  id: 'sms_123',
  sender: 'AXISBANK',
  body: 'Debit of Rs. 500 at Starbucks',
  timestamp: Date.now(),
  read: false,
};

const parsed = parseSMS(smsMessage);
// Returns: { amount: 500, type: 'debit', bankName: 'AXISBANK', ... }
```

---

## 🔒 Permissions

### Android Manifest
```xml
<uses-permission android:name="android.permission.READ_SMS" />
<uses-permission android:name="android.permission.RECEIVE_SMS" />
```

### Runtime Permission
```typescript
import { PermissionsAndroid } from 'react-native';

const granted = await PermissionsAndroid.request(
  PermissionsAndroid.PERMISSIONS.READ_SMS,
);
```

---

## 📚 Documentation Files

| File | Purpose | Length |
|------|---------|--------|
| `README.md` | Complete documentation | 500+ lines |
| `SETUP.md` | Installation guide | 400+ lines |
| `PROJECT_SUMMARY.md` | Project overview | 450+ lines |
| `CHECKLIST.md` | Implementation checklist | 400+ lines |
| `FILE_INDEX.md` | File reference | 350+ lines |

---

## 🧪 Common Testing Scenarios

### Test Manual Expense
1. Tap FAB on Dashboard
2. Fill form fields
3. Select category
4. Click "Add Expense"
5. Verify in Dashboard

### Test SMS Parsing
1. Send bank SMS
2. Check Dashboard balance
3. View in Transaction History
4. Verify amount and category

### Test Filtering
1. Go to Transaction History
2. Tap category chip to filter
3. Tap bank chip to filter
4. Use search bar to search

---

## 🐛 Debug Tips

### View App State
```typescript
import { useExpenseStore } from '../store/expenseStore';

// In console:
const state = useExpenseStore.getState();
console.log(state);
```

### View Database
```typescript
// In React Native debugger:
const db = await initializeDatabase();
const [_, rows] = await db.executeSql('SELECT * FROM transactions');
console.log(rows._array);
```

### Enable Logging
Edit `src/config.ts`:
```typescript
ENABLE_LOGGING: true,
```

---

## 📱 Navigation Stack

```
RootNavigator
├── Splash (2.5s)
├── Onboarding (if not completed)
└── MainApp
    ├── Dashboard (home)
    ├── AddExpense (modal)
    └── TransactionHistory
```

### Navigate Programmatically
```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();

// Navigate to screen
navigation.navigate('AddExpense', { transactionId: '123' });
navigation.navigate('TransactionHistory');
```

---

## 🔧 Configuration

### Enable Features
Edit `src/config.ts`:
```typescript
FEATURES: {
  SMS_PARSING: true,
  MANUAL_EXPENSES: true,
  TRANSACTION_HISTORY: true,
  ANALYTICS: true,
  BIOMETRIC_AUTH: false,  // Future
  CLOUD_BACKUP: false,    // Future
}
```

### Change SMS Sync Interval
```typescript
SMS: {
  SYNC_INTERVAL: 10 * 60 * 1000, // 10 minutes
}
```

---

## 💡 Best Practices

### ✅ Do
- Use Zustand store for global state
- Use custom hooks for logic reuse
- Memoize expensive components
- Use TypeScript for type safety
- Keep components small and focused

### ❌ Don't
- Don't use useState for global state
- Don't pass props through 5+ levels
- Don't calculate in render
- Don't ignore TypeScript errors
- Don't hardcode strings/numbers

---

## 🚀 Performance Tips

1. **Memoize Components**
```typescript
import { memo } from 'react';
export const MyComponent = memo(({ prop }) => { ... });
```

2. **Use useCallback**
```typescript
const handlePress = useCallback(() => { ... }, []);
```

3. **Optimize FlatList**
```typescript
<FlatList
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
/>
```

---

## 📞 Common Issues

### "Cannot find module"
```bash
npm install
npm start -- --reset-cache
```

### SMS not reading
- Check permission in settings
- Verify bank sender name matches
- Add sender to BANK_PATTERNS

### Database error
```bash
# Clear app data
adb shell pm clear com.smartexpensetracker
npm run android
```

### Port 8081 in use
```bash
lsof -i :8081
kill -9 <PID>
```

---

## 📋 Useful Commands

```bash
# Install dependencies
npm install

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint code
npm run lint

# Clear cache
npm start -- --reset-cache

# Clean build
rm -rf node_modules && npm install
```

---

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Update Android permissions
3. ✅ Run: `npm run android` or `npm run ios`
4. ✅ Test core features
5. ✅ Customize theme & colors
6. ✅ Add more banks to SMS parser
7. ✅ Add cloud backup (optional)
8. ✅ Deploy to app stores

---

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [SQLite Guide](https://www.sqlite.org/docs.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✨ Summary

| Category | Details |
|----------|---------|
| **Files** | 17 TS files, 5 MD docs |
| **Screens** | 5 fully functional |
| **Hooks** | 10 custom hooks |
| **Store** | 50+ Zustand actions |
| **DB Tables** | 5 SQLite tables |
| **Banks** | 6+ supported |
| **Categories** | 9 types |
| **LOC** | ~4,200 lines |
| **Status** | ✅ Ready to develop |

---

**Last Updated**: December 6, 2025
**Created By**: Pawan Sharma
**Project**: Smart Expense Tracker v1.0.0

🚀 **Happy Coding!**
