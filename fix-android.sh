#!/bin/bash

# Fix react-native-gesture-handler AndroidManifest.xml
MANIFEST_FILE="node_modules/react-native-gesture-handler/android/src/main/AndroidManifest.xml"

if [ -f "$MANIFEST_FILE" ]; then
  echo "Fixing $MANIFEST_FILE..."
  sudo sed -i '' 's|<manifest xmlns:android="http://schemas.android.com/apk/res/android" />|<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="com.swmansion.gesturehandler" />|g' "$MANIFEST_FILE"
  echo "Fixed!"
else
  echo "$MANIFEST_FILE not found"
fi

# Set JAVA_HOME to Java 17
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
echo "JAVA_HOME set to: $JAVA_HOME"
