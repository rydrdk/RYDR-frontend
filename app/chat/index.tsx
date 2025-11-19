import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

const PRIMARY = '#ff914d';
const BLACK = '#000000';
const WHITE = '#FFFFFF';
const GRAY = '#666';
const LIGHT_GRAY = '#F5F5F5';

type Chat = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isOnline: boolean;
  isGroup?: boolean;
};

export default function ChatOverview() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [chats] = useState<Chat[]>([
    {
      id: '1',
      name: 'John Rider',
      avatar: 'https://i.pravatar.cc/150?img=12',
      lastMessage: 'See you at the meetup tomorrow! 🏍️',
      timestamp: '2m ago',
      unread: 2,
      isOnline: true,
    },
    {
      id: '2',
      name: 'Speed Demons',
      avatar: '🏁',
      lastMessage: 'Sarah: Who\'s joining the weekend ride?',
      timestamp: '15m ago',
      unread: 5,
      isOnline: false,
      isGroup: true,
    },
    {
      id: '3',
      name: 'Emma Cruise',
      avatar: 'https://i.pravatar.cc/150?img=47',
      lastMessage: 'Thanks for the route recommendation!',
      timestamp: '1h ago',
      unread: 0,
      isOnline: false,
    },
    {
      id: '4',
      name: 'Road Warriors',
      avatar: '⚔️',
      lastMessage: 'Mike: Event this Saturday at 10 AM',
      timestamp: '3h ago',
      unread: 1,
      isOnline: false,
      isGroup: true,
    },
    {
      id: '5',
      name: 'Tom Racer',
      avatar: 'https://i.pravatar.cc/150?img=68',
      lastMessage: 'That was an epic ride today!',
      timestamp: 'Yesterday',
      unread: 0,
      isOnline: true,
    },
    {
      id: '6',
      name: 'Lisa Highway',
      avatar: 'https://i.pravatar.cc/150?img=25',
      lastMessage: 'Check out this new gear I got',
      timestamp: '2 days ago',
      unread: 0,
      isOnline: false,
    },
  ]);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={BLACK} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Messages</Text>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="create-outline" size={24} color={BLACK} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={GRAY} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages..."
            placeholderTextColor={GRAY}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Chat List */}
        <ScrollView style={styles.chatList} showsVerticalScrollIndicator={false}>
          {filteredChats.map((chat) => (
            <TouchableOpacity
              key={chat.id}
              style={styles.chatItem}
              onPress={() => router.push(`/chat/${chat.id}` as any)}
              activeOpacity={0.7}
            >
              {/* Avatar */}
              <View style={styles.avatarContainer}>
                {chat.isGroup ? (
                  <View style={[styles.avatar, styles.groupAvatar]}>
                    <Text style={styles.groupEmoji}>{chat.avatar}</Text>
                  </View>
                ) : (
                  <Image source={{ uri: chat.avatar }} style={styles.avatar} />
                )}
                {chat.isOnline && !chat.isGroup && (
                  <View style={styles.onlineIndicator} />
                )}
              </View>

              {/* Chat Info */}
              <View style={styles.chatInfo}>
                <View style={styles.chatHeader}>
                  <Text
                    style={[
                      styles.chatName,
                      chat.unread > 0 && styles.chatNameUnread,
                    ]}
                    numberOfLines={1}
                  >
                    {chat.name}
                  </Text>
                  <Text style={styles.timestamp}>{chat.timestamp}</Text>
                </View>
                <View style={styles.chatPreview}>
                  <Text
                    style={[
                      styles.lastMessage,
                      chat.unread > 0 && styles.lastMessageUnread,
                    ]}
                    numberOfLines={1}
                  >
                    {chat.lastMessage}
                  </Text>
                  {chat.unread > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadText}>{chat.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {filteredChats.length === 0 && (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="message-text-outline"
                size={64}
                color={GRAY}
              />
              <Text style={styles.emptyText}>No messages found</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: WHITE,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    fontSize: 20,
    fontWeight: '700',
    color: BLACK,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT_GRAY,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: BLACK,
  },
  chatList: {
    flex: 1,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: WHITE,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: LIGHT_GRAY,
  },
  groupAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  groupEmoji: {
    fontSize: 28,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2ecc71',
    borderWidth: 2,
    borderColor: WHITE,
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: BLACK,
    flex: 1,
  },
  chatNameUnread: {
    fontWeight: '700',
  },
  timestamp: {
    fontSize: 12,
    color: GRAY,
    marginLeft: 8,
  },
  chatPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontSize: 14,
    color: GRAY,
    flex: 1,
  },
  lastMessageUnread: {
    color: BLACK,
    fontWeight: '600',
  },
  unreadBadge: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginLeft: 8,
  },
  unreadText: {
    color: WHITE,
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 16,
    color: GRAY,
    marginTop: 16,
  },
});
