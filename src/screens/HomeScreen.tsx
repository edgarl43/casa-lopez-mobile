import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';
import PropertyCard, { Property } from '../components/PropertyCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ═══════════════════════════════════════════════════════════════════════
// PROPERTY TYPE FILTER DATA
// ═══════════════════════════════════════════════════════════════════════

const PROPERTY_TYPES = [
  { id: 'houses', icon: 'home-outline', label: 'Houses' },
  { id: 'apartments', icon: 'business-outline', label: 'Apartments' },
  { id: 'condos', icon: 'grid-outline', label: 'Condos' },
  { id: 'land', icon: 'map-outline', label: 'Land' },
];

// ═══════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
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
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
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
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
    price: 12500000,
    address: '789 Mulholland Drive',
    city: 'Hollywood Hills',
    state: 'California',
    beds: 8,
    baths: 10,
    sqft: 15000,
    saved: false,
  },
];

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>(FEATURED_PROPERTIES);

  const handlePropertyPress = useCallback((property: Property) => {
    navigation.navigate('PropertyDetails', { propertyId: property.id });
  }, [navigation]);

  const handleToggleSave = useCallback((propertyId: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === propertyId ? { ...p, saved: !p.saved } : p))
    );
  }, []);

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
          <View style={styles.headerTop}>
            <View style={styles.logoContainer}>
              <Text style={styles.wordmark}>Casa Lopez</Text>
              <View style={styles.underline} />
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color={COLORS.DEEP_CHARCOAL} />
            </TouchableOpacity>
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
          </View>
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* PROPERTY TYPE FILTERS */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.filtersContainer}>
          {PROPERTY_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.filterButton,
                selectedType === type.id && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedType(selectedType === type.id ? null : type.id)}
            >
              <Ionicons
                name={type.icon as any}
                size={28}
                color={selectedType === type.id ? COLORS.PURE_WHITE : COLORS.CHAMPAGNE_GOLD}
              />
              <Text
                style={[
                  styles.filterLabel,
                  selectedType === type.id && styles.filterLabelActive,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* HOME VALUATION CTA */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <TouchableOpacity 
          style={styles.valuationCard}
          onPress={() => navigation.navigate('HomeValuation')}
          activeOpacity={0.95}
        >
          <View style={styles.valuationIcon}>
            <Ionicons name="trending-up-outline" size={28} color={COLORS.CHAMPAGNE_GOLD} />
          </View>
          <View style={styles.valuationContent}>
            <Text style={styles.valuationTitle}>What's your home worth?</Text>
            <Text style={styles.valuationSubtitle}>Request a complimentary valuation</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={COLORS.CHAMPAGNE_GOLD} />
        </TouchableOpacity>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* FEATURED HOMES */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Homes</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAllLink}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={properties}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }) => (
              <PropertyCard
                property={item}
                onPress={() => handlePropertyPress(item)}
                onToggleSave={() => handleToggleSave(item.id)}
                compact
              />
            )}
          />
        </View>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* RECENTLY VIEWED */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recently Viewed</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllLink}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={properties.slice(0, 2)}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `recent-${item.id}`}
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }) => (
              <PropertyCard
                property={item}
                onPress={() => handlePropertyPress(item)}
                onToggleSave={() => handleToggleSave(item.id)}
                compact
              />
            )}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.LG,
  },
  logoContainer: {
    alignItems: 'center',
    flex: 1,
    marginLeft: 40, // Offset for notification button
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
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.PURE_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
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

  // Property Type Filters
  filtersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.LG,
    marginTop: SPACING.LG,
    marginBottom: SPACING.LG,
  },
  filterButton: {
    width: 76,
    height: 76,
    borderRadius: 12,
    backgroundColor: COLORS.PURE_WHITE,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  filterButtonActive: {
    backgroundColor: COLORS.CHAMPAGNE_GOLD,
    borderColor: COLORS.CHAMPAGNE_GOLD,
  },
  filterLabel: {
    fontSize: 12,
    color: COLORS.DEEP_CHARCOAL,
    marginTop: 4,
  },
  filterLabelActive: {
    color: COLORS.PURE_WHITE,
  },

  // Valuation CTA
  valuationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PURE_WHITE,
    marginHorizontal: SPACING.LG,
    padding: SPACING.LG,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  valuationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.CHAMPAGNE_GOLD}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MD,
  },
  valuationContent: {
    flex: 1,
  },
  valuationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
    marginBottom: 2,
  },
  valuationSubtitle: {
    fontSize: 15,
    color: COLORS.SOFT_TAUPE,
  },

  // Sections
  section: {
    marginTop: SPACING.XL,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
  },
  seeAllLink: {
    fontSize: 16,
    color: COLORS.CHAMPAGNE_GOLD,
    fontWeight: '500',
  },
  horizontalList: {
    paddingLeft: SPACING.LG,
    paddingRight: SPACING.XS,
  },
});
