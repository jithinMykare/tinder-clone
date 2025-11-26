import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Sample liked profiles data
const LIKED_PROFILES = [
  {
    id: 1,
    name: 'Sarah',
    age: 28,
    bio: 'Adventure seeker | Coffee lover ☕',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
    matched: true,
  },
  {
    id: 2,
    name: 'Emma',
    age: 25,
    bio: 'Yoga enthusiast | Dog mom 🐕',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
    matched: false,
  },
  {
    id: 3,
    name: 'Olivia',
    age: 27,
    bio: 'Artist | Travel junkie ✈️',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
    matched: true,
  },
  {
    id: 4,
    name: 'Sophia',
    age: 26,
    bio: 'Foodie | Music lover 🎵',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
    matched: false,
  },
  {
    id: 5,
    name: 'Ava',
    age: 24,
    bio: 'Photographer | Beach lover 🏖️',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
    matched: true,
  },
  {
    id: 6,
    name: 'Mia',
    age: 29,
    bio: 'Chef | Wine enthusiast 🍷',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
    matched: false,
  },
];

export default function LikedScreen() {
  const [selectedTab, setSelectedTab] = useState<'likes' | 'matches'>('likes');

  const filteredProfiles = selectedTab === 'matches'
    ? LIKED_PROFILES.filter(p => p.matched)
    : LIKED_PROFILES;

  const renderProfile = ({ item }: { item: typeof LIKED_PROFILES[0] }) => (
    <TouchableOpacity style={styles.profileCard}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.profileImage}
        imageStyle={styles.profileImageStyle}
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.gradient}
        >
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {item.name}, {item.age}
            </Text>
            {item.matched && (
              <View style={styles.matchBadge}>
                <Ionicons name="heart" size={12} color="#fff" />
                <Text style={styles.matchText}>Match</Text>
              </View>
            )}
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Liked You</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'likes' && styles.activeTab]}
          onPress={() => setSelectedTab('likes')}
        >
          <Text style={[styles.tabText, selectedTab === 'likes' && styles.activeTabText]}>
            Likes ({LIKED_PROFILES.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'matches' && styles.activeTab]}
          onPress={() => setSelectedTab('matches')}
        >
          <Text style={[styles.tabText, selectedTab === 'matches' && styles.activeTabText]}>
            Matches ({LIKED_PROFILES.filter(p => p.matched).length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Grid of profiles */}
      <FlatList
        data={filteredProfiles}
        renderItem={renderProfile}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
  },
  activeTabText: {
    color: '#FF6B6B',
  },
  gridContainer: {
    padding: 10,
  },
  profileCard: {
    width: (SCREEN_WIDTH - 30) / 2,
    height: 240,
    margin: 5,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileImageStyle: {
    borderRadius: 12,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    justifyContent: 'flex-end',
    padding: 10,
  },
  profileInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  matchText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
});
