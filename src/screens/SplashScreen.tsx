/**
 * Splash Screen Component
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  SafeAreaView,
} from 'react-native';
import { Colors, Spacing } from '../theme/theme';

interface SplashScreenProps {
  navigation?: any;
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish, navigation }) => {
  const opacity = React.useRef(new Animated.Value(0)).current;
  const scale = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (onFinish) {
          onFinish();
        }
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [opacity, scale, onFinish]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.Text
          style={[
            styles.title,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}>
          💰
        </Animated.Text>
        <Animated.Text
          style={[
            styles.appName,
            {
              opacity,
            },
          ]}>
          Smart Expense Tracker
        </Animated.Text>
        <Animated.Text
          style={[
            styles.subtitle,
            {
              opacity,
            },
          ]}>
          Track your finances with SMS
        </Animated.Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray100,
  },
});
