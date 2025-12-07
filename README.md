# Smart Expense Tracker via SMS

A cross-platform React Native application that automatically parses bank SMS messages to track expenses and manage finances locally.

## 📋 Overview

Smart Expense Tracker is a mobile application built with React Native and TypeScript that:
- **Automatically reads bank SMS** from your device to parse transactions
- **Tracks expenses intelligently** using regex-based SMS parsing
- **Provides detailed financial insights** with charts and analytics
- **Stores data locally** using SQLite for privacy
- **Supports manual expense entry** with form validation
- **Categorizes transactions** automatically based on merchant names

## ✨ Key Features

### 🎯 Onboarding & Permissions
- Elegant splash screen animation
- Step-by-step onboarding flow
- SMS read permission request with clear explanations
- AsyncStorage persistence for onboarding state

### 💬 SMS Parsing Module
- **Automatic SMS detection** on app install and when new SMS arrives
- **Bank identification** from sender names (AXISBANK, HDFCBANK, ICICIBANK, KOTAKBANK, YESBANK, SBIBANK)
- **Transaction extraction** of amount, type, date, bank, and description
- **Regex-based amount detection** for multiple currency formats (₹, Rs., INR)
- **Smart categorization** of transactions based on keywords
- **Duplicate prevention** using SMS tracking table

### 📊 Dashboard
- **Total Bank Balance** across all linked banks
- **Monthly Expenses & Income** summary
- **Transaction Count** display
- **Last 5 Transactions** preview with quick actions
- **Visual indicators** for debit/credit transactions

### ✏️ Manual Add Expense
- **Formik + Yup validation** for reliable form handling
- **Category selection** with emoji icons and color coding
- **Type selection** (Debit/Credit)
- **Date picker** for flexible date entry
- **Notes field** for additional context
- **Edit functionality** for updating existing transactions

### 📱 Transaction History
- **Sorted by date** with section headers
- **Multiple filters**: Category, Bank, Search
- **Swipe-friendly UI** for easy navigation
- **Quick edit & delete** actions
- **Empty states** with helpful messaging

## 🛠️ Tools & Libraries

### Core Framework
- **React Native 0.70.6** - Cross-platform development
- **TypeScript** - Type-safe JavaScript
- **React Navigation v6** - Navigation stack management

### State Management
- **Zustand** - Lightweight state management with Immer middleware
- **AsyncStorage** - Persist app state locally

### UI & Styling
- **React Native Paper** (optional) - Material Design components
- **Custom styling** with theme configuration
- **Reanimated 2** - Smooth animations and gestures
- **Gesture Handler** - Gesture support

### Database
- **SQLite** (react-native-sqlite-storage) - Local data persistence
- **Structured schema** for transactions, balances, categories

### Forms & Validation
- **Formik** - Form state management
- **Yup** - Schema validation

### SMS Integration
- **react-native-sms-receiver** (Android) - SMS read access
- **Platform-specific permissions** handling

## 📁 Project Structure

```
SmartExpenseTracker/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── SplashScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── AddExpenseScreen.tsx
│   │   └── TransactionHistoryScreen.tsx
│   ├── navigation/         # Navigation setup
│   │   ├── RootNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   └── types.ts
│   ├── hooks/              # Custom React hooks
│   ├── store/              # Zustand store
│   │   └── expenseStore.ts
│   ├── utils/              # Utility functions
│   │   └── services/
│   │       ├── smsParser.ts      # SMS parsing logic
│   │       └── smsReader.ts      # SMS reading API
│   ├── db/                 # Database setup
│   │   └── schema.ts       # SQLite schema
│   ├── theme/              # Theme configuration
│   │   └── theme.ts
│   └── types/              # TypeScript types
│       └── index.ts
├── App.tsx                 # Main app entry
├── app.json               # App configuration
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- React Native CLI
- Android SDK (for Android development)
- Xcode (for iOS development)

### Step 1: Install Dependencies
```bash
npm install
# or
yarn install
```

### Step 2: Android-Specific Setup

Add required permissions to `android/app/src/main/AndroidManifest.xml`:
```xml
<!-- SMS reading permission -->
<uses-permission android:name="android.permission.READ_SMS" />
<uses-permission android:name="android.permission.RECEIVE_SMS" />

