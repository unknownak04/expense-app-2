import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../../lib/theme';
import { Platform, View } from 'react-native';

type IoniconName = keyof typeof Ionicons.glyphMap;

const TABS: { name: string; label: string; icon: IoniconName; activeIcon: IoniconName }[] = [
  { name: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { name: 'history', label: 'History', icon: 'time-outline', activeIcon: 'time' },
  { name: 'analytics', label: 'Analytics', icon: 'bar-chart-outline', activeIcon: 'bar-chart' },
  { name: 'tags', label: 'Tags', icon: 'pricetag-outline', activeIcon: 'pricetag' },
];

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'rgba(255,255,255,0.85)',
          borderTopWidth: 0,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          height: Platform.OS === 'ios' ? 88 : 72,
          paddingBottom: Platform.OS === 'ios' ? 24 : 12,
          paddingTop: 12,
          shadowColor: '#191c1e',
          shadowOffset: { width: 0, height: -12 },
          shadowOpacity: 0.06,
          shadowRadius: 32,
          elevation: 16,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondary,
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: fonts.bodyMedium,
          marginTop: 2,
        },
        tabBarItemStyle: {
          borderRadius: 9999,
        },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.label,
            tabBarIcon: ({ focused, color }) => (
              <View
                style={
                  focused
                    ? {
                        backgroundColor: colors.secondaryContainer,
                        borderRadius: 9999,
                        paddingHorizontal: 16,
                        paddingVertical: 4,
                      }
                    : undefined
                }
              >
                <Ionicons
                  name={focused ? tab.activeIcon : tab.icon}
                  size={24}
                  color={color}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
