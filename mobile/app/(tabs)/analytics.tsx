import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { TopBar } from '../../components/TopBar';
import { colors, fonts, shadows } from '../../lib/theme';
import { Transaction } from '../../lib/types';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
const MOCK_HEIGHTS = [40, 65, 95, 55, 70, 82];
const CHART_H = 160;

export default function AnalyticsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalExpenses, setTotalExpenses] = useState(4280.50);
  const [period, setPeriod] = useState<'6M' | '1Y'>('6M');

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'transactions'), where('userId', '==', auth.currentUser.uid));
    return onSnapshot(q, (snap) => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction));
      setTransactions(docs);
      const total = docs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      if (total > 0) setTotalExpenses(total);
    });
  }, []);

  // Category breakdown from real data
  const categoryTotals: Record<string, number> = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <View style={styles.root}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroLabel}>TOTAL EXPENSES</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroAmount}>${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
            <View style={styles.errorBadge}>
              <Ionicons name="trending-up" size={12} color={colors.error} />
              <Text style={styles.errorBadgeText}>12%</Text>
            </View>
          </View>
          <Text style={styles.heroSub}>Compared to $3,821.00 last month</Text>
        </View>

        {/* Bar Chart */}
        <View style={[styles.chartCard, { backgroundColor: colors.surfaceContainerLow }]}>
          <View style={styles.chartHeader}>
            <Text style={styles.sectionTitle}>Monthly Spending</Text>
            <View style={styles.periodToggle}>
              {(['6M', '1Y'] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPeriod(p)}
                  style={[styles.periodBtn, period === p && styles.periodBtnActive]}
                >
                  <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.bars}>
            {MOCK_HEIGHTS.map((h, i) => (
              <View key={i} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: (h / 100) * CHART_H,
                      backgroundColor:
                        i === 2 ? colors.error + 'cc'
                        : i === 5 ? colors.primary
                        : colors.secondaryFixedDim + '66',
                    },
                  ]}
                />
                <Text style={[styles.barLabel, i === 5 && { color: colors.primary, fontFamily: fonts.headline }]}>
                  {MONTHS[i]}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Breakdown + Insight row */}
        <View style={styles.row}>
          {/* Donut placeholder */}
          <View style={[styles.donutCard, shadows.card]}>
            <Text style={styles.sectionTitle}>Tag Breakdown</Text>
            <View style={styles.donutPlaceholder}>
              <View style={styles.donutOuter}>
                <View style={styles.donutInner}>
                  <Text style={styles.donutLabel}>Housing</Text>
                  <Text style={styles.donutPct}>35%</Text>
                </View>
              </View>
            </View>
            <View style={styles.legend}>
              {(topCategories.length > 0 ? topCategories : [
                ['Housing', 1498],
                ['Entertainment', 842],
                ['Other', 1940],
              ] as [string, number][]).map(([cat, amt], i) => (
                <View key={cat} style={styles.legendRow}>
                  <View style={[styles.legendDot, { backgroundColor: [colors.primary, colors.tertiary, colors.secondaryFixed][i] }]} />
                  <Text style={styles.legendCat}>{cat}</Text>
                  <Text style={styles.legendAmt}>${Number(amt).toFixed(2)}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Insight cards */}
          <View style={styles.insightCol}>
            <LinearGradient colors={[colors.primary, colors.primaryContainer]} style={styles.insightCard}>
              <View style={styles.insightHeader}>
                <Ionicons name="bulb-outline" size={18} color={colors.tertiaryFixed} />
                <Text style={styles.insightBadge}>SMART INSIGHT</Text>
              </View>
              <Text style={styles.insightTitle}>Spike Detected</Text>
              <Text style={styles.insightBody}>Dining Out is 42% higher than your average this month.</Text>
            </LinearGradient>

            <View style={[styles.efficiencyCard, { backgroundColor: colors.surfaceContainerLow }]}>
              <Text style={styles.efficiencyTitle}>Efficiency</Text>
              {[
                { label: 'Savings Ratio', pct: 22, color: colors.primary },
                { label: 'Budget Adherence', pct: 88, color: colors.tertiary },
              ].map((item) => (
                <View key={item.label} style={styles.progressRow}>
                  <View style={styles.progressLabels}>
                    <Text style={styles.progressLabel}>{item.label}</Text>
                    <Text style={[styles.progressPct, { color: item.color }]}>{item.pct}%</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${item.pct}%` as any, backgroundColor: item.color }]} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 24 },
  hero: { gap: 4, marginTop: 8 },
  heroLabel: { fontSize: 11, fontFamily: fonts.bodySemiBold, color: colors.secondary, letterSpacing: 1.5 },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 12 },
  heroAmount: { fontSize: 40, fontFamily: fonts.headlineExtraBold, color: colors.primary, letterSpacing: -1 },
  errorBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    backgroundColor: colors.errorContainer, paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 9999, marginBottom: 4,
  },
  errorBadgeText: { fontSize: 11, fontFamily: fonts.bodySemiBold, color: colors.error },
  heroSub: { fontSize: 13, fontFamily: fonts.body, color: colors.secondary },
  chartCard: { borderRadius: 16, padding: 20 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontFamily: fonts.headline, color: colors.onSurface, letterSpacing: -0.3 },
  periodToggle: {
    flexDirection: 'row', backgroundColor: colors.secondaryContainer,
    borderRadius: 9999, padding: 4,
  },
  periodBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 9999 },
  periodBtnActive: { backgroundColor: colors.primary },
  periodText: { fontSize: 11, fontFamily: fonts.bodySemiBold, color: colors.onSecondaryContainer },
  periodTextActive: { color: colors.onPrimary },
  bars: { flexDirection: 'row', alignItems: 'flex-end', height: CHART_H, gap: 6 },
  barCol: { flex: 1, alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  barLabel: { fontSize: 9, fontFamily: fonts.bodyMedium, color: colors.secondary },
  row: { flexDirection: 'row', gap: 16 },
  donutCard: {
    flex: 1, backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16, padding: 16, gap: 12,
  },
  donutPlaceholder: { alignItems: 'center', paddingVertical: 12 },
  donutOuter: {
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 16, borderColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  donutInner: { alignItems: 'center' },
  donutLabel: { fontSize: 10, fontFamily: fonts.body, color: colors.secondary },
  donutPct: { fontSize: 16, fontFamily: fonts.headline, color: colors.onSurface },
  legend: { gap: 8 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendCat: { flex: 1, fontSize: 12, fontFamily: fonts.body, color: colors.onSurfaceVariant },
  legendAmt: { fontSize: 12, fontFamily: fonts.bodySemiBold, color: colors.onSurface },
  insightCol: { flex: 1, gap: 12 },
  insightCard: { borderRadius: 16, padding: 16, gap: 6 },
  insightHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  insightBadge: { fontSize: 9, fontFamily: fonts.bodySemiBold, color: colors.tertiaryFixed, letterSpacing: 1 },
  insightTitle: { fontSize: 16, fontFamily: fonts.headline, color: colors.onPrimary },
  insightBody: { fontSize: 12, fontFamily: fonts.body, color: colors.onPrimary, opacity: 0.9, lineHeight: 18 },
  efficiencyCard: { borderRadius: 16, padding: 16, gap: 12 },
  efficiencyTitle: { fontSize: 15, fontFamily: fonts.headline, color: colors.onSurface },
  progressRow: { gap: 4 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: 11, fontFamily: fonts.bodySemiBold, color: colors.secondary },
  progressPct: { fontSize: 11, fontFamily: fonts.bodySemiBold },
  progressTrack: { height: 6, backgroundColor: colors.outlineVariant + '4d', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
});
