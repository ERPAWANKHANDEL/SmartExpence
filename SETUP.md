# Smart Expense Tracker - Setup Guide

## Quick Start

This guide will help you get the Smart Expense Tracker app up and running on your Android or iOS device.

## Prerequisites

Before you begin, make sure you have:

- **Node.js** v16+ installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **React Native CLI**: `npm install -g react-native-cli`
- **Git** for version control
- **Android SDK** (for Android development)
- **Xcode** (for iOS development on macOS)

## Installation Steps

### 1. Clone or Download the Project

```bash
git clone https://github.com/pawansharma/SmartExpenseTracker.git
cd SmartExpenseTracker
```

### 2. Install Dependencies

```bash
npm install
# or if you prefer yarn
yarn install
```

### 3. Android-Specific Setup

#### Add Permissions to AndroidManifest.xml

Edit `android/app/src/main/AndroidManifest.xml` and add these permissions inside the `<manifest>` tag:

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.smartexpensetracker">

    <!-- SMS Reading Permissions -->
    <uses-permission android:name="android.permission.READ_SMS" />
    <uses-permission android:name="android.permission.RECEIVE_SMS" />
    
    <!-- Storage Permissions (Optional - for backup features) -->
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    
    <!-- Internet Permission (Optional - for cloud sync) -->
    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:name=".MainApplication"
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:allowBackup="false"
        android:theme="@style/AppTheme">
        
        <!-- Your app activities here -->
        
    </application>

</manifest>
```

#### Build Android Project

```bash
cd android
./gradlew clean build
cd ..
```

#### Run on Android Device/Emulator

```bash
npm run android
# or
react-native run-android
```

### 4. iOS-Specific Setup

#### Install Pods

```bash
cd ios
pod install
cd ..
```

#### Update Info.plist (if needed)

Edit `ios/SmartExpenseTracker/Info.plist`:

```xml
<key>NSContactsUsageDescription</key>
<string>We need access to your contacts to help identify transactions</string>
```

#### Run on iOS Device/Simulator

```bash
npm run ios
# or
react-native run-ios
```

## Project Structure Overview

```
SmartExpenseTracker/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation setup
│   ├── store/              # Zustand state management
│   ├── utils/
│   │   ├── helpers.ts      # Utility functions
│   │   └── services/
│   │       ├── smsParser.ts
│   │       └── smsReader.ts
│   ├── db/                 # SQLite database
│   ├── theme/              # UI theme
│   ├── types/              # TypeScript types
│   └── config.ts           # App configuration
├── App.tsx                 # Main app entry point
├── app.json               # React Native config
├── package.json           # Dependencies
└── README.md              # Documentation
```

## Configuration

### SMS Parsing Configuration

The app automatically detects and parses SMS from these banks:
- AXIS Bank (AXISBANK, AXIS)
- HDFC Bank (HDFCBANK, HDFC)
- ICICI Bank (ICICIBANK, ICICI)
- Kotak Bank (KOTAKBANK, KOTAK)
- YES Bank (YESBANK, YESBAANK)
- SBI Bank (SBINFY, SBI)

To add more banks, edit `src/utils/services/smsParser.ts`:

```typescript
const BANK_PATTERNS = {
  NEWBANK: {
    senders: ['NEWBANK', 'NEW'],
    patterns: [
      /Debit of Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
      // Add more patterns...
    ],
  },
  // ... existing banks
};
```

### Theme Customization

Edit `src/theme/theme.ts` to customize colors, spacing, and fonts:

```typescript
export const Colors = {
  primary: '#2563EB',        // Change primary color
  secondary: '#10B981',      // Change secondary color
  // ... more colors
};
```

## Running the App

### Development Mode

```bash
# Start the Metro bundler
npm start

# In another terminal, run on Android
npm run android

# Or run on iOS
npm run ios
```

### Production Build

#### Android

```bash
cd android
./gradlew assembleRelease
# APK will be in: android/app/build/outputs/apk/release/
cd ..
```

#### iOS

```bash
cd ios
xcodebuild -workspace SmartExpenseTracker.xcworkspace \
  -scheme SmartExpenseTracker \
  -configuration Release \
  -derivedDataPath build
cd ..
```

## Common Issues & Troubleshooting

### Issue: "Cannot find module '@react-navigation/native'"

**Solution:**
```bash
npm install
# Clear cache and rebuild
npm start -- --reset-cache
```

### Issue: "Permission denied" for SMS reading

**Solution:**
1. Go to Settings → Apps → SmartExpenseTracker → Permissions
2. Enable "SMS" permission
3. Restart the app

### Issue: "SMS messages not being detected"

**Solution:**
1. Check if bank sender name matches patterns in `smsParser.ts`
2. Add SMS sender name to the patterns
3. Ensure your bank is in the supported list
4. Verify READ_SMS permission is granted

### Issue: Database errors

**Solution:**
```bash
# Clear app data
adb shell pm clear com.smartexpensetracker  # Android

# Or delete and reinstall the app
npm run android  # Will reinstall
```

### Issue: Port 8081 already in use

**Solution:**
```bash
# Kill the process using port 8081
lsof -i :8081
kill -9 <PID>

# Or use a different port
npm start -- --port 8082
```

## Testing

### Run Unit Tests

```bash
npm test
```

### Run with Coverage

```bash
npm test -- --coverage
```

## Debugging

### Enable Debugging

1. Shake the device to open developer menu
2. Tap "Debug with Chrome"
3. Open Chrome DevTools (F12)
4. Go to Sources tab to set breakpoints

### Android Studio Debugger

```bash
# Run with debugger attached
react-native run-android --variant=debug
```

### Console Logging

```typescript
import { useExpenseStore } from './src/store/expenseStore';

// Access store state
console.log(useExpenseStore.getState());
```

## Performance Optimization

### 1. **Memoize Components**

```typescript
import React, { memo } from 'react';

export const TransactionItem = memo(({ transaction }) => {
  // Component logic
});
```

### 2. **Optimize List Rendering**

```typescript
<FlatList
  data={transactions}
  renderItem={({ item }) => <TransactionItem item={item} />}
  keyExtractor={(item) => item.id}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
/>
```

### 3. **Lazy Load Images**

```typescript
import FastImage from 'react-native-fast-image';

<FastImage
  source={{ uri: imageUrl }}
  style={{ width: 100, height: 100 }}
/>
```

## Deployment

### Publishing to Google Play Store

1. Create a signed APK/AAB:
```bash
cd android && ./gradlew bundleRelease && cd ..
```

2. Upload to Google Play Console

### Publishing to Apple App Store

1. Create an archive in Xcode
2. Upload to App Store Connect
3. Submit for review

## Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Android Permissions](https://developer.android.com/guide/topics/permissions/overview)
- [iOS Permissions](https://developer.apple.com/documentation/bundleresources/information_property_list/protected_resources)

## Getting Help

- Check the [README.md](./README.md) for detailed documentation
- Review [GitHub Issues](https://github.com/pawansharma/SmartExpenseTracker/issues)
- Contact support at: pawan@example.com

## Contributing

To contribute:
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Open a Pull Request

## License

MIT License - See LICENSE file for details

---

**Happy Coding! 🚀**
