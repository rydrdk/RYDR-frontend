import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';

const PRIMARY = '#ff6b35';
const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 24 };

type ClubData = {
  id: string;
  name: string;
  tagline: string;
  emblem: string;
  banner: string;
  location: string;
  memberCount: number;
  isJoined: boolean;
  isPrivate: boolean;
  description: string;
};

type Post = {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
};

type Member = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: 'admin' | 'member';
};

type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  isAttending: boolean;
};

export default function ClubDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'feed' | 'chat' | 'members' | 'events'>('feed');
  const [messageText, setMessageText] = useState('');

  // Placeholder club data
  const club: ClubData = {
    id: id as string,
    name: 'Speed Demons MC',
    tagline: 'Fast bikes, faster friends',
    emblem: '🏍️',
    banner: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800',
    location: 'Los Angeles, CA',
    memberCount: 156,
    isJoined: true,
    isPrivate: false,
    description: 'Welcome to Speed Demons MC! We\'re a community of passionate riders who love the thrill of the open road. Join us for weekly rides, events, and meetups.',
  };

  const posts: Post[] = [
    { id: '1', author: 'John Rider', avatar: 'https://i.pravatar.cc/150?img=12', content: 'Epic ride through the canyon today! Who\'s in for next weekend?', timestamp: '2h ago', likes: 24, comments: 8 },
    { id: '2', author: 'Sarah Speed', avatar: 'https://i.pravatar.cc/150?img=45', content: 'New exhaust installed on my R1. Sounds amazing! 🔥', timestamp: '5h ago', likes: 32, comments: 12 },
    { id: '3', author: 'Mike Throttle', avatar: 'https://i.pravatar.cc/150?img=33', content: 'Looking for recommendations on riding gear. Any suggestions?', timestamp: '1d ago', likes: 15, comments: 18 },
  ];

  const members: Member[] = [
    { id: '1', name: 'John Rider', username: '@johnrider', avatar: 'https://i.pravatar.cc/150?img=12', role: 'admin' },
    { id: '2', name: 'Sarah Speed', username: '@sarahspeed', avatar: 'https://i.pravatar.cc/150?img=45', role: 'admin' },
    { id: '3', name: 'Mike Throttle', username: '@mikethrottle', avatar: 'https://i.pravatar.cc/150?img=33', role: 'member' },
    { id: '4', name: 'Emma Cruise', username: '@emmacruise', avatar: 'https://i.pravatar.cc/150?img=47', role: 'member' },
    { id: '5', name: 'Tom Racer', username: '@tomracer', avatar: 'https://i.pravatar.cc/150?img=68', role: 'member' },
  ];

  const events: Event[] = [
    { id: '1', title: 'Weekend Canyon Ride', date: 'Sat, Mar 15 • 9:00 AM', location: 'Angeles Crest Highway', attendees: 24, isAttending: true },
    { id: '2', title: 'Bike Maintenance Workshop', date: 'Sun, Mar 23 • 2:00 PM', location: 'Speed Demons Garage', attendees: 12, isAttending: false },
    { id: '3', title: 'Coastal Cruise', date: 'Sat, Mar 29 • 10:00 AM', location: 'Pacific Coast Highway', attendees: 31, isAttending: false },
  ];

  const chatMessages = [
    { id: '1', author: 'John Rider', avatar: 'https://i.pravatar.cc/150?img=12', message: 'Who\'s ready for this weekend? 🏍️', timestamp: '10:23 AM' },
    { id: '2', author: 'Sarah Speed', avatar: 'https://i.pravatar.cc/150?img=45', message: 'Count me in! Weather looks perfect', timestamp: '10:25 AM' },
    { id: '3', author: 'Mike Throttle', avatar: 'https://i.pravatar.cc/150?img=33', message: 'What time are we meeting?', timestamp: '10:28 AM' },
    { id: '4', author: 'John Rider', avatar: 'https://i.pravatar.cc/150?img=12', message: '9 AM at the usual spot', timestamp: '10:30 AM' },
  ];

  const renderFeed = () => (
    <>
      {posts.map((post) => (
        <View key={post.id} style={styles.postCard}>
          <View style={styles.postHeader}>
            <Image source={{ uri: post.avatar }} style={styles.postAvatar} />
            <View style={styles.postHeaderInfo}>
              <Text style={styles.postAuthor}>{post.author}</Text>
              <Text style={styles.postTimestamp}>{post.timestamp}</Text>
            </View>
          </View>
          <Text style={styles.postContent}>{post.content}</Text>
          <View style={styles.postActions}>
            <TouchableOpacity style={styles.postAction}>
              <MaterialCommunityIcons name="heart-outline" size={20} color="#666" />
              <Text style={styles.postActionText}>{post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postAction}>
              <MaterialCommunityIcons name="comment-outline" size={20} color="#666" />
              <Text style={styles.postActionText}>{post.comments}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postAction}>
              <MaterialCommunityIcons name="share-outline" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </>
  );

  const renderChat = () => (
    <View style={styles.chatContainer}>
      <ScrollView style={styles.chatMessages} showsVerticalScrollIndicator={false}>
        {chatMessages.map((msg) => (
          <View key={msg.id} style={styles.chatMessage}>
            <Image source={{ uri: msg.avatar }} style={styles.chatAvatar} />
            <View style={styles.chatBubble}>
              <View style={styles.chatHeader}>
                <Text style={styles.chatAuthor}>{msg.author}</Text>
                <Text style={styles.chatTimestamp}>{msg.timestamp}</Text>
              </View>
              <Text style={styles.chatText}>{msg.message}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.chatInput}>
        <TextInput
          style={styles.chatTextInput}
          placeholder="Type a message..."
          placeholderTextColor="#999"
          value={messageText}
          onChangeText={setMessageText}
          multiline
        />
        <TouchableOpacity style={styles.chatSendButton} activeOpacity={0.7}>
          <MaterialCommunityIcons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderMembers = () => (
    <>
      {members.map((member) => (
        <View key={member.id} style={styles.memberCard}>
          <Image source={{ uri: member.avatar }} style={styles.memberAvatar} />
          <View style={styles.memberInfo}>
            <View style={styles.memberNameRow}>
              <Text style={styles.memberName}>{member.name}</Text>
              {member.role === 'admin' && (
                <View style={styles.adminBadge}>
                  <MaterialCommunityIcons name="shield-star" size={14} color={PRIMARY} />
                  <Text style={styles.adminText}>Admin</Text>
                </View>
              )}
            </View>
            <Text style={styles.memberUsername}>{member.username}</Text>
          </View>
          <TouchableOpacity>
            <MaterialCommunityIcons name="message-text" size={24} color="#666" />
          </TouchableOpacity>
        </View>
      ))}
    </>
  );

  const renderEvents = () => (
    <>
      {events.map((event) => (
        <View key={event.id} style={styles.eventCard}>
          <View style={styles.eventIcon}>
            <MaterialCommunityIcons name="calendar" size={28} color={PRIMARY} />
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <View style={styles.eventMeta}>
              <MaterialCommunityIcons name="clock-outline" size={14} color="#999" />
              <Text style={styles.eventMetaText}>{event.date}</Text>
            </View>
            <View style={styles.eventMeta}>
              <MaterialCommunityIcons name="map-marker" size={14} color="#999" />
              <Text style={styles.eventMetaText}>{event.location}</Text>
            </View>
            <View style={styles.eventMeta}>
              <MaterialCommunityIcons name="account-group" size={14} color="#999" />
              <Text style={styles.eventMetaText}>{event.attendees} attending</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.eventButton, event.isAttending && styles.eventButtonAttending]}
            activeOpacity={0.8}
          >
            <Text style={[styles.eventButtonText, event.isAttending && styles.eventButtonTextAttending]}>
              {event.isAttending ? 'Going' : 'RSVP'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        {/* Header with Banner */}
        <View style={styles.header}>
          <Image source={{ uri: club.banner }} style={styles.banner} />
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.clubHeaderInfo}>
            <View style={styles.clubEmblem}>
              <Text style={styles.clubEmblemText}>{club.emblem}</Text>
            </View>
            <View style={styles.clubHeaderText}>
              <Text style={styles.clubName}>{club.name}</Text>
              <Text style={styles.clubTagline}>{club.tagline}</Text>
              <View style={styles.clubMeta}>
                <MaterialCommunityIcons name="map-marker" size={14} color="#fff" />
                <Text style={styles.clubLocation}>{club.location}</Text>
                <Text style={styles.clubDot}>•</Text>
                <MaterialCommunityIcons name="account-group" size={14} color="#fff" />
                <Text style={styles.clubMembers}>{club.memberCount} members</Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.joinButton, club.isJoined && styles.joinButtonJoined]}
              activeOpacity={0.8}
            >
              <Text style={[styles.joinButtonText, club.isJoined && styles.joinButtonTextJoined]}>
                {club.isJoined ? 'Joined' : 'Join'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'feed' && styles.activeTab]}
            onPress={() => setActiveTab('feed')}
          >
            <Text style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}>Feed</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'chat' && styles.activeTab]}
            onPress={() => setActiveTab('chat')}
          >
            <Text style={[styles.tabText, activeTab === 'chat' && styles.activeTabText]}>Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'members' && styles.activeTab]}
            onPress={() => setActiveTab('members')}
          >
            <Text style={[styles.tabText, activeTab === 'members' && styles.activeTabText]}>Members</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'events' && styles.activeTab]}
            onPress={() => setActiveTab('events')}
          >
            <Text style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>Events</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {activeTab === 'chat' ? (
          renderChat()
        ) : (
          <ScrollView 
            style={styles.content} 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
          >
            {activeTab === 'feed' && renderFeed()}
            {activeTab === 'members' && renderMembers()}
            {activeTab === 'events' && renderEvents()}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fafafa' },
  container: { flex: 1 },

  header: {
    position: 'relative',
  },
  banner: {
    width: '100%',
    height: 200,
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clubHeaderInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: SPACING.l,
    flexDirection: 'row',
    alignItems: 'center',
  },
  clubEmblem: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.m,
    borderWidth: 3,
    borderColor: '#fff',
  },
  clubEmblemText: {
    fontSize: 32,
  },
  clubHeaderText: {
    flex: 1,
  },
  clubName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
  },
  clubTagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: SPACING.xs,
  },
  clubMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  clubLocation: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  clubDot: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginHorizontal: 2,
  },
  clubMembers: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  joinButton: {
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.s,
    borderRadius: 8,
    backgroundColor: PRIMARY,
    marginLeft: SPACING.s,
  },
  joinButtonJoined: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  joinButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  joinButtonTextJoined: {
    color: '#fff',
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.m,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: PRIMARY,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: PRIMARY,
    fontWeight: '700',
  },

  content: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.l,
  },

  // Feed styles
  postCard: {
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
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SPACING.m,
  },
  postHeaderInfo: {
    flex: 1,
  },
  postAuthor: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  postTimestamp: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  postContent: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    marginBottom: SPACING.m,
  },
  postActions: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  postActionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },

  // Chat styles
  chatContainer: {
    flex: 1,
  },
  chatMessages: {
    flex: 1,
    padding: SPACING.l,
  },
  chatMessage: {
    flexDirection: 'row',
    marginBottom: SPACING.l,
  },
  chatAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: SPACING.m,
  },
  chatBubble: {
    flex: 1,
    backgroundColor: '#fff',
    padding: SPACING.m,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  chatAuthor: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  chatTimestamp: {
    fontSize: 12,
    color: '#999',
  },
  chatText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: SPACING.l,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    gap: SPACING.m,
  },
  chatTextInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    fontSize: 15,
    color: '#1a1a1a',
    maxHeight: 100,
  },
  chatSendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Members styles
  memberCard: {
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
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SPACING.m,
  },
  memberInfo: {
    flex: 1,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.s,
    marginBottom: 2,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: 'rgba(255,107,53,0.1)',
    paddingHorizontal: SPACING.s,
    paddingVertical: 2,
    borderRadius: 4,
  },
  adminText: {
    fontSize: 11,
    fontWeight: '700',
    color: PRIMARY,
  },
  memberUsername: {
    fontSize: 14,
    color: '#666',
  },

  // Events styles
  eventCard: {
    flexDirection: 'row',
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
  eventIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,107,53,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.m,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  eventMetaText: {
    fontSize: 13,
    color: '#666',
  },
  eventButton: {
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.s,
    borderRadius: 8,
    backgroundColor: PRIMARY,
    alignSelf: 'flex-start',
    marginLeft: SPACING.s,
  },
  eventButtonAttending: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: PRIMARY,
  },
  eventButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  eventButtonTextAttending: {
    color: PRIMARY,
  },
});
