import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ═══════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════

export interface Property {
  id: string;
  images: string[];
  price: number;
  address: string;
  city: string;
  state?: string;
  beds: number;
  baths: number;
  sqft: number;
  saved: boolean;
}

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  onToggleSave: () => void;
  compact?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
};

const formatSqft = (sqft: number): string => {
  return sqft.toLocaleString();
};

// ═══════════════════════════════════════════════════════════════════════
// PROPERTY CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════

const PropertyCard = memo(({ property, onPress, onToggleSave, compact }: PropertyCardProps) => {
  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.cardCompact]}
      onPress={onPress}
      activeOpacity={0.95}
    >
      {/* Property Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: property.images[0] || 'https://via.placeholder.com/600x450' }}
          style={[styles.image, compact && styles.imageCompact]}
          resizeMode="cover"
        />
        
        {/* Heart Save Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={(e) => {
            e.stopPropagation();
            onToggleSave();
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={property.saved ? 'heart' : 'heart-outline'}
            size={22}
            color={property.saved ? COLORS.CHAMPAGNE_GOLD : COLORS.MEDIUM_GRAY}
          />
        </TouchableOpacity>
      </View>

      {/* Card Content */}
      <View style={[styles.content, compact && styles.contentCompact]}>
        {/* Price - Serif font for luxury */}
        <Text style={[styles.price, compact && styles.priceCompact]}>
          {formatPrice(property.price)}
        </Text>
        
        {/* Address */}
        <Text style={[styles.address, compact && styles.addressCompact]} numberOfLines={1}>
          {property.address}
        </Text>
        
        {/* Location */}
        <Text style={styles.location} numberOfLines={1}>
          {property.city}{property.state ? `, ${property.state}` : ''}
        </Text>
        
        {/* Property Details - No icons, clean text */}
        <Text style={styles.details}>
          {property.beds} Bed  •  {property.baths} Bath  •  {formatSqft(property.sqft)} Sq Ft
        </Text>
      </View>
    </TouchableOpacity>
  );
});

// ═══════════════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════════════

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.PURE_WHITE,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    overflow: 'hidden',
  },
  cardCompact: {
    width: 280,
    marginRight: SPACING.MD,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  imageCompact: {
    aspectRatio: 4 / 3,
  },
  saveButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.PURE_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  content: {
    padding: 20,
  },
  contentCompact: {
    padding: 16,
  },
  price: {
    fontFamily: 'Georgia',
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.DEEP_CHARCOAL,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  priceCompact: {
    fontSize: 22,
  },
  address: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
    marginBottom: 4,
  },
  addressCompact: {
    fontSize: 16,
  },
  location: {
    fontSize: 16,
    color: COLORS.SOFT_TAUPE,
    marginBottom: 16,
  },
  details: {
    fontSize: 15,
    color: COLORS.MEDIUM_GRAY,
  },
});

export default PropertyCard;
