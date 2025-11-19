import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';

const PRIMARY = '#ff6b35';
const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 24 };

type ActivityType = 'ride' | 'achievement' | 'route' | 'friend';

interface Activity {
  id: string;
  type: ActivityType;
  userName: string;
  userAvatar: string;
  timestamp: string;
  // Ride specific
  rideTitle?: string;
  rideImage?: string;
  distance?: string;
  duration?: string;
  avgSpeed?: string;
  // Achievement specific
  achievementTitle?: string;
  achievementIcon?: string;
  achievementDescription?: string;
  // Route specific
  routeTitle?: string;
  routeImage?: string;
  routeDistance?: string;
  routeDifficulty?: string;
  // Stats
  likes?: number;
  comments?: number;
}

const SAMPLE_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: 'ride',
    userName: 'Sarah Jensen',
    userAvatar: 'https://i.pravatar.cc/150?img=5',
    timestamp: '2 hours ago',
    rideTitle: 'Coastal Highway Adventure',
    rideImage: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800&q=80',
    distance: '156 km',
    duration: '3h 24m',
    avgSpeed: '46 km/h',
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    type: 'achievement',
    userName: 'Marcus Nielsen',
    userAvatar: 'https://i.pravatar.cc/150?img=12',
    timestamp: '5 hours ago',
    achievementTitle: '1000 km Milestone',
    achievementIcon: 'trophy',
    achievementDescription: 'Completed 1000 km this month!',
    likes: 42,
    comments: 8,
  },
  {
    id: '3',
    type: 'route',
    userName: 'RYDR Team',
    userAvatar: 'https://i.pravatar.cc/150?img=70',
    timestamp: '8 hours ago',
    routeTitle: 'Mountain Pass Challenge',
    routeImage: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80',
    routeDistance: '89 km',
    routeDifficulty: 'Hard',
    likes: 67,
    comments: 12,
  },
  {
    id: '4',
    type: 'ride',
    userName: 'Liam Andersen',
    userAvatar: 'https://i.pravatar.cc/150?img=33',
    timestamp: '1 day ago',
    rideTitle: 'Early Morning Commute',
    rideImage: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80',
    distance: '42 km',
    duration: '1h 12m',
    avgSpeed: '35 km/h',
    likes: 18,
    comments: 3,
  },
  {
    id: '5',
    type: 'friend',
    userName: 'Emma Larsen',
    userAvatar: 'https://i.pravatar.cc/150?img=9',
    timestamp: '1 day ago',
    achievementTitle: 'Started following you',
    achievementDescription: 'Check out her profile and recent rides!',
    likes: 0,
    comments: 0,
  },
  {
    id: '6',
    type: 'ride',
    userName: 'Oliver Hansen',
    userAvatar: 'https://i.pravatar.cc/150?img=59',
    timestamp: '2 days ago',
    rideTitle: 'Weekend Canyon Run',
    rideImage: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80',
    distance: '234 km',
    duration: '5h 18m',
    avgSpeed: '44 km/h',
    likes: 56,
    comments: 14,
  },
];

