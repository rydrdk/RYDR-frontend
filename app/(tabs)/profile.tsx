import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  FlatList,
  LayoutAnimation,
  UIManager,
  Animated,
} from 'react-native';
import { Image } from 'expo-image';
import ProfileHeader from '@/components/profile-header';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import MotorcycleCard from '@/components/motorcycle-card';
import { Modal } from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { useRouter } from 'expo-router';

const PRIMARY = '#ff914d';
const BLACK = '#000000';

// enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 24 };

const SUBTABS = ['Motorcycle', 'Trips', 'Routes', 'Statistics'] as const;

export default function ProfileScreen() {
  const [avatarModal, setAvatarModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Demo Rider');
  const [bio, setBio] = useState(
    'Motorcycle enthusiast — love long coastal runs and twisty mountain roads.'
  );
  const [activeTab, setActiveTab] = useState<typeof SUBTABS[number]>('Motorcycle');

  // Placeholder club emblems (would come from user's joined clubs in real app)
  const joinedClubEmblems = ['🏍️', '🛡️'];

  function handleTabChange(tab: typeof SUBTABS[number]) {
    setActiveTab(tab);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <ProfileHeader
          name={name}
          bio={bio}
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onSave={() => setIsEditing(false)}
          onChangeName={setName}
          onChangeBio={setBio}
          onAvatarEdit={() => setAvatarModal(true)}
          clubEmblems={joinedClubEmblems}
        />

        <View style={{ width: '100%', maxWidth: 720, marginTop: SPACING.m }}>
          <View style={styles.iconTabs}>
            {SUBTABS.map((tab, i) => {
              const icons = ["motorbike", "map-marker-path", "map", "chart-line"] as const;
              const isActive = activeTab === tab;
              const scale = isActive ? 1.18 : 1;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.iconTab, isActive && styles.iconTabActive]}
                  onPress={() => handleTabChange(tab)}
                  accessibilityLabel={tab}
                  activeOpacity={0.7}
                >
                  <Animated.View style={{ transform: [{ scale }] }}>
                    <MaterialCommunityIcons name={icons[i] as any} size={26} color={isActive ? '#fff' : '#888'} />
                  </Animated.View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.panelContainer}>
          {activeTab === 'Motorcycle' && <MotorcyclePanel />}
          {activeTab === 'Trips' && <TripsPanel />}
          {activeTab === 'Routes' && <RoutesPanel />}
          {activeTab === 'Statistics' && <StatisticsPanel />}
        </View>
      {/* Avatar edit modal */}
      <Modal visible={avatarModal} animationType="slide" transparent onRequestClose={() => setAvatarModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { alignItems: 'center' }]}> 
            <Text style={styles.modalTitle}>Edit Avatar</Text>
            <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: '#eee', marginBottom: 16 }} />
            <TouchableOpacity style={[styles.button, styles.addButton]} onPress={() => setAvatarModal(false)}>
              <Text style={styles.addText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function MotorcyclePanel() {
  const [bikes, setBikes] = useState(
    [
      {
        id: '1',
        name: 'RYDR XR 900',
        meta: '2021 • 900cc • 8,400 km',
        photos: [
          'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800&q=80',
          'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80',
          'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80',
        ],
      },
      {
        id: '2',
        name: 'Coastline 650',
        meta: '2019 • 650cc • 12,200 km',
        photos: [
          'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80',
          'https://images.unsplash.com/photo-1558980664-10e7170b5df9?w=800&q=80',
        ],
      },
    ] as { id: string; name: string; meta?: string; photos?: string[] }[],
  );
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newMeta, setNewMeta] = useState('');
  const [snackbar, setSnackbar] = useState<{ text: string; action?: () => void } | null>(null);
  const snackbarTimer = useRef<number | null>(null);

  function addBike() {
    if (!newName) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setBikes((s) => [...s, { id: String(Date.now()), name: newName, meta: newMeta }]);
    setNewName('');
    setNewMeta('');
    setShowAdd(false);
  }

  function deleteBike(id: string) {
    const deleted = bikes.find((b) => b.id === id);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setBikes((s) => s.filter((b) => b.id !== id));
    if (deleted) {
      setSnackbar({ text: `${deleted.name} removed`, action: () => setBikes((s) => [deleted!, ...s]) });
      if (snackbarTimer.current) clearTimeout(snackbarTimer.current as any);
      // @ts-ignore
      snackbarTimer.current = setTimeout(() => setSnackbar(null), 3500) as any;
    }
  }

  const renderRightActions = (bikeId: string) => {
    return (
      <TouchableOpacity
        style={styles.deleteAction}
        onPress={() => deleteBike(bikeId)}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="delete" size={28} color="#fff" />
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Your Motorcycles</Text>

      {bikes.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="garage" size={64} color="#ccc" />
          <Text style={styles.emptyTitle}>No motorcycles yet</Text>
          <Text style={styles.emptyText}>Add your first bike to start tracking rides</Text>
        </View>
      ) : (
        bikes.map((b) => (
          <Swipeable
            key={b.id}
            renderRightActions={() => renderRightActions(b.id)}
            overshootRight={false}
          >
            <MotorcycleCard bike={b} onEdit={(bike) => alert('Edit ' + bike.name)} />
          </Swipeable>
        ))
      )}

      <TouchableOpacity style={[styles.button, styles.addButton]} onPress={() => setShowAdd(true)}>
        <Text style={styles.addText}>Add Motorcycle</Text>
      </TouchableOpacity>

      <Modal visible={showAdd} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Motorcycle</Text>
            <TextInput value={newName} onChangeText={setNewName} placeholder="Model name" style={styles.modalInput} />
            <TextInput value={newMeta} onChangeText={setNewMeta} placeholder="Meta (year, cc)" style={styles.modalInput} />
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <TouchableOpacity style={[styles.button, { marginRight: 8 }]} onPress={() => setShowAdd(false)}>
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.addButton]} onPress={addBike}>
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {snackbar && (
        <View style={styles.snackbar}>
          <Text style={styles.snackbarText}>{snackbar.text}</Text>
          <TouchableOpacity onPress={() => { snackbar.action?.(); setSnackbar(null); }}>
            <Text style={styles.snackbarAction}>UNDO</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function TripsPanel() {
  const router = useRouter();
  const [trips, setTrips] = useState(
    Array.from({ length: 5 }).map((_, i) => ({ id: String(i + 1), title: `Coastal Run #${i + 1}`, date: '2025-08-0' + (i + 1) })),
  );
  const [snackbar, setSnackbar] = useState<{ text: string; action?: () => void } | null>(null);
  const snackbarTimer = useRef<number | null>(null);

  function removeTrip(id: string) {
    const deleted = trips.find((t) => t.id === id);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTrips((s) => s.filter((t) => t.id !== id));
    if (deleted) {
      setSnackbar({ text: `${deleted.title} removed`, action: () => setTrips((s) => [deleted!, ...s]) });
      if (snackbarTimer.current) clearTimeout(snackbarTimer.current as any);
      // @ts-ignore
      snackbarTimer.current = setTimeout(() => setSnackbar(null), 3500) as any;
    }
  }

  const renderRightActions = (tripId: string) => {
    return (
      <TouchableOpacity
        style={styles.deleteAction}
        onPress={() => removeTrip(tripId)}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="delete" size={28} color="#fff" />
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Trips</Text>
      {trips.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="map-marker-path" size={64} color="#ccc" />
          <Text style={styles.emptyTitle}>No trips recorded</Text>
          <Text style={styles.emptyText}>Start a ride to see it appear here</Text>
        </View>
      ) : (
        trips.map((item) => (
          <Swipeable
            key={item.id}
            renderRightActions={() => renderRightActions(item.id)}
            overshootRight={false}
          >
            <TouchableOpacity
              style={styles.tripCard}
              onPress={() => router.push({ pathname: '/trip/[id]', params: { id: item.id } })}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.tripTitle}>{item.title}</Text>
                <Text style={styles.tripDate}>{item.date}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
            </TouchableOpacity>
          </Swipeable>
        ))
      )}
      {snackbar && (
        <View style={styles.snackbar}>
          <Text style={styles.snackbarText}>{snackbar.text}</Text>
          <TouchableOpacity onPress={() => { snackbar.action?.(); setSnackbar(null); }}>
            <Text style={styles.snackbarAction}>UNDO</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function RoutesPanel() {
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Routes</Text>
      <View style={styles.emptyState}>
        <MaterialCommunityIcons name="map" size={64} color="#ccc" />
        <Text style={styles.emptyTitle}>No saved routes</Text>
        <Text style={styles.emptyText}>Explore and save your favorite riding routes</Text>
      </View>
    </View>
  );
}

function StatisticsPanel() {
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Statistics</Text>
      
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5,420 km</Text>
          <Text style={styles.statLabel}>Distance</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>124h</Text>
          <Text style={styles.statLabel}>Ride Time</Text>
        </View>
      </View>

      <View style={styles.emptyState}>
        <MaterialCommunityIcons name="chart-line" size={64} color="#ccc" />
        <Text style={styles.emptyTitle}>Charts Coming Soon</Text>
        <Text style={styles.emptyText}>Detailed statistics and visualizations will appear here</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fafafa' },
  container: { padding: SPACING.xl, alignItems: 'center', paddingBottom: 40 },
  cardTop: {
    width: '100%',
    maxWidth: 720,
    alignItems: 'center',
    borderRadius: 12,
    padding: SPACING.xl,
    backgroundColor: '#fff',
    marginBottom: SPACING.l,
  },
  avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 2.5, borderColor: PRIMARY, marginBottom: SPACING.m },
  name: { fontSize: 19, fontWeight: '700', color: '#1a1a1a', marginBottom: SPACING.s },
  bio: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: SPACING.m, lineHeight: 20 },
  input: { width: '100%', textAlign: 'center', paddingHorizontal: SPACING.m, paddingVertical: SPACING.s, borderRadius: 8, borderColor: '#ddd', borderWidth: 1, marginBottom: SPACING.s, fontSize: 14 },
  actionsRow: { flexDirection: 'row', marginTop: SPACING.s },
  button: { paddingVertical: 11, paddingHorizontal: SPACING.xl, borderRadius: 10, minWidth: 120, alignItems: 'center' },
  editButton: { backgroundColor: PRIMARY },
  editText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  saveButton: { backgroundColor: '#2c3e50' },
  saveText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  panelContainer: { width: '100%', maxWidth: 720, marginTop: SPACING.l },
  panel: { paddingVertical: SPACING.s },
  panelTitle: { fontSize: 17, fontWeight: '700', color: '#1a1a1a', marginBottom: SPACING.m, letterSpacing: -0.3 },

  motoCard: { 
    padding: SPACING.l, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    backgroundColor: '#fff', 
    marginBottom: SPACING.m,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  motoName: { fontWeight: '700', color: '#1a1a1a', marginBottom: SPACING.xs, fontSize: 15 },
  motoMeta: { color: '#888', fontSize: 13 },
  addButton: { marginTop: SPACING.m, backgroundColor: PRIMARY },
  addText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  tripCard: { 
    padding: SPACING.l, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    backgroundColor: '#fff',
    marginBottom: SPACING.m,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  tripTitle: { fontWeight: '700', color: '#1a1a1a', fontSize: 15, marginBottom: SPACING.xs },
  tripDate: { color: '#888', fontSize: 13 },

  mapPlaceholder: { 
    height: 180, 
    borderRadius: 10, 
    backgroundColor: '#f5f5f5', 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.m },
  statCard: { 
    flex: 1, 
    padding: SPACING.l, 
    borderRadius: 10, 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: { fontWeight: '700', fontSize: 18, color: '#1a1a1a', marginBottom: SPACING.xs },
  statLabel: { color: '#888', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: SPACING.m,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: SPACING.m,
  },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { 
    width: '90%', 
    maxWidth: 420, 
    padding: SPACING.xl, 
    borderRadius: 12, 
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: SPACING.m, color: '#1a1a1a' },
  modalInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: SPACING.m, marginBottom: SPACING.m, fontSize: 14 },
  
  snackbar: {
    position: 'absolute',
    left: SPACING.l,
    right: SPACING.l,
    bottom: SPACING.xxl,
    backgroundColor: '#2c3e50',
    paddingVertical: SPACING.m,
    paddingHorizontal: SPACING.l,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  snackbarText: { color: '#fff', fontSize: 14 },
  snackbarAction: { color: PRIMARY, fontWeight: '700', marginLeft: SPACING.m, fontSize: 14 },
  
  iconTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: SPACING.s,
    marginBottom: SPACING.l,
    gap: SPACING.s,
  },
  iconTab: {
    flex: 1,
    paddingVertical: SPACING.m,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  iconTabActive: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  iconButton: {
    padding: SPACING.s,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    marginLeft: SPACING.s,
  },
  deleteAction: {
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginBottom: SPACING.m,
    borderRadius: 10,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl * 2,
    paddingHorizontal: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: SPACING.l,
    marginBottom: SPACING.xs,
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 20,
  },
});
