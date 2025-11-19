import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';

const PRIMARY = '#ff914d';
const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 24 };

export default function TripDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const tripData = {
    title: `Coastal Run #${id}`,
    date: '2025-08-05',
    motorcycle: 'RYDR XR 900',
    distance: '234 km',
    duration: '3h 24m',
    avgSpeed: '68 km/h',
    maxSpeed: '142 km/h',
    weather: 'Sunny, 24°C',
    photos: [
      'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800&q=80',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80',
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80',
    ],
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Trip Details</Text>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialCommunityIcons name="share-variant" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{tripData.title}</Text>
        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="calendar" size={16} color="#888" />
          <Text style={styles.metaText}>{tripData.date}</Text>
          <MaterialCommunityIcons name="motorbike" size={16} color="#888" style={{ marginLeft: SPACING.l }} />
          <Text style={styles.metaText}>{tripData.motorcycle}</Text>
        </View>

        <View style={styles.mapPlaceholder}>
          <MaterialCommunityIcons name="map" size={64} color="#ccc" />
          <Text style={styles.placeholderText}>Route map (coming soon)</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <MaterialCommunityIcons name="map-marker-distance" size={28} color={PRIMARY} />
            <Text style={styles.statValue}>{tripData.distance}</Text>
            <Text style={styles.statLabel}>Distance</Text>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons name="clock-outline" size={28} color={PRIMARY} />
            <Text style={styles.statValue}>{tripData.duration}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons name="speedometer" size={28} color={PRIMARY} />
            <Text style={styles.statValue}>{tripData.avgSpeed}</Text>
            <Text style={styles.statLabel}>Avg Speed</Text>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons name="speedometer-slow" size={28} color={PRIMARY} />
            <Text style={styles.statValue}>{tripData.maxSpeed}</Text>
            <Text style={styles.statLabel}>Max Speed</Text>
          </View>
        </View>

        <View style={styles.weatherCard}>
          <MaterialCommunityIcons name="weather-sunny" size={32} color="#FDB813" />
          <View style={{ marginLeft: SPACING.m }}>
            <Text style={styles.weatherTitle}>Weather Conditions</Text>
            <Text style={styles.weatherText}>{tripData.weather}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Photos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
          {tripData.photos.map((uri, i) => (
            <TouchableOpacity key={i} activeOpacity={0.9}>
              <Image source={{ uri }} style={styles.photo} />
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addPhotoButton}>
            <MaterialCommunityIcons name="camera-plus" size={32} color="#888" />
            <Text style={styles.addPhotoText}>Add Photo</Text>
          </TouchableOpacity>
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fafafa' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    padding: SPACING.l,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.s,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  metaText: {
    fontSize: 14,
    color: '#888',
    marginLeft: SPACING.xs,
  },
  mapPlaceholder: {
    height: 240,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
    marginTop: SPACING.s,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.m,
    marginBottom: SPACING.xl,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: SPACING.s,
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: SPACING.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  weatherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  weatherText: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.m,
  },
  photoScroll: {
    marginBottom: SPACING.xl,
  },
  photo: {
    width: 180,
    height: 180,
    borderRadius: 12,
    marginRight: SPACING.m,
  },
  addPhotoButton: {
    width: 180,
    height: 180,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e5e5e5',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoText: {
    fontSize: 14,
    color: '#888',
    marginTop: SPACING.s,
    fontWeight: '600',
  },
});
