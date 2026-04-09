import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, shadows } from '../lib/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'low' | 'lowest' | 'high';
  style?: ViewStyle;
}

export function Card({ children, variant = 'low', style }: CardProps) {
  const bg = {
    low: colors.surfaceContainerLow,
    lowest: colors.surfaceContainerLowest,
    high: colors.surfaceContainerHigh,
  }[variant];

  return (
    <View style={[styles.card, { backgroundColor: bg }, variant === 'lowest' && shadows.ambient, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
  },
});
