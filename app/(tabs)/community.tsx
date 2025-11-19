import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  LayoutAnimation,
  UIManager,
  Platform,
  Modal,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Swipeable } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';

const PRIMARY = '#ff6b35';
const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 24 };

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type User = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isFriend: boolean;
};

type Club = {
  id: string;
  name: string;
  tagline: string;
  emblem: string;
  location: string;
  memberCount: number;
  isJoined: boolean;
  isPrivate: boolean;
};

export default function Community() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'feed' | 'friends' | 'clubs'>('feed');
  const [showCreateClubModal, setShowCreateClubModal] = useState(false);
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'John Rider', username: '@johnrider', avatar: 'https://i.pravatar.cc/150?img=12', isFriend: true },
    { id: '2', name: 'Sarah Speed', username: '@sarahspeed', avatar: 'https://i.pravatar.cc/150?img=45', isFriend: true },
    { id: '3', name: 'Mike Throttle', username: '@mikethrottle', avatar: 'https://i.pravatar.cc/150?img=33', isFriend: false },
    { id: '4', name: 'Emma Cruise', username: '@emmacruise', avatar: 'https://i.pravatar.cc/150?img=47', isFriend: false },
    { id: '5', name: 'Tom Racer', username: '@tomracer', avatar: 'https://i.pravatar.cc/150?img=68', isFriend: false },
    { id: '6', name: 'Lisa Highway', username: '@lisahighway', avatar: 'https://i.pravatar.cc/150?img=25', isFriend: false },
  ]);
  const [clubs, setClubs] = useState<Club[]>([
    { id: '1', name: 'Speed Demons MC', tagline: 'Fast bikes, faster friends', emblem: '🏍️', location: 'Los Angeles, CA', memberCount: 156, isJoined: true, isPrivate: false },
    { id: '2', name: 'Iron Riders', tagline: 'Brotherhood on two wheels', emblem: '⚔️', location: 'San Francisco, CA', memberCount: 89, isJoined: false, isPrivate: false },
    { id: '3', name: 'Road Warriors', tagline: 'Adventure seekers unite', emblem: '🛡️', location: 'Seattle, WA', memberCount: 234, isJoined: true, isPrivate: false },
    { id: '4', name: 'Vintage Cruisers', tagline: 'Classic bikes, timeless style', emblem: '🎸', location: 'Portland, OR', memberCount: 67, isJoined: false, isPrivate: false },
    { id: '5', name: 'Midnight Riders', tagline: 'Night owls on the road', emblem: '🌙', location: 'San Diego, CA', memberCount: 112, isJoined: false, isPrivate: true },
    { id: '6', name: 'Coast Cruisers', tagline: 'Ocean views and open roads', emblem: '🌊', location: 'Santa Barbara, CA', memberCount: 78, isJoined: false, isPrivate: false },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbar, setSnackbar] = useState<{ text: string; action?: () => void } | null>(null);
  const snackbarTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Create club form state
  const [clubName, setClubName] = useState('');
  const [clubTagline, setClubTagline] = useState('');
  const [clubDescription, setClubDescription] = useState('');
  const [clubLocation, setClubLocation] = useState('');
  const [clubEmblem, setClubEmblem] = useState('🏍️');
  const [clubIsPrivate, setClubIsPrivate] = useState(false);

  const toggleFriend = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, isFriend: !u.isFriend } : u
    ));

    const action = user.isFriend ? 'removed' : 'added';
    setSnackbar({
      text: `${user.name} ${action}`,
      action: () => toggleFriend(userId)
    });

    if (snackbarTimer.current) clearTimeout(snackbarTimer.current);
    snackbarTimer.current = setTimeout(() => setSnackbar(null), 3500);
  };

  const toggleClub = (clubId: string) => {
    const club = clubs.find(c => c.id === clubId);
    if (!club) return;

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    setClubs(prev => prev.map(c => 
      c.id === clubId ? { ...c, isJoined: !c.isJoined } : c
    ));

    const action = club.isJoined ? 'left' : 'joined';
    setSnackbar({
      text: `${action === 'joined' ? 'Joined' : 'Left'} ${club.name}`,
      action: () => toggleClub(clubId)
    });

    if (snackbarTimer.current) clearTimeout(snackbarTimer.current);
    snackbarTimer.current = setTimeout(() => setSnackbar(null), 3500);
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         u.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'friends' ? u.isFriend : true;
    return matchesSearch && matchesTab;
  });

  const filteredClubs = clubs.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const emblems = ['🏍️', '⚔️', '🛡️', '🔥', '⚡', '🌙', '🌊', '🎸', '👑', '💀', '🦅', '🐺'];

  const handleCreateClub = () => {
    if (!clubName.trim()) return;

    const newClub: Club = {
      id: String(clubs.length + 1),
      name: clubName,
      tagline: clubTagline,
      emblem: clubEmblem,
      location: clubLocation,
      memberCount: 1,
      isJoined: true,
      isPrivate: clubIsPrivate,
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setClubs(prev => [newClub, ...prev]);
    
    // Reset form
    setClubName('');
    setClubTagline('');
    setClubDescription('');
    setClubLocation('');
    setClubEmblem('🏍️');
    setClubIsPrivate(false);
    setShowCreateClubModal(false);

    setSnackbar({
      text: `${newClub.name} created!`,
      action: undefined
    });

    if (snackbarTimer.current) clearTimeout(snackbarTimer.current);
    snackbarTimer.current = setTimeout(() => setSnackbar(null), 3500);
  };

  const renderRightActions = (user: User) => {
    return (
      <TouchableOpacity
        style={[styles.swipeAction, user.isFriend ? styles.removeAction : styles.addAction]}
        onPress={() => toggleFriend(user.id)}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons 
          name={user.isFriend ? "account-minus" : "account-plus"} 
          size={28} 
          color="#fff" 
        />
        <Text style={styles.swipeText}>
          {user.isFriend ? 'Remove' : 'Add'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={activeTab === 'clubs' ? 'Search clubs...' : 'Search riders...'}
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'feed' && styles.activeTab]}
            onPress={() => setActiveTab('feed')}
          >
            <Text style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}>
              All Riders
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'friends' && styles.activeTab]}
            onPress={() => setActiveTab('friends')}
          >
            <Text style={[styles.tabText, activeTab === 'friends' && styles.activeTabText]}>
              Friends ({users.filter(u => u.isFriend).length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'clubs' && styles.activeTab]}
            onPress={() => setActiveTab('clubs')}
          >
            <Text style={[styles.tabText, activeTab === 'clubs' && styles.activeTabText]}>
              Clubs
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView 
          style={styles.list} 
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          {activeTab === 'clubs' ? (
            // Clubs List
            <>
              {filteredClubs.map((club) => (
                <TouchableOpacity
                  key={club.id}
                  style={styles.clubCard}
                  onPress={() => router.push(`/club/${club.id}` as any)}
                  activeOpacity={0.7}
                >
                  <View style={styles.clubEmblem}>
                    <Text style={styles.clubEmblemText}>{club.emblem}</Text>
                  </View>
                  <View style={styles.clubInfo}>
                    <View style={styles.clubHeader}>
                      <Text style={styles.clubName}>{club.name}</Text>
                      {club.isPrivate && (
                        <MaterialCommunityIcons name="lock" size={16} color="#666" />
                      )}
                    </View>
                    <Text style={styles.clubTagline}>{club.tagline}</Text>
                    <View style={styles.clubMeta}>
                      <MaterialCommunityIcons name="map-marker" size={14} color="#999" />
                      <Text style={styles.clubLocation}>{club.location}</Text>
                      <Text style={styles.clubDot}>•</Text>
                      <MaterialCommunityIcons name="account-group" size={14} color="#999" />
                      <Text style={styles.clubMembers}>{club.memberCount} members</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[styles.clubButton, club.isJoined && styles.clubButtonJoined]}
                    onPress={(e) => {
                      e.stopPropagation();
                      toggleClub(club.id);
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.clubButtonText, club.isJoined && styles.clubButtonTextJoined]}>
                      {club.isJoined ? 'Joined' : 'Join'}
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}

              {filteredClubs.length === 0 && (
                <View style={styles.emptyState}>
                  <MaterialCommunityIcons name="shield-account" size={64} color="#666" />
                  <Text style={styles.emptyText}>No clubs found</Text>
                </View>
              )}
            </>
          ) : (
            // Users List
            <>
              {filteredUsers.map((user) => (
                <Swipeable
                  key={user.id}
                  renderRightActions={() => renderRightActions(user)}
                  overshootRight={false}
                >
                  <View style={styles.userCard}>
                    <Image source={{ uri: user.avatar }} style={styles.avatar} />
                    <View style={styles.userInfo}>
                      <Text style={styles.userName}>{user.name}</Text>
                      <Text style={styles.userUsername}>{user.username}</Text>
                    </View>
                    <MaterialCommunityIcons
                      name={user.isFriend ? 'check-circle' : 'account-plus'}
                      size={24}
                      color={user.isFriend ? PRIMARY : '#666'}
                    />
                  </View>
                </Swipeable>
              ))}

              {filteredUsers.length === 0 && (
                <View style={styles.emptyState}>
                  <MaterialCommunityIcons name="account-search" size={64} color="#666" />
                  <Text style={styles.emptyText}>No riders found</Text>
                </View>
              )}
            </>
          )}
        </ScrollView>

        {/* Snackbar */}
        {snackbar && (
          <View style={styles.snackbar}>
            <Text style={styles.snackbarText}>{snackbar.text}</Text>
            {snackbar.action && (
              <TouchableOpacity onPress={() => { snackbar.action?.(); setSnackbar(null); }}>
                <Text style={styles.snackbarAction}>UNDO</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Floating Action Button (only visible on Clubs tab) */}
        {activeTab === 'clubs' && (
          <TouchableOpacity
            style={styles.fab}
            onPress={() => setShowCreateClubModal(true)}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="plus" size={28} color="#fff" />
          </TouchableOpacity>
        )}
      </View>

      {/* Create Club Modal */}
      <Modal
        visible={showCreateClubModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowCreateClubModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Club</Text>
              <TouchableOpacity onPress={() => setShowCreateClubModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Club Name */}
              <Text style={styles.inputLabel}>Club Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter club name"
                placeholderTextColor="#999"
                value={clubName}
                onChangeText={setClubName}
              />

              {/* Tagline */}
              <Text style={styles.inputLabel}>Tagline</Text>
              <TextInput
                style={styles.input}
                placeholder="A short description"
                placeholderTextColor="#999"
                value={clubTagline}
                onChangeText={setClubTagline}
              />

              {/* Description */}
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell us about your club..."
                placeholderTextColor="#999"
                value={clubDescription}
                onChangeText={setClubDescription}
                multiline
                numberOfLines={4}
              />

              {/* Location */}
              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                placeholder="City, State"
                placeholderTextColor="#999"
                value={clubLocation}
                onChangeText={setClubLocation}
              />

              {/* Emblem Picker */}
              <Text style={styles.inputLabel}>Choose Emblem</Text>
              <View style={styles.emblemGrid}>
                {emblems.map((emoji) => (
                  <TouchableOpacity
                    key={emoji}
                    style={[
                      styles.emblemOption,
                      clubEmblem === emoji && styles.emblemOptionSelected
                    ]}
                    onPress={() => setClubEmblem(emoji)}
                  >
                    <Text style={styles.emblemEmoji}>{emoji}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Privacy Toggle */}
              <View style={styles.toggleRow}>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleLabel}>Private Club</Text>
                  <Text style={styles.toggleDescription}>
                    Members must request to join
                  </Text>
                </View>
                <Switch
                  value={clubIsPrivate}
                  onValueChange={setClubIsPrivate}
                  trackColor={{ false: '#e5e5e5', true: PRIMARY }}
                  thumbColor="#fff"
                />
              </View>
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCreateClubModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.createButton, !clubName.trim() && styles.createButtonDisabled]}
                onPress={handleCreateClub}
                disabled={!clubName.trim()}
              >
                <Text style={styles.createButtonText}>Create Club</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fafafa' },
  container: { flex: 1 },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: SPACING.l,
    borderRadius: 12,
    paddingHorizontal: SPACING.l,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: { marginRight: SPACING.s },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.m,
    fontSize: 15,
    color: '#1a1a1a',
  },

  tabs: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.l,
    marginBottom: SPACING.m,
    gap: SPACING.s,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.m,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  activeTab: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '700',
  },

  list: {
    flex: 1,
    paddingHorizontal: SPACING.l,
  },

  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: SPACING.l,
    borderRadius: 12,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SPACING.m,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  userUsername: {
    fontSize: 14,
    color: '#666',
  },

  swipeAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    borderRadius: 12,
    marginBottom: SPACING.m,
  },
  addAction: {
    backgroundColor: '#4cd964',
  },
  removeAction: {
    backgroundColor: '#e74c3c',
  },
  swipeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    marginTop: 4,
  },

  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
    marginTop: SPACING.m,
  },

  clubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: SPACING.l,
    borderRadius: 12,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  clubEmblem: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.m,
    borderWidth: 2,
    borderColor: '#e5e5e5',
  },
  clubEmblemText: {
    fontSize: 32,
  },
  clubInfo: {
    flex: 1,
  },
  clubHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: 2,
  },
  clubName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  clubTagline: {
    fontSize: 13,
    color: '#666',
    marginBottom: SPACING.xs,
  },
  clubMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  clubLocation: {
    fontSize: 12,
    color: '#999',
  },
  clubDot: {
    fontSize: 12,
    color: '#999',
    marginHorizontal: 2,
  },
  clubMembers: {
    fontSize: 12,
    color: '#999',
  },
  clubButton: {
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.s,
    borderRadius: 8,
    backgroundColor: PRIMARY,
    marginLeft: SPACING.s,
  },
  clubButtonJoined: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: PRIMARY,
  },
  clubButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  clubButtonTextJoined: {
    color: PRIMARY,
  },

  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  snackbar: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: '#333',
    borderRadius: 12,
    padding: SPACING.l,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  snackbarText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  snackbarAction: {
    color: PRIMARY,
    fontSize: 15,
    fontWeight: '700',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  modalBody: {
    padding: SPACING.xl,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.s,
    marginTop: SPACING.l,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    fontSize: 15,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  emblemGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.m,
    marginTop: SPACING.s,
  },
  emblemOption: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5e5e5',
  },
  emblemOptionSelected: {
    borderColor: PRIMARY,
    backgroundColor: 'rgba(255,107,53,0.1)',
  },
  emblemEmoji: {
    fontSize: 28,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.l,
    marginTop: SPACING.l,
  },
  toggleInfo: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  toggleDescription: {
    fontSize: 13,
    color: '#666',
  },
  modalActions: {
    flexDirection: 'row',
    gap: SPACING.m,
    padding: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: SPACING.l,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#666',
  },
  createButton: {
    flex: 1,
    paddingVertical: SPACING.l,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    alignItems: 'center',
  },
  createButtonDisabled: {
    opacity: 0.5,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
