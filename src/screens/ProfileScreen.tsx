import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';

// ═══════════════════════════════════════════════════════════════════════
// MENU ITEMS
// ═══════════════════════════════════════════════════════════════════════

const MENU_ITEMS = [
  { id: 'saved', icon: 'heart-outline', label: 'Saved Homes', screen: 'Saved' },
  { id: 'searches', icon: 'search-outline', label: 'Saved Searches', screen: null },
  { id: 'tours', icon: 'calendar-outline', label: 'Scheduled Tours', screen: null },
  { id: 'valuation', icon: 'trending-up-outline', label: 'Home Valuation', screen: 'HomeValuation' },
  { id: 'notifications', icon: 'notifications-outline', label: 'Notifications', screen: null },
  { id: 'settings', icon: 'settings-outline', label: 'Settings', screen: null },
];

// ═══════════════════════════════════════════════════════════════════════
// STAT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════

const StatCard = ({ value, label }: { value: number; label: string }) => (
  <View style={styles.statCard}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

// ═══════════════════════════════════════════════════════════════════════
// MENU ITEM COMPONENT
// ═══════════════════════════════════════════════════════════════════════

const MenuItem = ({ 
  icon, 
  label, 
  onPress, 
  isLast,
  isLogout 
}: { 
  icon: string; 
  label: string; 
  onPress: () => void;
  isLast?: boolean;
  isLogout?: boolean;
}) => (
  <TouchableOpacity 
    style={[styles.menuItem, isLast && styles.menuItemLast]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Ionicons 
      name={icon as any} 
      size={24} 
      color={isLogout ? COLORS.ERROR_RED : COLORS.CHAMPAGNE_GOLD} 
    />
    <Text style={[styles.menuLabel, isLogout && styles.menuLabelLogout]}>
      {label}
    </Text>
    {!isLogout && (
      <Ionicons name="chevron-forward" size={20} color={COLORS.MEDIUM_GRAY} />
    )}
  </TouchableOpacity>
);

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════

export default function ProfileScreen() {
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.WARM_CREAM} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* HEADER */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Profile</Text>
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* USER CARD */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.userCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200' }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>John Anderson</Text>
          <Text style={styles.userEmail}>john.anderson@email.com</Text>
          
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* STATS ROW */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.statsRow}>
          <StatCard value={5} label="Saved" />
          <StatCard value={2} label="Tours" />
          <StatCard value={24} label="Viewed" />
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* MENU LIST */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <MenuItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              onPress={() => item.screen && navigation.navigate(item.screen)}
              isLast={index === MENU_ITEMS.length - 1}
            />
          ))}
        </View>

        {/* Logout Button */}
        <View style={styles.logoutCard}>
          <MenuItem
            icon="log-out-outline"
            label="Log Out"
            onPress={handleLogout}
            isLast
            isLogout
          />
        </View>
      </ScrollView>

      {/* NO TAB BAR - Handled by App.tsx navigation */}
    </SafeAreaView>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════════════

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WARM_CREAM,
  },
  scrollContent: {
    paddingBottom: 100,
  },

  // Header
  header: {
    paddingTop: 20,
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.MD,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.DEEP_CHARCOAL,
  },

  // User Card
  userCard: {
    backgroundColor: COLORS.PURE_WHITE,
    marginHorizontal: SPACING.LG,
    padding: SPACING.LG,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: SPACING.MD,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: COLORS.SOFT_TAUPE,
    marginBottom: SPACING.MD,
  },
  editButton: {
    paddingVertical: SPACING.SM,
    paddingHorizontal: SPACING.LG,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.CHAMPAGNE_GOLD,
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.CHAMPAGNE_GOLD,
  },

  // Stats Row
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.LG,
    marginTop: SPACING.MD,
    gap: SPACING.SM,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.PURE_WHITE,
    padding: SPACING.MD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.CHAMPAGNE_GOLD,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.SOFT_TAUPE,
    marginTop: 4,
  },

  // Menu
  menuCard: {
    backgroundColor: COLORS.PURE_WHITE,
    marginHorizontal: SPACING.LG,
    marginTop: SPACING.LG,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    overflow: 'hidden',
  },
  logoutCard: {
    backgroundColor: COLORS.PURE_WHITE,
    marginHorizontal: SPACING.LG,
    marginTop: SPACING.MD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.LIGHT_GRAY,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuLabel: {
    flex: 1,
    fontSize: 17,
    color: COLORS.DEEP_CHARCOAL,
    marginLeft: SPACING.MD,
  },
  menuLabelLogout: {
    color: COLORS.ERROR_RED,
  },
});
