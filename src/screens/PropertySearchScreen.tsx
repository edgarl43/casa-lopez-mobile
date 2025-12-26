import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';
import PropertyCard, { Property } from '../components/PropertyCard';

// ═══════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200'],
    price: 5250000,
    address: '1247 Sunset Boulevard',
    city: 'Beverly Hills',
    state: 'California',
    beds: 6,
    baths: 7,
    sqft: 8500,
    saved: false,
  },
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
    id: '3',
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'],
    price: 12500000,
    address: '789 Mulholland Drive',
    city: 'Hollywood Hills',
    state: 'California',
    beds: 8,
    baths: 10,
    sqft: 15000,
    saved: false,
  },
  {
    id: '4',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'],
    price: 3750000,
    address: '321 Ocean View Terrace',
    city: 'Malibu',
    state: 'California',
    beds: 5,
    baths: 5,
    sqft: 4800,
    saved: false,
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

export default function PropertySearchScreen() {
  const navigation = useNavigation<any>();
  
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Initial fetch
  useEffect(() => {
    fetchProperties(true);
  }, []);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== '') {
        fetchProperties(true);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchProperties = async (reset = false) => {
    if (reset) setIsLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3000/api/properties?search=${encodeURIComponent(searchQuery)}`
      );
      const data = await response.json();
      setProperties(data.properties || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setProperties(MOCK_PROPERTIES);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  };

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchProperties(true);
  }, [searchQuery]);

  const handleToggleSave = useCallback(async (propertyId: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === propertyId ? { ...p, saved: !p.saved } : p))
    );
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

  const renderEmpty = () => {
    if (isLoading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="search-outline" size={64} color={COLORS.LIGHT_GRAY} />
        <Text style={styles.emptyTitle}>No properties found</Text>
        <Text style={styles.emptySubtitle}>Try adjusting your search criteria</Text>
      </View>
    );
  };

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={COLORS.CHAMPAGNE_GOLD} />
      </View>
    );
  };

  const renderSkeleton = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2].map((i) => (
        <View key={i} style={styles.skeletonCard}>
          <View style={styles.skeletonImage} />
          <View style={styles.skeletonContent}>
            <View style={[styles.skeletonLine, { width: '40%' }]} />
            <View style={[styles.skeletonLine, { width: '70%', marginTop: 12 }]} />
            <View style={[styles.skeletonLine, { width: '50%', marginTop: 8 }]} />
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.WARM_CREAM} />
      
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* HEADER */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.wordmark}>Casa Lopez</Text>
          <View style={styles.underline} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={COLORS.MEDIUM_GRAY} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by address, city, or ZIP"
            placeholderTextColor={COLORS.MEDIUM_GRAY}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color={COLORS.MEDIUM_GRAY}
              onPress={() => setSearchQuery('')}
            />
          )}
        </View>
      </View>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* PROPERTY LIST */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {isLoading ? (
        renderSkeleton()
      ) : (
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
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmpty}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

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
    paddingBottom: SPACING.MD,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.LG,
  },
  wordmark: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.CHAMPAGNE_GOLD,
    letterSpacing: 2,
  },
  underline: {
    width: 40,
    height: 1,
    backgroundColor: `${COLORS.CHAMPAGNE_GOLD}99`,
    marginTop: 4,
  },

  // Search Bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PURE_WHITE,
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    paddingHorizontal: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.DEEP_CHARCOAL,
    marginLeft: SPACING.SM,
  },

  // List
  listContent: {
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.XS,
    paddingBottom: SPACING.LG,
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
  },

  // Footer
  footerLoader: {
    paddingVertical: SPACING.LG,
    alignItems: 'center',
  },

  // Skeleton
  skeletonContainer: {
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.XS,
  },
  skeletonCard: {
    backgroundColor: COLORS.PURE_WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    overflow: 'hidden',
    marginBottom: SPACING.LG,
  },
  skeletonImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  skeletonContent: {
    padding: 20,
  },
  skeletonLine: {
    height: 16,
    backgroundColor: COLORS.LIGHT_GRAY,
    borderRadius: 4,
  },
});
