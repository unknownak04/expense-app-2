import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { useAuth } from '../../lib/AuthContext';
import { TopBar } from '../../components/TopBar';
import { ExpenseItem } from '../../components/ExpenseItem';
import { colors, fonts, shadows } from '../../lib/theme';
import { Transaction } from '../../lib/types';
import { router } from 'expo-router';

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'Dining Out': 'restaurant-outline',
  'Transport': 'car-outline',
  'Shopping': 'bag-outline',
  'Utilities': 'flash-outline',
  'Health': 'heart-outline',
  'default': 'receipt-outline',
};

const WEEK_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const WEEK_HEIGHTS = [40, 65, 35, 90, 55, 45, 75];

export default function HomeScreen() {
  const { profile } = useAuth();
  const [recent, setRecent] = useState<Transaction[]>([]);
  const [monthTotal, setMonthTotal] = useState(0);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc'),
      limit(5)
    );
    return onSnapshot(q, (snap) => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction));
      setRecent(docs);
      const total = docs.reduce((sum, t) => t.type === 'expense' ? sum + t.amount : sum, 0);
      setMonthTotal(total);
    });
  }, []);

  return (
    <View style={styles.root}>
      <TopBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Hero */}
        <View style={styles.section}>
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceAmount}>
              ${(profile?.totalBalance ?? 12450.80).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>+2.4%</Text>
            </View>
          </View>
        </View>

        {/* Bento Grid */}
        <View style={styles.bentoGrid}>
          {/* Main card */}
          <View style={[styles.bentoMain, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={styles.bentoLabel}>This month</Text>
            <Text style={styles.bentoAmount}>
              ${monthTotal > 0 ? monthTotal.toFixed(2) : '3,842.00'}
            </Text>
            <LinearGradient
              colors={[colors.primary, colors.primaryContainer]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.trackedBadge}
            >
              <Ionicons name="trending-up" size={16} color={colors.onPrimary} />
              <Text style={styles.trackedText}>Tracked</Text>
            </LinearGradient>
          </View>

          {/* Small cards */}
          <View style={[styles.bentoSmall, shadows.ambient]}>
            <Text style={styles.bentoLabel}>Today</Text>
            <Text style={styles.bentoSmallAmount}>$42.50</Text>
          </View>
          <View style={[styles.bentoSmall, shadows.ambient]}>
            <Text style={styles.bentoLabel}>This week</Text>
            <Text style={styles.bentoSmallAmount}>$892.15</Text>
          </View>
        </View>

        {/* Weekly Trend */}
        <View style={[styles.chartCard, { backgroundColor: colors.surfaceContainerLow }]}>
          <View style={styles.chartHeader}>
            <Text style={styles.sectionTitle}>Weekly Trend</Text>
            <View style={styles.chartBadge}>
              <Text style={styles.chartBadgeText}>Last 7 days</Text>
            </View>
          </View>
          <View style={styles.bars}>
            {WEEK_HEIGHTS.map((h, i) => (
              <View key={i} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: (h / 100) * 100,
                      backgroundColor: i === 3 ? colors.primary : colors.secondaryContainer,
                    },
                  ]}
                />
                <Text style={[styles.barLabel, i === 3 && { color: colors.primary, fontFamily: fonts.headline }]}>
                  {WEEK_DAYS[i]}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Top Tags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Tags</Text>
          <View style={styles.tagsRow}>
            {['Food', 'Travel', 'Shopping', 'Entertainment'].map((tag) => (
              <View key={tag} style={styles.tagChip}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Expenses */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Recent Expenses</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.list}>
            {recent.length > 0 ? recent.map((t) => (
              <ExpenseItem
                key={t.id}
                title={t.description}
                subtitle={t.category}
                amount={t.type === 'expense' ? -t.amount : t.amount}
                iconName={CATEGORY_ICONS[t.category] ?? CATEGORY_ICONS.default}
                time={new Date(t.date).toLocaleDateString()}
              />
            )) : (
              // Placeholder items
              [
                { title: 'Artisan Roast Coffee', subtitle: 'Food & Drinks', amount: -6.50, icon: 'cafe-outline' as const, time: '2h ago' },
                { title: 'Transit Pass Reload', subtitle: 'Travel', amount: -35.00, icon: 'train-outline' as const, time: '5h ago' },
                { title: 'Whole Foods Market', subtitle: 'Groceries', amount: -112.40, icon: 'cart-outline' as const, time: 'Yesterday' },
              ].map((item, i) => (
                <ExpenseItem key={i} title={item.title} subtitle={item.subtitle} amount={item.amount} iconName={item.icon} time={item.time} />
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => router.push('/add-expense')}
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryContainer]}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={32} color={colors.onPrimary} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 24 },
  section: { gap: 12 },
  balanceLabel: {
    fontSize: 11,
    fontFamily: fonts.bodySemiBold,
    color: colors.secondary,
    letterSpacing: 1.5,
    opacity: 0.7,
  },
  balanceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  balanceAmount: {
    fontSize: 36,
    fontFamily: fonts.headlineExtraBold,
    color: colors.primary,
    letterSpacing: -1,
  },
  badge: {
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  badgeText: { fontSize: 12, fontFamily: fonts.bodyMedium, color: colors.onSecondaryContainer },
  bentoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  bentoMain: {
    width: '100%',
    borderRadius: 16,
    padding: 20,
    minHeight: 140,
    justifyContent: 'space-between',
  },
  bentoLabel: { fontSize: 13, fontFamily: fonts.bodyMedium, color: colors.secondary },
  bentoAmount: {
    fontSize: 28,
    fontFamily: fonts.headlineExtraBold,
    color: colors.onSurface,
    marginTop: 4,
  },
  trackedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  trackedText: { fontSize: 13, fontFamily: fonts.headline, color: colors.onPrimary },
  bentoSmall: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 16,
  },
  bentoSmallAmount: {
    fontSize: 20,
    fontFamily: fonts.headline,
    color: colors.onSurface,
    marginTop: 4,
  },
  chartCard: { borderRadius: 16, padding: 20 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontFamily: fonts.headline, color: colors.onSurface, letterSpacing: -0.3 },
  chartBadge: {
    backgroundColor: colors.surfaceContainerHigh,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  chartBadgeText: { fontSize: 10, fontFamily: fonts.bodyMedium, color: colors.secondary },
  bars: { flexDirection: 'row', alignItems: 'flex-end', height: 100, gap: 6 },
  barCol: { flex: 1, alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  barLabel: { fontSize: 9, fontFamily: fonts.bodyMedium, color: colors.secondary },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagChip: {
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  tagText: { fontSize: 13, fontFamily: fonts.bodyMedium, color: colors.onSecondaryContainer },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  viewAll: { fontSize: 12, fontFamily: fonts.bodySemiBold, color: colors.primary },
  list: { gap: 12 },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    ...shadows.fab,
  },
  fabGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
