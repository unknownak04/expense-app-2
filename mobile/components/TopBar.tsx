import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../lib/theme';
import { useAuth } from '../lib/AuthContext';

interface TopBarProps {
  onClose?: () => void;
  showClose?: boolean;
}

export function TopBar({ onClose, showClose }: TopBarProps) {
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.left}>
        {showClose ? (
          <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
            <Ionicons name="close" size={24} color={colors.secondary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.avatar}>
            {profile?.photoURL ? (
              <Image source={{ uri: profile.photoURL }} style={styles.avatarImg} />
            ) : (
              <View style={[styles.avatarImg, { backgroundColor: colors.secondaryContainer }]} />
            )}
          </View>
        )}
        <Text style={styles.title}>Financial Sanctuary</Text>
      </View>
      <TouchableOpacity style={styles.iconBtn}>
        <Ionicons name="settings-outline" size={22} color={colors.secondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 12,
    backgroundColor: colors.surface,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerHigh,
  },
  avatarImg: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 18,
    fontFamily: fonts.headline,
    color: colors.onSurface,
    letterSpacing: -0.4,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
});
