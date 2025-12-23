import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FEATURED_PROPERTIES = [
  {
    id: '1',
    price: 850000,
    address: '1234 Ocean View Dr',
    city: 'Malibu, CA',
    beds: 4,
    baths: 3,
    sqft: 2850,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
  },
  {
    id: '2',
    price: 1250000,
    address: '567 Sunset Blvd',
    city: 'Beverly Hills, CA',
    beds: 5,
    baths: 4,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
  },
  {
    id: '3',
    price: 675000,
    address: '890 Palm Street',
    city: 'Santa Monica, CA',
    beds: 3,
    baths: 2,
    sqft: 1950,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  },
];

const QUICK_SEARCHES = [
  { id: '1', label: 'Houses', icon: 'home' },
  { id: '2', label: 'Apartments', icon: 'business' },
  { id: '3', label: 'Condos', icon: 'grid' },
  { id: '4', label: 'Land', icon: 'leaf' },
];

export default function HomeScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState('');

  const formatPrice = (price: number) => {
    return '$' + price.toLocaleString();
  };

  const renderPropertyCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.propertyCard}
      onPress={() => navigation.navigate('PropertyDetails', { property: item })}
    >
      <Image source={{ uri: item.image }} style={styles.propertyImage} />
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyPrice}>{formatPrice(item.price)}</Text>
        <Text style={styles.propertyDetails}>
          {item.beds} bd | {item.baths} ba | {item.sqft.toLocaleString()} sqft
        </Text>
        <Text style={styles.propertyAddress}>{item.address}</Text>
        <Text style={styles.propertyCity}>{item.city}</Text>
      </View>
      <TouchableOpacity style={styles.heartButton}>
        <Ionicons name="heart-outline" size={24} color="#e74c3c" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Casa Lopez</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={26} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => navigation.navigate('Search')}
      >
        <Ionicons name="search" size={20} color="#666" />
        <Text style={styles.searchPlaceholder}>Search by address, city, or ZIP</Text>
      </TouchableOpacity>

      {/* Quick Search Categories */}
      <View style={styles.quickSearchContainer}>
        {QUICK_SEARCHES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.quickSearchItem}
            onPress={() => navigation.navigate('Search', { type: item.label })}
          >
            <View style={styles.quickSearchIcon}>
              <Ionicons name={item.icon as any} size={24} color="#006AFF" />
            </View>
            <Text style={styles.quickSearchLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Home Value CTA */}
      <TouchableOpacity
        style={styles.valueCTA}
        onPress={() => navigation.navigate('HomeValuation')}
      >
        <View style={styles.valueCTAContent}>
          <Ionicons name="trending-up" size={32} color="#006AFF" />
          <View style={styles.valueCTAText}>
            <Text style={styles.valueCTATitle}>What's your home worth?</Text>
            <Text style={styles.valueCTASubtitle}>Get a free estimate instantly</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#666" />
      </TouchableOpacity>

      {/* Featured Properties */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Homes</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={FEATURED_PROPERTIES}
        renderItem={renderPropertyCard}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.propertyList}
      />

      {/* Recently Viewed */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recently Viewed</Text>
      </View>
      <View style={styles.emptyState}>
        <Ionicons name="time-outline" size={48} color="#ccc" />
        <Text style={styles.emptyStateText}>No recently viewed homes</Text>
        <Text style={styles.emptyStateSubtext}>
          Start browsing to see your history
        </Text>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#006AFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchPlaceholder: {
    marginLeft: 10,
    fontSize: 16,
    color: '#666',
  },
  quickSearchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 25,
    paddingHorizontal: 10,
  },
  quickSearchItem: {
    alignItems: 'center',
  },
  quickSearchIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F1FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickSearchLabel: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  valueCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f9fa',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  valueCTAContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueCTAText: {
    marginLeft: 15,
  },
  valueCTATitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  valueCTASubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  seeAll: {
    fontSize: 14,
    color: '#006AFF',
    fontWeight: '600',
  },
  propertyList: {
    paddingLeft: 20,
  },
  propertyCard: {
    width: width * 0.75,
    marginRight: 15,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  propertyImage: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  propertyInfo: {
    padding: 15,
  },
  propertyPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  propertyDetails: {
    fontSize: 14,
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
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
    fontWeight: '500',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
