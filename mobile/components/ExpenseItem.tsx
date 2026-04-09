import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, shadows } from '../lib/theme';

interface ExpenseItemProps {
  title: string;
  subtitle: string;
  amount: number;
  iconName: keyof typeof Ionicons.glyphMap;
  time?: string;
}

export function ExpenseItem({ title, subtitle, amount, iconName, time }: ExpenseItemProps) {
  const isExpense = amount < 0;
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name={iconName} size={24} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}{time ? ` • ${time}` : ''}</Text>
      </View>
      <Text style={[styles.amount, !isExpense && styles.income]}>
        {isExpense ? '-' : '+'}${Math.abs(amount).toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 16,
    ...shadows.ambient,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontFamily: fonts.bodySemiBold,
    color: colors.onSurface,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: fonts.body,
    color: colors.secondary,
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontFamily: fonts.headline,
    color: colors.onSurface,
  },
  income: {
    color: colors.primary,
  },
});
