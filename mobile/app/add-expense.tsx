import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { TopBar } from '../components/TopBar';
import { TagChip } from '../components/TagChip';
import { colors, fonts, shadows } from '../lib/theme';

const TAGS = [
  { name: 'Dining Out', icon: 'restaurant-outline' as const },
  { name: 'Transport', icon: 'car-outline' as const },
  { name: 'Shopping', icon: 'bag-outline' as const },
  { name: 'Utilities', icon: 'flash-outline' as const },
  { name: 'Health', icon: 'heart-outline' as const },
];

export default function AddExpenseScreen() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTag, setSelectedTag] = useState('Dining Out');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!amount || isSaving || !auth.currentUser) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'transactions'), {
        amount: parseFloat(amount),
        description: description || selectedTag,
        date,
        category: selectedTag,
        tags: [selectedTag],
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
        type: 'expense',
      });
      router.back();
    } catch (e) {
      console.error('Error saving:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TopBar showClose onClose={() => router.back()} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Amount input */}
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>EXPENSE AMOUNT</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor={colors.surfaceContainerHighest}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
              autoFocus
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>What was this for?</Text>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Add a short description..."
              placeholderTextColor={colors.outline}
              value={description}
              onChangeText={setDescription}
            />
          </View>
        </View>

        {/* Date */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Date</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.outline}
            />
          </View>
        </View>

        {/* Tags */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Tags</Text>
          <View style={styles.tagsWrap}>
            {TAGS.map((tag) => (
              <TagChip
                key={tag.name}
                label={tag.name}
                active={selectedTag === tag.name}
                onPress={() => setSelectedTag(tag.name)}
              />
            ))}
          </View>
        </View>

        {/* Receipt row */}
        <View style={styles.receiptRow}>
          <View style={styles.receiptLeft}>
            <View style={styles.receiptIcon}>
              <Ionicons name="receipt-outline" size={20} color={colors.tertiary} />
            </View>
            <View>
              <Text style={styles.receiptTitle}>Attach Receipt</Text>
              <Text style={styles.receiptSub}>Optional JPG or PDF</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Save button */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={handleSave}
          disabled={!amount || isSaving}
          activeOpacity={0.85}
          style={{ opacity: !amount || isSaving ? 0.5 : 1 }}
        >
          <LinearGradient
            colors={[colors.primary, colors.primaryContainer]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.saveBtn}
          >
            {isSaving
              ? <ActivityIndicator color={colors.onPrimary} />
              : <>
                  <Ionicons name="save-outline" size={22} color={colors.onPrimary} />
                  <Text style={styles.saveBtnText}>Save Transaction</Text>
                </>
            }
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 24 },
  amountSection: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  amountLabel: { fontSize: 11, fontFamily: fonts.bodySemiBold, color: colors.secondary, letterSpacing: 1.5 },
  amountRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  currencySymbol: { fontSize: 32, fontFamily: fonts.headline, color: colors.primary },
  amountInput: {
    fontSize: 52, fontFamily: fonts.headlineExtraBold,
    color: colors.onSurface, minWidth: 120, textAlign: 'center',
  },
  field: { gap: 8 },
  fieldLabel: { fontSize: 12, fontFamily: fonts.bodySemiBold, color: colors.secondary, marginLeft: 4 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow, borderRadius: 16,
    paddingHorizontal: 16, paddingVertical: 14,
  },
  input: { flex: 1, fontSize: 15, fontFamily: fonts.body, color: colors.onSurface },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  receiptRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLow, borderRadius: 16, padding: 16,
  },
  receiptLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  receiptIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.tertiaryFixed, alignItems: 'center', justifyContent: 'center',
  },
  receiptTitle: { fontSize: 14, fontFamily: fonts.bodySemiBold, color: colors.onSurface },
  receiptSub: { fontSize: 12, fontFamily: fonts.body, color: colors.secondary },
  cameraBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surfaceContainerLowest, alignItems: 'center', justifyContent: 'center',
    ...shadows.ambient,
  },
  footer: {
    paddingHorizontal: 24, paddingBottom: 40, paddingTop: 12,
    backgroundColor: colors.surface,
  },
  saveBtn: {
    height: 60, borderRadius: 9999, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 10,
    ...shadows.fab,
  },
  saveBtnText: { fontSize: 17, fontFamily: fonts.headline, color: colors.onPrimary },
});
