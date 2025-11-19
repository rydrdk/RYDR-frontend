import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';

const PRIMARY = '#ff914d';

export default function RYDRScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('@/assets/images/IconOnlyTrans.png')}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.title}>RYDR</Text>
        <Text style={styles.subtitle}>Your Riding Companion</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>
          Welcome to RYDR, the ultimate app for motorcycle enthusiasts. 
          Track your rides, connect with fellow riders, and explore new routes.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    padding: 24,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  content: {
    width: '100%',
    maxWidth: 500,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    textAlign: 'center',
  },
});
