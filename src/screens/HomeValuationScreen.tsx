// src/screens/HomeValuationScreen.tsx
// UPDATED VERSION - Connected to real backend API

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { valuationsAPI } from '../api/client';

export default function HomeValuationScreen({ navigation }: any) {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [propertyType, setPropertyType] = useState<'single'|'condo'|'townhome'>('single');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [squareFeet, setSquareFeet] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    // Validation
    if (!address.trim()) {
      Alert.alert('Required Field', 'Please enter your property address.');
      return;
    }
    
    if (!email.trim()) {
      Alert.alert('Required Field', 'Please enter your email address.');
      return;
    }

    setLoading(true);

    try {
      const response = await valuationsAPI.submit({
        address: address.trim(),
        city: city.trim() || undefined,
        state: state.trim() || undefined,
        zipCode: zipCode.trim() || undefined,
        propertyType: {
          'single': 'single-family',
          'condo': 'condo',
          'townhome': 'townhome'
        }[propertyType],
        bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
        bathrooms: bathrooms ? parseFloat(bathrooms) : undefined,
        squareFeet: squareFeet ? parseInt(squareFeet) : undefined,
        email: email.trim(),
        phone: phone.trim() || undefined
      });

      // Success!
      Alert.alert(
        'Valuation Requested',
        'Thank you! Your valuation request has been submitted. A Casa Lopez agent will contact you within 24-48 hours with your personalized property report.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );

      // Optionally store the valuation ID for tracking
      console.log('Valuation created:', response.data);

    } catch (error: any) {
      console.error('Valuation submission error:', error);
      
      let errorMessage = 'Something went wrong. Please try again.';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={{ fontSize: 16 }}>{'‹'}</Text>
        </TouchableOpacity>
        <Text style={styles.brand}>Casa Lopez</Text>
      </View>
      <Text style={styles.subLabel}>Home Valuation</Text>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>What's your home worth?</Text>
        <Text style={styles.heroSub}>
          Get an instant estimate plus a custom valuation report from the Casa Lopez team — 
          tailored to your property and local market.
        </Text>
      </View>

      {/* Property Address Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Property Address</Text>
        
        <Text style={styles.fieldLabel}>Street Address *</Text>
        <TextInput
          style={styles.input}
          placeholder="123 Main Street"
          placeholderTextColor="#94a3b8"
          value={address}
          onChangeText={setAddress}
        />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.fieldLabel}>City</Text>
            <TextInput
              style={styles.input}
              placeholder="Los Angeles"
              placeholderTextColor="#94a3b8"
              value={city}
              onChangeText={setCity}
            />
          </View>
          <View style={{ width: 80, marginRight: 8 }}>
            <Text style={styles.fieldLabel}>State</Text>
            <TextInput
              style={styles.input}
              placeholder="CA"
              placeholderTextColor="#94a3b8"
              value={state}
              onChangeText={setState}
              maxLength={2}
              autoCapitalize="characters"
            />
          </View>
          <View style={{ width: 100 }}>
            <Text style={styles.fieldLabel}>Zip Code</Text>
            <TextInput
              style={styles.input}
              placeholder="90210"
              placeholderTextColor="#94a3b8"
              value={zipCode}
              onChangeText={setZipCode}
              keyboardType="number-pad"
              maxLength={5}
            />
          </View>
        </View>
      </View>

      {/* Property Type */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Property Type</Text>
        <View style={styles.pillRow}>
          {(['single','condo','townhome'] as const).map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.pill,
                propertyType === type && styles.pillSelected,
              ]}
              onPress={() => setPropertyType(type)}
            >
              <Text
                style={[
                  styles.pillText,
                  propertyType === type && styles.pillTextSelected,
                ]}
              >
                {type === 'single' ? 'Single-Family' : type === 'condo' ? 'Condo' : 'Townhome'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Property Details (Optional) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Property Details (Optional)</Text>
        
        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.fieldLabel}>Bedrooms</Text>
            <TextInput
              style={styles.input}
              placeholder="3"
              placeholderTextColor="#94a3b8"
              value={bedrooms}
              onChangeText={setBedrooms}
              keyboardType="number-pad"
            />
          </View>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.fieldLabel}>Bathrooms</Text>
            <TextInput
              style={styles.input}
              placeholder="2.5"
              placeholderTextColor="#94a3b8"
              value={bathrooms}
              onChangeText={setBathrooms}
              keyboardType="decimal-pad"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>Sq. Feet</Text>
            <TextInput
              style={styles.input}
              placeholder="2000"
              placeholderTextColor="#94a3b8"
              value={squareFeet}
              onChangeText={setSquareFeet}
              keyboardType="number-pad"
            />
          </View>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Contact Info</Text>
        
        <Text style={styles.fieldLabel}>Email Address *</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor="#94a3b8"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.fieldLabel}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="(555) 123-4567"
          placeholderTextColor="#94a3b8"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.ctaBtn, loading && { opacity: 0.6 }]}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#0f172a" />
        ) : (
          <Text style={styles.ctaText}>Get My Free Valuation</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.note}>
        By submitting, you agree to be contacted by Casa Lopez regarding your valuation request.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#ffffff',
    flexGrow: 1
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a'
  },
  subLabel: {
    marginLeft: 40,
    fontSize: 13,
    color: '#64748b',
    marginBottom: 24
  },
  hero: {
    marginBottom: 24
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8
  },
  heroSub: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20
  },
  section: {
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
    marginTop: 8
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f8fafc',
    fontSize: 15,
    color: '#0f172a',
  },
  row: {
    flexDirection: 'row'
  },
  pillRow: {
    flexDirection: 'row',
    gap: 8
  },
  pill: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  pillSelected: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a'
  },
  pillText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569'
  },
  pillTextSelected: {
    color: '#ffffff'
  },
  ctaBtn: {
    borderRadius: 12,
    backgroundColor: '#d4af37',
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a'
  },
  note: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 40
  },
});
