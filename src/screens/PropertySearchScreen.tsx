import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SAMPLE_PROPERTIES = [
  {
    id: '1',
    price: 850000,
    address: '1234 Ocean View Dr',
    city: 'Malibu, CA 90265',
    beds: 4,
    baths: 3,
    sqft: 2850,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    isNew: true,
  },
  {
    id: '2',
    price: 1250000,
    address: '567 Sunset Blvd',
    city: 'Beverly Hills, CA 90210',
    beds: 5,
    baths: 4,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    isNew: false,
  },
  {
    id: '3',
    price: 675000,
    address: '890 Palm Street',
    city: 'Santa Monica, CA 90401',
    beds: 3,
    baths: 2,
    sqft: 1950,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    isNew: true,
  },
  {
    id: '4',
    price: 925000,
    address: '456 Hillside Ave',
    city: 'Los Angeles, CA 90046',
    beds: 4,
    baths: 3,
    sqft: 2400,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    isNew: false,
  },
  {
    id: '5',
    price: 1450000,
    address: '789 Canyon Road',
    city: 'Pacific Palisades, CA 90272',
    beds: 5,
    baths: 5,
    sqft: 3800,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    isNew: true,
  },
];

export default function PropertySearchScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [savedProperties, setSavedProperties] = useState<string[]>([]);

  const formatPrice = (price: number) => {
    return '$' + price.toLocaleString();
  };

  const toggleSaved = (id: string) => {
    if (savedProperties.includes(id)) {
      setSavedProperties(savedProperties.filter((p) => p !== id));
    } else {
      setSavedProperties([...savedProperties, id]);
    }
  };

  const renderPropertyCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.propertyCard}
      onPress={() => navigation.navigate('PropertyDetails', { property: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.propertyImage} />
        {item.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>NEW</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => toggleSaved(item.id)}
        >
          <Ionicons
            name={savedProperties.includes(item.id) ? 'heart' : 'heart-outline'}
            size={22}
            color={savedProperties.includes(item.id) ? '#e74c3c' : '#fff'}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyPrice}>{formatPrice(item.price)}</Text>
        <Text style={styles.propertyDetails}>
          <Text style={styles.bold}>{item.beds}</Text> bd |{' '}
          <Text style={styles.bold}>{item.baths}</Text> ba |{' '}
          <Text style={styles.bold}>{item.sqft.toLocaleString()}</Text> sqft
        </Text>
        <Text style={styles.propertyAddress}>{item.address}</Text>
        <Text style={styles.propertyCity}>{item.city}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="City, ZIP, Address, School"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Bar */}
      <View style={styles.filterBar}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}
        >
          <Ionicons name="options-outline" size={18} color="#333" />
          <Text style={styles.filterButtonText}>Filters</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Price</Text>
          <Ionicons name="chevron-down" size={16} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Beds</Text>
          <Ionicons name="chevron-down" size={16} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Home Type</Text>
          <Ionicons name="chevron-down" size={16} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Results Count & View Toggle */}
      <View style={styles.resultsBar}>
        <Text style={styles.resultsCount}>
          {SAMPLE_PROPERTIES.length} homes for sale
        </Text>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[
              styles.viewToggleButton,
              viewMode === 'list' && styles.viewToggleActive,
            ]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons
              name="list"
              size={20}
              color={viewMode === 'list' ? '#006AFF' : '#666'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.viewToggleButton,
              viewMode === 'map' && styles.viewToggleActive,
            ]}
            onPress={() => setViewMode('map')}
          >
            <Ionicons
              name="map"
              size={20}
              color={viewMode === 'map' ? '#006AFF' : '#666'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Property List */}
      {viewMode === 'list' ? (
        <FlatList
          data={SAMPLE_PROPERTIES}
          renderItem={renderPropertyCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={64} color="#ccc" />
          <Text style={styles.mapPlaceholderText}>Map View</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Interactive map coming soon
          </Text>
        </View>
      )}

      {/* Filter Modal */}
      <Modal visible={showFilters} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.modalContent}>
            <Text style={styles.filterSectionTitle}>Price Range</Text>
            <View style={styles.priceInputs}>
              <TextInput
                style={styles.priceInput}
                placeholder="Min"
                keyboardType="numeric"
              />
              <Text style={styles.priceDash}>—</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="Max"
                keyboardType="numeric"
              />
            </View>

            <Text style={styles.filterSectionTitle}>Bedrooms</Text>
            <View style={styles.optionRow}>
              {['Any', '1+', '2+', '3+', '4+', '5+'].map((opt) => (
                <TouchableOpacity key={opt} style={styles.optionChip}>
                  <Text style={styles.optionChipText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterSectionTitle}>Bathrooms</Text>
            <View style={styles.optionRow}>
              {['Any', '1+', '2+', '3+', '4+'].map((opt) => (
                <TouchableOpacity key={opt} style={styles.optionChip}>
                  <Text style={styles.optionChipText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterSectionTitle}>Home Type</Text>
            <View style={styles.optionRow}>
              {['Houses', 'Condos', 'Townhomes', 'Multi-family'].map((opt) => (
                <TouchableOpacity key={opt} style={styles.optionChipWide}>
                  <Text style={styles.optionChipText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => setShowFilters(false)}
          >
            <Text style={styles.applyButtonText}>Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchHeader: {
    paddingTop: 60,
    paddingHorizontal: 15,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterButtonText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 14,
    color: '#333',
    marginRight: 4,
  },
  resultsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
  },
  viewToggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  viewToggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewToggleActive: {
    backgroundColor: '#E8F1FF',
  },
  listContainer: {
    padding: 15,
  },
  propertyCard: {
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  propertyImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  newBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#006AFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 8,
  },
  propertyInfo: {
    padding: 15,
  },
  propertyPrice: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  propertyDetails: {
    fontSize: 15,
    color: '#666',
    marginTop: 6,
  },
  bold: {
    fontWeight: '600',
    color: '#333',
  },
  propertyAddress: {
    fontSize: 15,
    color: '#333',
    marginTop: 10,
  },
  propertyCity: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 18,
    color: '#666',
    marginTop: 12,
    fontWeight: '500',
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  resetText: {
    fontSize: 16,
    color: '#006AFF',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
    marginBottom: 12,
  },
  priceInputs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  priceDash: {
    marginHorizontal: 15,
    color: '#666',
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
  },
  optionChipWide: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
  },
  optionChipText: {
    fontSize: 14,
    color: '#333',
  },
  applyButton: {
    backgroundColor: '#006AFF',
    marginHorizontal: 20,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
