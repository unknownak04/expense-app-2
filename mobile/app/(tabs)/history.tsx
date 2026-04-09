import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { TopBar } from '../../components/TopBar';
import { ExpenseItem } from '../../components/ExpenseItem';
import { colors, fonts } from '../../lib/theme';
import { Transaction } from '../../lib/types';

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'Dining Out': 'restaurant-outline',
  'Transport': 'car-outline',
  'Shopping': 'bag-outline',
  'Utilities': 'flash-outline',
  'Health': 'heart-outline',
  'default': 'receipt-outline',
};

function groupByDate(transactions: Transaction[]) {
  const groups: Record<string, Transaction[]> = {};
  transactions.forEach((t) => {
    const d = new Date(t.date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    let label: string;
    if (d.toDateString() === today.toDateString()) label = 'Today';
    else if (d.toDateString() === yesterday.toDateString()) label = 'Yesterday';
    else label = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

    if (!groups[label]) groups[label] = [];
    groups[label].push(t);
  });
  return groups;
}

export default function HistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(q, (snap) => {
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction)));
    });
  }, []);

  const filtered = transactions.filter(t =>
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = groupByDate(filtered);

  return (
    <View style={styles.root}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchWrap}>
          <Ionicons name="search-outline" size={20} color={colors.outline} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search transactions..."
            placeholderTextColor={colors.outline}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          <View style={styles.chips}>
            {['All Time', 'Tags', 'Date Range', 'Category'].map((chip, i) => (
              <TouchableOpacity
                key={chip}
                style={[styles.chip, i === 0 && styles.chipActive]}
              >
                <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{chip}</Text>
                {i === 0 && <Ionicons name="chevron-down" size={14} color={colors.onPrimary} />}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Grouped transactions */}
        {Object.keys(grouped).length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No transactions found</Text>
            <Text style={styles.emptySubtitle}>Start by adding your first expense!</Text>
          </View>
        ) : (
          Object.entries(grouped).map(([date, txns]) => (
            <View key={date} style={styles.group}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle}>{date}</Text>
                <View style={styles.groupLine} />
              </View>
              <View style={styles.list}>
                {txns.map((t) => (
                  <ExpenseItem
                    key={t.id}
                    title={t.description}
                    subtitle={t.category}
                    amount={t.type === 'expense' ? -t.amount : t.amount}
                    iconName={CATEGORY_ICONS[t.category] ?? CATEGORY_ICONS.default}
                    time={new Date(t.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  />
                ))}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 20 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 15,
    fontFamily: fonts.body,
    color: colors.onSurface,
  },
  chipsScroll: { flexGrow: 0 },
  chips: { flexDirection: 'row', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 12, fontFamily: fonts.bodyMedium, color: colors.onSecondaryContainer },
  chipTextActive: { color: colors.onPrimary },
  group: { gap: 12 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  groupTitle: { fontSize: 18, fontFamily: fonts.headline, color: colors.onSurface },
  groupLine: { flex: 1, height: 2, backgroundColor: colors.surfaceContainerHighest, opacity: 0.4, borderRadius: 2 },
  list: { gap: 12 },
  empty: { alignItems: 'center', paddingVertical: 80, opacity: 0.5 },
  emptyTitle: { fontSize: 18, fontFamily: fonts.headline, color: colors.onSurface },
  emptySubtitle: { fontSize: 14, fontFamily: fonts.body, color: colors.secondary, marginTop: 4 },
});