<!-- Storage permission -->
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
```

Link native modules:
```bash
cd android && ./gradlew clean build && cd ..
```

### Step 3: iOS-Specific Setup

iOS has limited SMS access. Use Contacts/Messages framework or alternative approaches:
```bash
cd ios && pod install && cd ..
```

### Step 4: Run the Application

**Android:**
```bash
npm run android
# or
react-native run-android
```

**iOS:**
```bash
npm run ios
# or
react-native run-ios
```

## 📱 Permissions Required

### Android
- `READ_SMS` - Read SMS messages from device
- `RECEIVE_SMS` - Receive SMS messages (for real-time listening)
- `READ_EXTERNAL_STORAGE` - Read files (if backup feature added)
- `WRITE_EXTERNAL_STORAGE` - Write files (if backup feature added)

### iOS
- `MessageAppReceipt` - Limited SMS access (requires special entitlements)
- `Contacts` - Alternative approach through contacts integration

## 🔍 SMS Parsing Logic

### Bank Pattern Matching

The parser identifies banks by sender names:

```typescript
BANK_PATTERNS = {
  AXISBANK: { senders: ['AXISBANK', 'AXIS'], ... },
  HDFCBANK: { senders: ['HDFCBANK', 'HDFC'], ... },
  ICICIBANK: { senders: ['ICICIBANK', 'ICICI'], ... },
  // ... more banks
}
```

### Amount Extraction

Multiple regex patterns to handle different formats:

```typescript
// Patterns for amount detection
/Debit of Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i
/INR\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i
/₹\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i
```

### Transaction Type Detection

Keywords for debit vs credit:
- **Debit**: "debit", "withdrawn", "spent", "charged", "transferred out"
- **Credit**: "credit", "deposited", "received", "transferred in", "refund"

### Category Inference

Automatic categorization based on merchant keywords:

```typescript
{
  food: ['restaurant', 'swiggy', 'zomato', 'cafe', ...],
  transport: ['uber', 'ola', 'fuel', 'petrol', ...],
  entertainment: ['movie', 'cinema', 'netflix', ...],
  shopping: ['amazon', 'flipkart', 'mall', ...],
  bills: ['electricity', 'water', 'internet', ...],
  // ... more categories
}
```

## 💾 Database Schema

### Transactions Table
```sql
CREATE TABLE transactions (
  id TEXT PRIMARY KEY,
  amount REAL,
  type TEXT (debit|credit),
  date DATETIME,
  bankName TEXT,
  description TEXT,
  category TEXT,
  smsId TEXT UNIQUE,
  notes TEXT,
  isManual INTEGER,
  createdAt DATETIME,
  updatedAt DATETIME
);
```

### Bank Balances Table
```sql
CREATE TABLE bank_balances (
  id TEXT PRIMARY KEY,
  bankName TEXT UNIQUE,
  balance REAL,
  lastUpdated DATETIME
);
```

### Categories Table
```sql
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE,
  icon TEXT,
  color TEXT
);
```

### SMS Processed Table
```sql
CREATE TABLE sms_processed (
  id TEXT PRIMARY KEY,
  smsId TEXT UNIQUE,
  transactionId TEXT,
  processedAt DATETIME
);
```

## 🧠 State Management with Zustand

### Store Actions
- **Onboarding**: `completeOnboarding()`, `setHasSeenSplash()`, `setSMSPermissionGranted()`
- **Transactions**: `addTransaction()`, `updateTransaction()`, `deleteTransaction()`, `getTransactionsByMonth()`
- **Bank Balances**: `addOrUpdateBalance()`, `getTotalBalance()`
- **Categories**: `addCategory()`, `getCategories()`
- **Stats**: `getTotalExpenses()`, `getTotalIncome()`, `getCategorySpending()`

## 🎨 Theme System

Customizable theme with:
- **Colors**: Primary, secondary, status, neutral
- **Spacing**: xs, sm, md, lg, xl, xxl
- **Font Sizes**: xs through xxxl
- **Border Radius**: Configurable
- **Shadows**: sm, md, lg
- **Category Colors**: Food, Transport, Entertainment, etc.

## ✅ Form Validation with Formik & Yup

Example validation for Add Expense form:

```typescript
const validationSchema = Yup.object().shape({
  amount: Yup.number()
    .positive('Amount must be positive')
    .required('Amount is required'),
  description: Yup.string()
    .min(3, 'Description too short')
    .required('Description is required'),
  date: Yup.date().required('Date is required'),
});
```

## 🚀 Running Tests

```bash
npm test
# or
yarn test
```

## 📊 Build for Production

**Android:**
```bash
cd android && ./gradlew assembleRelease && cd ..
```

**iOS:**
```bash
cd ios && xcodebuild -workspace SmartExpenseTracker.xcworkspace \
  -scheme SmartExpenseTracker -configuration Release && cd ..
```

## 🔐 Security Considerations

- **Local storage only** - No data sent to servers
- **SQLite encryption** - Optional database encryption
- **Permission requests** - Clear user consent
- **Data validation** - Input sanitization on all forms

## 🎯 Future Enhancements (Bonus Features)

1. **Biometric Authentication**
   - Face ID / Touch ID support
   - Secure local biometric storage

2. **Cloud Backup**
   - Google Drive integration
   - Firebase Cloud Firestore
   - Encrypted backup system

3. **Multi-device Sync**
   - Firebase Realtime Database
   - Cross-device transaction sync
   - Real-time updates

4. **Advanced Analytics**
   - Spending trends
   - Budget alerts
   - Monthly reports
   - Category wise pie charts

5. **Bank Account Mapping**
   - OTP verification
   - Direct bank integration
   - Automatic balance updates

6. **Push Notifications**
   - Transaction alerts
   - Budget warnings
   - Unusual spending notifications

7. **Export Features**
   - PDF reports
   - CSV export
   - Email reports

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Create a feature branch
2. Make your changes
3. Write tests
4. Submit a pull request

## 📝 License

MIT License - See LICENSE file for details

## 👤 Author

**Pawan Sharma**
- GitHub: [@pawansharma](https://github.com)
- Email: pawan@example.com

## 🆘 Troubleshooting

### SMS Permissions Not Granted
- Clear app data: Settings → Apps → SmartExpenseTracker → Storage → Clear Data
- Re-install app
- Check Android version (SMS_READ requires Android 6.0+)

### Database Errors
- Delete and reinstall app
- Check available device storage
- Reset database via settings

### SMS Not Being Read
- Ensure SMS is from recognized bank sender
- Check regex patterns in `smsParser.ts`
- Enable app notifications
- Verify READ_SMS permission in manifest

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with details
3. Include device info and Android/iOS version
4. Attach error logs if available

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Formik Guide](https://formik.org/)
- [Yup Schema Validation](https://github.com/jquense/yup)

---

**Happy tracking! 💰**
