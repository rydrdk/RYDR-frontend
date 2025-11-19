import React, { useState, useEffect, useRef } from 'react';
import { Tabs, usePathname, useRouter } from 'expo-router';
import { Text, View, StyleSheet, TouchableOpacity, Animated, UIManager } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const PRIMARY = '#ff914d';
const BLACK = '#000000';

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: PRIMARY,
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
    overflow: 'visible',
  },
  headerButton: {
    position: 'absolute',
    right: 16,
    top: 50,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  bottomEdge: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -10,
    height: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 48,
    height: 48,
  },
  logoGlow: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 8,
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: PRIMARY,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});

function CustomHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [notificationCount] = useState(3);
  const hasGradient = !!(UIManager as any)?.getViewManagerConfig?.('ExpoLinearGradient');
  const HeaderBg: any = hasGradient ? LinearGradient : View;

  const isProfile = typeof pathname === 'string' && pathname.includes('profile');

  return (
    <HeaderBg
      {...(hasGradient
        ? { colors: [PRIMARY, '#ff7a2d'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } }
        : {})}
      style={styles.headerContainer}
    >
      {/* Chat button (left corner) */}
      <TouchableOpacity 
        style={[styles.headerButton, { left: 16, right: undefined }]} 
        onPress={() => router.push('/chat')}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={26} color={BLACK} />
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <Image
          source={require('@/assets/images/IconOnlyTrans.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </View>

      {isProfile ? (
        <TouchableOpacity style={styles.headerButton} onPress={() => router.push('/settings' as any)}>
          <Ionicons name="settings-outline" size={26} color={BLACK} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.headerButton} onPress={() => alert('Notifications')}>
          <Ionicons name="notifications-outline" size={26} color={BLACK} />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
      {/* Soft bottom fade for depth */}
      {hasGradient ? (
        <LinearGradient
          pointerEvents="none"
          colors={["rgba(0,0,0,0.12)", 'transparent']}
          style={styles.bottomEdge}
        />
      ) : (
        <View
          pointerEvents="none"
          style={[styles.bottomEdge, { height: 1, bottom: -1, backgroundColor: 'rgba(0,0,0,0.12)' }]}
        />
      )}
    </HeaderBg>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: PRIMARY, elevation: 4, shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
        headerTintColor: BLACK,
        headerTitleStyle: { fontWeight: '700' },
        headerTitleAlign: 'center',
        header: () => <CustomHeader />,
        tabBarActiveTintColor: PRIMARY,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: 'Feed',
          tabBarIcon: ({ color, size = 24 }) => (
            <MaterialCommunityIcons name="newspaper-variant-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="rydr"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <View style={{ 
              justifyContent: 'center', 
              alignItems: 'center', 
              marginTop: -12,
              backgroundColor: PRIMARY,
              borderRadius: 30,
              width: 60,
              height: 60,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.15,
              shadowRadius: 8,
              elevation: 6,
            }}>
              <Image
                source={require('@/assets/images/IconOnlyTrans.png')}
                style={{ 
                  width: 40, 
                  height: 40,
                  tintColor: '#fff',
                }}
                contentFit="contain"
              />
            </View>
          ),
          tabBarStyle: { overflow: 'visible' },
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarIcon: ({ color, size = 24 }) => (
            <MaterialCommunityIcons name="account-group-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="person-circle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
