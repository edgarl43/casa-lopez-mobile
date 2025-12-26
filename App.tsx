import React, { useCallback } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import PropertySearchScreen from './src/screens/PropertySearchScreen';
import PropertyDetailsScreen from './src/screens/PropertyDetailsScreen';
import SavedPropertiesScreen from './src/screens/SavedPropertiesScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ClientDashboardScreen from './src/screens/ClientDashboardScreen';
import AgentDashboardScreen from './src/screens/AgentDashboardScreen';
import HomeValuationScreen from './src/screens/HomeValuationScreen';
import FloatingAIChatButton from './src/components/FloatingAIChatButton';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ═══════════════════════════════════════════════════════════════════════
// CASA LOPEZ BRAND COLORS
// ═══════════════════════════════════════════════════════════════════════

const BRAND = {
  CHAMPAGNE_GOLD: '#C9A961',
  DEEP_CHARCOAL: '#1A1A1A',
  WARM_CREAM: '#FDFBF7',
  PURE_WHITE: '#FFFFFF',
  LIGHT_GRAY: '#E8E6E1',
  MEDIUM_GRAY: '#6B7280',
};

// ═══════════════════════════════════════════════════════════════════════
// MAIN TAB NAVIGATOR (Single Navigation Bar)
// ═══════════════════════════════════════════════════════════════════════

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Saved') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name={iconName} size={26} color={color} />
              {focused && (
                <View
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: BRAND.CHAMPAGNE_GOLD,
                    marginTop: 4,
                  }}
                />
              )}
            </View>
          );
        },
        tabBarActiveTintColor: BRAND.CHAMPAGNE_GOLD,
        tabBarInactiveTintColor: `${BRAND.MEDIUM_GRAY}80`,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: BRAND.PURE_WHITE,
          borderTopWidth: 1,
          borderTopColor: BRAND.LIGHT_GRAY,
          height: 70,
          paddingTop: 10,
          paddingBottom: 10,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.03,
          shadowRadius: 4,
          elevation: 2,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={PropertySearchScreen} />
      <Tab.Screen name="Saved" component={SavedPropertiesScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════

export default function App() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: BRAND.WARM_CREAM }} onLayout={onLayoutRootView}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="MainTabs" 
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="PropertyDetails" 
            component={PropertyDetailsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="HomeValuation" 
            component={HomeValuationScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="ClientDashboard" 
            component={ClientDashboardScreen}
            options={{ 
              headerShown: true,
              title: 'My Dashboard',
              headerStyle: { backgroundColor: BRAND.WARM_CREAM },
              headerTintColor: BRAND.DEEP_CHARCOAL,
            }}
          />
          <Stack.Screen 
            name="AgentDashboard" 
            component={AgentDashboardScreen}
            options={{ 
              headerShown: true,
              title: 'Agent Dashboard',
              headerStyle: { backgroundColor: BRAND.WARM_CREAM },
              headerTintColor: BRAND.DEEP_CHARCOAL,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      
      {/* Floating AI Chat Button - appears on all screens */}
      <FloatingAIChatButton />
    </View>
  );
}
