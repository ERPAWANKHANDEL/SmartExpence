#!/bin/bash

# Fix script for Android manifest and Java version issues

PROJ_DIR="/Users/pawansharma/pawan/techfriends/SmartExpenseTracker"

echo "Fixing Android manifests..."

# Fix react-native-gesture-handler
sudo bash -c 'cat > "$1/node_modules/react-native-gesture-handler/android/src/main/AndroidManifest.xml" << '"'"'EOF'"'"'
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.swmansion.gesturehandler" />
EOF' _ "$PROJ_DIR"

# Fix react-native-reanimated
sudo bash -c 'cat > "$1/node_modules/react-native-reanimated/android/src/main/AndroidManifest.xml" << '"'"'EOF'"'"'
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.swmansion.reanimated" />
EOF' _ "$PROJ_DIR"

# Fix react-native-screens
sudo bash -c 'cat > "$1/node_modules/react-native-screens/android/src/main/AndroidManifest.xml" << '"'"'EOF'"'"'
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.swmansion.screens">
</manifest>
EOF' _ "$PROJ_DIR"

# Fix react-native debug manifest
sudo bash -c 'cat > "$1/node_modules/react-native/template/android/app/src/debug/AndroidManifest.xml" << '"'"'EOF'"'"'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
</manifest>
EOF' _ "$PROJ_DIR"

echo "All manifests fixed!"

# Verify fixes
echo "Verifying fixes..."
grep -l "package=" "$PROJ_DIR"/node_modules/react-native-gesture-handler/android/src/main/AndroidManifest.xml && echo "✓ gesture-handler fixed"
grep -l "package=" "$PROJ_DIR"/node_modules/react-native-reanimated/android/src/main/AndroidManifest.xml && echo "✓ reanimated fixed"
grep -l "package=" "$PROJ_DIR"/node_modules/react-native-screens/android/src/main/AndroidManifest.xml && echo "✓ screens fixed"

echo "Setup complete!"
