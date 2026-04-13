import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS } from '../constants/theme';

interface TransitionButtonProps {
  text: string;
  onPress: (text: string) => void;
  testID?: string;
}

export default function TransitionButton({ text, onPress, testID }: TransitionButtonProps) {
  return (
    <TouchableOpacity
      testID={testID}
      onPress={() => onPress(text)}
      activeOpacity={0.7}
      style={styles.pill}
    >
      <Text style={styles.pillText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.pill,
    marginRight: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: COLORS.secondaryDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  pillText: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textMain,
  },
});