export default function FeedScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [activities, setActivities] = useState(SAMPLE_ACTIVITIES);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const renderActivityCard = (activity: Activity) => {
    switch (activity.type) {
      case 'ride':
        return <RideCard activity={activity} />;
      case 'achievement':
        return <AchievementCard activity={activity} />;
      case 'route':
        return <RouteCard activity={activity} />;
      case 'friend':
        return <FriendCard activity={activity} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={PRIMARY} />}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Your Feed</Text>
            <TouchableOpacity>
              <MaterialCommunityIcons name="filter-variant" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          {activities.map((activity) => (
            <View key={activity.id}>{renderActivityCard(activity)}</View>
          ))}

          <View style={styles.endMessage}>
            <MaterialCommunityIcons name="check-circle-outline" size={32} color="#999" />
            <Text style={styles.endText}>You're all caught up!</Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function RideCard({ activity }: { activity: Activity }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{ uri: activity.userAvatar }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{activity.userName}</Text>
          <Text style={styles.timestamp}>{activity.timestamp}</Text>
        </View>
        <MaterialCommunityIcons name="dots-horizontal" size={24} color="#999" />
      </View>

      <Text style={styles.rideTitle}>{activity.rideTitle}</Text>

      {activity.rideImage && <Image source={{ uri: activity.rideImage }} style={styles.rideImage} />}

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="map-marker-distance" size={20} color={PRIMARY} />
          <Text style={styles.statLabel}>Distance</Text>
          <Text style={styles.statValue}>{activity.distance}</Text>
        </View>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="clock-outline" size={20} color={PRIMARY} />
          <Text style={styles.statLabel}>Duration</Text>
          <Text style={styles.statValue}>{activity.duration}</Text>
        </View>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="speedometer" size={20} color={PRIMARY} />
          <Text style={styles.statLabel}>Avg Speed</Text>
          <Text style={styles.statValue}>{activity.avgSpeed}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="heart-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="comment-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="share-variant-outline" size={22} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function AchievementCard({ activity }: { activity: Activity }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{ uri: activity.userAvatar }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{activity.userName}</Text>
          <Text style={styles.timestamp}>{activity.timestamp}</Text>
        </View>
      </View>

      <View style={styles.achievementContent}>
        <View style={styles.achievementIcon}>
          <MaterialCommunityIcons name={activity.achievementIcon as any} size={48} color={PRIMARY} />
        </View>
        <View style={styles.achievementText}>
          <Text style={styles.achievementTitle}>{activity.achievementTitle}</Text>
          <Text style={styles.achievementDescription}>{activity.achievementDescription}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="heart-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="comment-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.comments}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function RouteCard({ activity }: { activity: Activity }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{ uri: activity.userAvatar }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{activity.userName}</Text>
          <Text style={styles.subLabel}>Recommended Route</Text>
        </View>
        <MaterialCommunityIcons name="bookmark-outline" size={24} color="#999" />
      </View>

      <Text style={styles.rideTitle}>{activity.routeTitle}</Text>

      {activity.routeImage && <Image source={{ uri: activity.routeImage }} style={styles.rideImage} />}

      <View style={styles.routeInfo}>
        <View style={styles.routeBadge}>
          <MaterialCommunityIcons name="map-marker-distance" size={16} color="#fff" />
          <Text style={styles.routeBadgeText}>{activity.routeDistance}</Text>
        </View>
        <View style={[styles.routeBadge, { backgroundColor: activity.routeDifficulty === 'Hard' ? '#e74c3c' : '#f39c12' }]}>
          <MaterialCommunityIcons name="chart-line" size={16} color="#fff" />
          <Text style={styles.routeBadgeText}>{activity.routeDifficulty}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="heart-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <MaterialCommunityIcons name="comment-outline" size={22} color="#666" />
          <Text style={styles.actionText}>{activity.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.action, styles.primaryAction]}>
          <MaterialCommunityIcons name="navigation" size={20} color="#fff" />
          <Text style={styles.primaryActionText}>Start Route</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function FriendCard({ activity }: { activity: Activity }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{ uri: activity.userAvatar }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{activity.userName}</Text>
          <Text style={styles.timestamp}>{activity.timestamp}</Text>
        </View>
      </View>

      <View style={styles.friendContent}>
        <MaterialCommunityIcons name="account-check" size={32} color={PRIMARY} />
        <Text style={styles.friendText}>{activity.achievementTitle}</Text>
        <Text style={styles.friendSubtext}>{activity.achievementDescription}</Text>
      </View>

      <TouchableOpacity style={styles.friendButton}>
        <Text style={styles.friendButtonText}>View Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fafafa' },
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.l,
    paddingTop: SPACING.m,
    paddingBottom: SPACING.l,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: SPACING.l,
    marginBottom: SPACING.l,
    borderRadius: 16,
    padding: SPACING.l,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: SPACING.m,
  },
  headerInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  timestamp: {
    fontSize: 13,
    color: '#999',
  },
  subLabel: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: '600',
  },

  rideTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.m,
  },
  rideImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: SPACING.m,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: SPACING.m,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: SPACING.m,
  },
  stat: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  primaryAction: {
    marginLeft: 'auto',
    backgroundColor: PRIMARY,
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.s,
    borderRadius: 20,
    gap: SPACING.xs,
  },
  primaryActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },

  achievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff5f0',
    padding: SPACING.l,
    borderRadius: 12,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: '#ffe5d9',
  },
  achievementIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.m,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  achievementText: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },

  routeInfo: {
    flexDirection: 'row',
    gap: SPACING.s,
    marginBottom: SPACING.m,
  },
  routeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRIMARY,
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.xs,
    borderRadius: 16,
    gap: SPACING.xs,
  },
  routeBadgeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },

  friendContent: {
    alignItems: 'center',
    paddingVertical: SPACING.l,
    gap: SPACING.s,
  },
  friendText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  friendSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  friendButton: {
    backgroundColor: PRIMARY,
    paddingVertical: SPACING.m,
    borderRadius: 12,
    alignItems: 'center',
  },
  friendButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  endMessage: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl * 2,
    gap: SPACING.m,
  },
  endText: {
    fontSize: 15,
    color: '#999',
    fontWeight: '600',
  },
});
