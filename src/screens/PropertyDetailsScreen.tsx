import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const DEFAULT_PROPERTY = {
  id: '1',
  price: 850000,
  address: '1234 Ocean View Dr',
  city: 'Malibu, CA 90265',
  beds: 4,
  baths: 3,
  sqft: 2850,
  yearBuilt: 2018,
  lotSize: '0.25 acres',
  parking: '2 car garage',
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
  images: [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  ],
  description:
    'Stunning modern home with breathtaking ocean views. This beautifully designed property features an open floor plan, gourmet kitchen with high-end appliances, and floor-to-ceiling windows that flood the space with natural light. The primary suite offers a spa-like bathroom and private balcony. Outdoor living includes a pool, hot tub, and multiple entertaining areas.',
  features: [
    'Ocean Views',
    'Pool & Spa',
    'Smart Home',
    'Wine Cellar',
    'Home Theater',
    'Gourmet Kitchen',
  ],
};

export default function PropertyDetailsScreen({ route, navigation }: any) {
  const property = route?.params?.property || DEFAULT_PROPERTY;
  const [isSaved, setIsSaved] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const formatPrice = (price: number) => {
    return '$' + price.toLocaleString();
  };

  const images = property.images || [property.image];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setCurrentImageIndex(index);
            }}
          >
            {images.map((img: string, index: number) => (
              <Image key={index} source={{ uri: img }} style={styles.propertyImage} />
            ))}
          </ScrollView>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setIsSaved(!isSaved)}
            >
              <Ionicons
                name={isSaved ? 'heart' : 'heart-outline'}
                size={22}
                color={isSaved ? '#e74c3c' : '#333'}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share-outline" size={22} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Image Indicators */}
          <View style={styles.imageIndicators}>
            {images.map((_: any, index: number) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentImageIndex === index && styles.indicatorActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Property Info */}
        <View style={styles.content}>
          <Text style={styles.price}>{formatPrice(property.price)}</Text>
          <Text style={styles.address}>{property.address}</Text>
          <Text style={styles.city}>{property.city}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{property.beds}</Text>
              <Text style={styles.statLabel}>Beds</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{property.baths}</Text>
              <Text style={styles.statLabel}>Baths</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{property.sqft?.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Sqft</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About this home</Text>
            <Text style={styles.description}>
              {property.description || DEFAULT_PROPERTY.description}
            </Text>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.featuresGrid}>
              {(property.features || DEFAULT_PROPERTY.features).map(
                (feature: string, index: number) => (
                  <View key={index} style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={20} color="#006AFF" />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                )
              )}
            </View>
          </View>

          {/* Property Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Property Details</Text>
            <View style={styles.detailsGrid}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Year Built</Text>
                <Text style={styles.detailValue}>
                  {property.yearBuilt || DEFAULT_PROPERTY.yearBuilt}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Lot Size</Text>
                <Text style={styles.detailValue}>
                  {property.lotSize || DEFAULT_PROPERTY.lotSize}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Parking</Text>
                <Text style={styles.detailValue}>
                  {property.parking || DEFAULT_PROPERTY.parking}
                </Text>
              </View>
            </View>
          </View>

          {/* Agent Card */}
          <View style={styles.agentCard}>
            <View style={styles.agentAvatar}>
              <Ionicons name="person" size={30} color="#006AFF" />
            </View>
            <View style={styles.agentInfo}>
              <Text style={styles.agentName}>Casa Lopez Team</Text>
              <Text style={styles.agentTitle}>Listing Agent</Text>
            </View>
            <TouchableOpacity style={styles.contactButton}>
              <Ionicons name="chatbubble" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.callButton}>
              <Ionicons name="call" size={20} color="#006AFF" />
            </TouchableOpacity>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomCTA}>
        <TouchableOpacity style={styles.tourButton}>
          <Ionicons name="calendar-outline" size={20} color="#006AFF" />
          <Text style={styles.tourButtonText}>Schedule Tour</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactAgentButton}>
          <Text style={styles.contactAgentText}>Contact Agent</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    position: 'relative',
  },
  propertyImage: {
    width: width,
    height: 300,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  actionButtons: {
    position: 'absolute',
    top: 50,
    right: 15,
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginLeft: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 4,
  },
  indicatorActive: {
    backgroundColor: '#fff',
    width: 20,
  },
  content: {
    padding: 20,
  },
  price: {
    fontSize: 32,
    fontWeight: '700',
    color: '#333',
  },
  address: {
    fontSize: 18,
    color: '#333',
    marginTop: 8,
    fontWeight: '500',
  },
  city: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#ddd',
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 8,
  },
  detailsGrid: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    fontSize: 15,
    color: '#666',
  },
  detailValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  agentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    marginTop: 30,
  },
  agentAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F1FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  agentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  agentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  agentTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  contactButton: {
    backgroundColor: '#006AFF',
    borderRadius: 20,
    padding: 10,
    marginRight: 10,
  },
  callButton: {
    backgroundColor: '#E8F1FF',
    borderRadius: 20,
    padding: 10,
  },
  bottomCTA: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 15,
    paddingBottom: 35,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  tourButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#006AFF',
    marginRight: 10,
  },
  tourButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#006AFF',
    marginLeft: 8,
  },
  contactAgentButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#006AFF',
  },
  contactAgentText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
