import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';
import PropertyCard, { Property } from '../components/PropertyCard';

// ═══════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const SAVED_PROPERTIES: Property[] = [
  {
    id: '2',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'],
    price: 8900000,
    address: '456 Palm Drive',
    city: 'Bel Air',
    state: 'California',
    beds: 7,
    baths: 9,
    sqft: 12000,
    saved: true,
  },
  {
    id: '5',
    images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200'],
    price: 6800000,
    address: '555 Wilshire Estate',
    city: 'Pacific Palisades',
    state: 'California',
    beds: 6,
    baths: 7,
    sqft: 7200,
    saved: true,
  },
];

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════

export default function SavedPropertiesScreen() {
  const navigation = useNavigation<any>();
  const [properties, setProperties] = useState<Property[]>(SAVED_PROPERTIES);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  }, []);

  const handleToggleSave = useCallback((propertyId: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== propertyId));
  }, []);

  const handlePropertyPress = useCallback((property: Property) => {
    navigation.navigate('PropertyDetails', { propertyId: property.id });
  }, [navigation]);

  const renderProperty = useCallback(
    ({ item }: { item: Property }) => (
      <PropertyCard
        property={item}
        onPress={() => handlePropertyPress(item)}
        onToggleSave={() => handleToggleSave(item.id)}
      />
    ),
    [handlePropertyPress, handleToggleSave]
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="heart-outline" size={64} color={COLORS.LIGHT_GRAY} />
      <Text style={styles.emptyTitle}>No saved homes</Text>
      <Text style={styles.emptySubtitle}>
        Properties you save will appear here
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.WARM_CREAM} />
      
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* HEADER */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Saved Homes</Text>
        <Text style={styles.subtitle}>{properties.length} homes</Text>
      </View>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* PROPERTY LIST */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <FlatList
        data={properties}
        renderItem={renderProperty}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.CHAMPAGNE_GOLD}
            colors={[COLORS.CHAMPAGNE_GOLD]}
          />
        }
        ListEmptyComponent={renderEmpty}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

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

  // Header
  header: {
    paddingTop: 20,
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.LG,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.DEEP_CHARCOAL,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.SOFT_TAUPE,
    marginTop: 4,
  },

  // List
  listContent: {
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.LG,
    flexGrow: 1,
  },
  separator: {
    height: SPACING.LG,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
    marginTop: SPACING.MD,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.SOFT_TAUPE,
    marginTop: SPACING.XS,
    textAlign: 'center',
  },
});
