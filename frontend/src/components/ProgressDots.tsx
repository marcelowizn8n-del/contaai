import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

interface ProgressDotsProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressDots({ currentStep, totalSteps }: ProgressDotsProps) {
  return (
    <View testID="progress-dots" style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <View
          key={i}
          testID={`progress-dot-${i + 1}`}
          style={[
            styles.dot,
            i + 1 <= currentStep ? styles.dotActive : styles.dotInactive,
            i + 1 === currentStep && styles.dotCurrent,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 10,
    borderRadius: 5,
  },
  dotActive: {
    backgroundColor: COLORS.secondary,
  },
  dotInactive: {
    backgroundColor: COLORS.cardBg,
    width: 10,
  },
  dotCurrent: {
    width: 28,
  },
});
