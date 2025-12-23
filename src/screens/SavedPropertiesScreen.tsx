import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SAVED_PROPERTIES = [
  {
    id: '1',
    price: 850000,
    address: '1234 Ocean View Dr',
    city: 'Malibu, CA 90265',
    beds: 4,
    baths: 3,
    sqft: 2850,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    savedDate: '2 days ago',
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
    savedDate: '1 week ago',
  },
];

export default function SavedPropertiesScreen({ navigation }: any) {
  const [savedProperties, setSavedProperties] = useState(SAVED_PROPERTIES);

  const formatPrice = (price: number) => {
    return '$' + price.toLocaleString();
  };

  const removeProperty = (id: string) => {
    setSavedProperties(savedProperties.filter((p) => p.id !== id));
  };

  const renderPropertyCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.propertyCard}
      onPress={() => navigation.navigate('PropertyDetails', { property: item })}
    >
      <Image source={{ uri: item.image }} style={styles.propertyImage} />
      <View style={styles.propertyInfo}>
        <View style={styles.priceRow}>
          <Text style={styles.propertyPrice}>{formatPrice(item.price)}</Text>
          <TouchableOpacity onPress={() => removeProperty(item.id)}>
            <Ionicons name="heart" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>
        <Text style={styles.propertyDetails}>
          {item.beds} bd | {item.baths} ba | {item.sqft.toLocaleString()} sqft
        </Text>
        <Text style={styles.propertyAddress}>{item.address}</Text>
        <Text style={styles.propertyCity}>{item.city}</Text>
        <Text style={styles.savedDate}>Saved {item.savedDate}</Text>
      </View>
    </TouchableOpacity>
  );

  if (savedProperties.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIcon}>
          <Ionicons name="heart-outline" size={64} color="#ccc" />
        </View>
        <Text style={styles.emptyTitle}>No saved homes yet</Text>
        <Text style={styles.emptySubtitle}>
          Tap the heart icon on any home to save it here
        </Text>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => navigation.navigate('Search')}
        >
          <Text style={styles.browseButtonText}>Browse Homes</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Homes</Text>
        <Text style={styles.headerCount}>{savedProperties.length} homes</Text>
      </View>

      <FlatList
        data={savedProperties}
        renderItem={renderPropertyCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
  },
  headerCount: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContainer: {
    padding: 15,
  },
  propertyCard: {
    flexDirection: 'row',
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  propertyImage: {
    width: 130,
    height: 130,
  },
  propertyInfo: {
    flex: 1,
    padding: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  propertyPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  propertyDetails: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  propertyAddress: {
    fontSize: 14,
    color: '#333',
    marginTop: 8,
    fontWeight: '500',
  },
  propertyCity: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  savedDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
  },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: '#006AFF',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
