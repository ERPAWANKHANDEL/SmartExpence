/**
 * Onboarding Screen Component
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Text,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { Colors, Spacing, FontSize } from '../theme/theme';
import { useExpenseStore } from '../store/expenseStore';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome!',
    description: 'Smart Expense Tracker helps you manage your finances by parsing bank SMS messages.',
    icon: '👋',
  },
  {
    id: 'sms',
    title: 'SMS Parsing',
    description: 'We read your bank SMS to automatically track your transactions.',
    icon: '💬',
  },
  {
    id: 'manual',
    title: 'Manual Expenses',
    description: 'Add expenses manually for better tracking and categorization.',
    icon: '✏️',
  },
  {
    id: 'insights',
    title: 'Insights',
    description: 'Get monthly summaries and spending insights with detailed charts.',
    icon: '📊',
  },
];

interface OnboardingScreenProps {
  onComplete?: () => void;
  navigation?: any;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete, navigation }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const store = useExpenseStore();

  const handleNext = async () => {
    if (currentStep === ONBOARDING_STEPS.length - 1) {
      // Last step - request SMS permissions
      await requestSMSPermissions();
      store.completeOnboarding();
      if (onComplete) {
        onComplete();
      }
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    store.completeOnboarding();
    if (onComplete) {
      onComplete();
    }
  };

  const requestSMSPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_SMS,
          {
            title: 'SMS Permission',
            message: 'Smart Expense Tracker needs access to your SMS messages to parse bank transactions.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          store.setSMSPermissionGranted(true);
        }
      } catch (err) {
        console.error('Permission error:', err);
      }
    }
  };

  const step = ONBOARDING_STEPS[currentStep];
  const progress = ((currentStep + 1) / ONBOARDING_STEPS.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>

        {/* Step Content */}
        <View style={styles.content}>
          <Text style={styles.icon}>{step.icon}</Text>
          <Text style={styles.title}>{step.title}</Text>
          <Text style={styles.description}>{step.description}</Text>
        </View>

        {/* Steps Indicator */}
        <View style={styles.stepsIndicator}>
          {ONBOARDING_STEPS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index <= currentStep && styles.activeDot,
              ]}
            />
          ))}
        </View>
      </ScrollView>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        {currentStep < ONBOARDING_STEPS.length - 1 && (
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentStep === ONBOARDING_STEPS.length - 1
              ? 'Get Started'
              : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  progressContainer: {
    height: 4,
    backgroundColor: Colors.gray200,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.primary,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  icon: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.gray900,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.gray600,
    textAlign: 'center',
    lineHeight: 24,
  },
  stepsIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gray300,
  },
  activeDot: {
    backgroundColor: Colors.primary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
  },
  skipButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
  },
  skipText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.gray600,
  },
  nextButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  nextText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.white,
  },
});
