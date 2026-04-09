import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
  StyleSheet, Alert, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection, query, where, onSnapshot,
  addDoc, deleteDoc, doc, serverTimestamp,
} from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { TopBar } from '../../components/TopBar';
import { colors, fonts, shadows } from '../../lib/theme';
import { Tag } from '../../lib/types';

const TAG_TYPE_COLORS: Record<string, string> = {
  fixed: colors.primaryContainer,
  growth: colors.tertiary,
  lifestyle: colors.error,
  essentials: colors.secondary,
};

const TAG_TYPE_BG: Record<string, string> = {
  fixed: colors.secondaryContainer,
  growth: colors.tertiaryFixed,
  lifestyle: colors.errorContainer,
  essentials: colors.surfaceContainerHigh,
};

export default function TagsScreen() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagType, setNewTagType] = useState<Tag['type']>('essentials');

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'tags'), where('userId', '==', auth.currentUser.uid));
    return onSnapshot(q, (snap) => {
      setTags(snap.docs.map(d => ({ id: d.id, ...d.data() } as Tag)));
    });
  }, []);

  const filtered = tags.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = async () => {
    if (!newTagName.trim() || !auth.currentUser) return;
    await addDoc(collection(db, 'tags'), {
      name: newTagName.trim(),
      type: newTagType,
      color: TAG_TYPE_COLORS[newTagType],
      userId: auth.currentUser.uid,
      createdAt: serverTimestamp(),
    });
    setNewTagName('');
    setModalVisible(false);
  };

  const handleDelete = (tag: Tag) => {
    Alert.alert('Delete Tag', `Remove "${tag.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteDoc(doc(db, 'tags', tag.id)) },
    ]);
  };

  // Placeholder tags if none exist
  const displayTags = filtered.length > 0 ? filtered : [
    { id: '1', name: 'Housing', type: 'fixed', color: colors.primaryContainer, userId: '' },
    { id: '2', name: 'Investments', type: 'growth', color: colors.tertiary, userId: '' },
    { id: '3', name: 'Dining Out', type: 'lifestyle', color: colors.error, userId: '' },
    { id: '4', name: 'Groceries', type: 'essentials', color: colors.secondary, userId: '' },
  ] as Tag[];

  return (
    <View style={styles.root}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Tags</Text>
          <Text style={styles.pageSubtitle}>Organize your sanctuary with custom labels and smart categories.</Text>
        </View>

        {/* Search + Create */}
        <View style={styles.actionBar}>
          <View style={styles.searchWrap}>
            <Ionicons name="search-outline" size={18} color={colors.secondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search tags..."
              placeholderTextColor={colors.outline}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.createBtn} onPress={() => setModalVisible(true)}>
            <Ionicons name="add" size={20} color={colors.onPrimary} />
            <Text style={styles.createBtnText}>Create</Text>
          </TouchableOpacity>
        </View>

        {/* Tag list */}
        <View style={styles.list}>
          {displayTags.map((tag) => (
            <View key={tag.id} style={[styles.tagRow, shadows.ambient]}>
              <View style={[styles.tagAccent, { backgroundColor: TAG_TYPE_COLORS[tag.type] ?? colors.primary }]} />
              <View style={styles.tagInfo}>
                <Text style={styles.tagName}>{tag.name}</Text>
                <View style={styles.tagMeta}>
                  <View style={[styles.typeBadge, { backgroundColor: TAG_TYPE_BG[tag.type] ?? colors.secondaryContainer }]}>
                    <Text style={styles.typeBadgeText}>{tag.type.toUpperCase()}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.tagActions}>
                <TouchableOpacity style={styles.actionBtn}>
                  <Ionicons name="pencil-outline" size={20} color={colors.secondary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleDelete(tag)}>
                  <Ionicons name="trash-outline" size={20} color={colors.secondary} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Bento insights */}
        <View style={styles.bentoRow}>
          <View style={[styles.bentoCard, { backgroundColor: colors.primary }]}>
            <Text style={styles.bentoTitle}>Untagged Flow</Text>
            <Text style={styles.bentoBody}>You have 14 untagged transactions this week.</Text>
            <TouchableOpacity style={styles.bentoBtn}>
              <Text style={styles.bentoBtnText}>Auto-tag now</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.bentoCard, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={[styles.bentoTitle, { color: colors.onSurface }]}>Most Active</Text>
            <Text style={[styles.bentoBody, { color: colors.secondary }]}>Dining Out is your most frequent tag.</Text>
            <View style={styles.miniBar}>
              <View style={[styles.miniBarFill, { flex: 6, backgroundColor: colors.error }]} />
              <View style={[styles.miniBarFill, { flex: 2.5, backgroundColor: colors.primary }]} />
              <View style={[styles.miniBarFill, { flex: 1.5, backgroundColor: colors.tertiary }]} />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Create Tag Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Create Tag</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Tag name"
              placeholderTextColor={colors.outline}
              value={newTagName}
              onChangeText={setNewTagName}
              autoFocus
            />
            <Text style={styles.modalLabel}>Type</Text>
            <View style={styles.typeRow}>
              {(['fixed', 'growth', 'lifestyle', 'essentials'] as Tag['type'][]).map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setNewTagType(t)}
                  style={[styles.typeChip, newTagType === t && styles.typeChipActive]}
                >
                  <Text style={[styles.typeChipText, newTagType === t && styles.typeChipTextActive]}>
                    {t}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleCreate}>
                <Text style={styles.saveText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 20 },
  header: { gap: 4, marginTop: 8 },
  pageTitle: { fontSize: 28, fontFamily: fonts.headlineExtraBold, color: colors.onSurface, letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 14, fontFamily: fonts.body, color: colors.secondary },
  actionBar: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  searchWrap: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow, borderRadius: 16, paddingHorizontal: 12,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 14, fontFamily: fonts.body, color: colors.onSurface },
  createBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 12,
    borderRadius: 9999, ...shadows.fab,
  },
  createBtnText: { fontSize: 14, fontFamily: fonts.headline, color: colors.onPrimary },
  list: { gap: 12 },
  tagRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest, borderRadius: 16, padding: 16, gap: 12,
  },
  tagAccent: { width: 4, height: 40, borderRadius: 9999 },
  tagInfo: { flex: 1, gap: 6 },
  tagName: { fontSize: 16, fontFamily: fonts.headline, color: colors.onSurface },
  tagMeta: { flexDirection: 'row', gap: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  typeBadgeText: { fontSize: 9, fontFamily: fonts.bodySemiBold, letterSpacing: 1 },
  tagActions: { flexDirection: 'row', gap: 4 },
  actionBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  bentoRow: { flexDirection: 'row', gap: 12 },
  bentoCard: { flex: 1, borderRadius: 16, padding: 16, gap: 8 },
  bentoTitle: { fontSize: 15, fontFamily: fonts.headline, color: colors.onPrimary },
  bentoBody: { fontSize: 12, fontFamily: fonts.body, color: colors.onPrimary, opacity: 0.85, lineHeight: 18 },
  bentoBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12,
    paddingVertical: 6, borderRadius: 9999, alignSelf: 'flex-start', marginTop: 4,
  },
  bentoBtnText: { fontSize: 12, fontFamily: fonts.bodySemiBold, color: colors.onPrimary },
  miniBar: { flexDirection: 'row', height: 6, borderRadius: 3, overflow: 'hidden', marginTop: 8, gap: 2 },
  miniBarFill: { height: '100%', borderRadius: 3 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: colors.surfaceContainerLowest, borderTopLeftRadius: 24,
    borderTopRightRadius: 24, padding: 24, gap: 16,
  },
  modalTitle: { fontSize: 20, fontFamily: fonts.headline, color: colors.onSurface },
  modalInput: {
    backgroundColor: colors.surfaceContainerLow, borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 15,
    fontFamily: fonts.body, color: colors.onSurface,
  },
  modalLabel: { fontSize: 12, fontFamily: fonts.bodySemiBold, color: colors.secondary },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeChip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9999,
    backgroundColor: colors.secondaryContainer,
  },
  typeChipActive: { backgroundColor: colors.primary },
  typeChipText: { fontSize: 12, fontFamily: fonts.bodyMedium, color: colors.onSecondaryContainer },
  typeChipTextActive: { color: colors.onPrimary },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 4 },
  cancelBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLow, alignItems: 'center',
  },
  cancelText: { fontSize: 15, fontFamily: fonts.bodySemiBold, color: colors.secondary },
  saveBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 9999,
    backgroundColor: colors.primary, alignItems: 'center',
  },
  saveText: { fontSize: 15, fontFamily: fonts.bodySemiBold, color: colors.onPrimary },
});
