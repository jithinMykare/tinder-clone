import ImageDots from '@/components/molecules/ImageDots';
import ProfileInfo from '@/components/molecules/ProfileInfo';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Image, ImageBackground, StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import Animated, { AnimatedStyle } from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  images: string[];
}

interface ProfileCardProps {
  profile: Profile;
  currentImageIndex: number;
  onImageNavigation: (direction: 'next' | 'prev') => void;
  showActive?: boolean;
  animatedStyle?: AnimatedStyle<ViewStyle>;
  cardStyle?: 'front' | 'second' | 'third';
  likeOpacity?: AnimatedStyle<ViewStyle>;
  nopeOpacity?: AnimatedStyle<ViewStyle>;
  interactive?: boolean;
}

export default function ProfileCard({
  profile,
  currentImageIndex,
  onImageNavigation,
  showActive = false,
  animatedStyle,
  cardStyle = 'front',
  likeOpacity,
  nopeOpacity,
  interactive = false,
}: ProfileCardProps) {
  return (
    <Animated.View style={[styles.card, styles[cardStyle], animatedStyle]}>
      <ImageBackground
        source={{ uri: profile.images[currentImageIndex] }}
        style={styles.cardImage}
        imageStyle={styles.cardImageStyle}
      >
        {interactive && (
          <>
            {/* Image Navigation Areas */}
            <View style={styles.imageNavigationContainer}>
              <TouchableOpacity
                style={styles.imageNavLeft}
                onPress={() => onImageNavigation('prev')}
                activeOpacity={1}
              />
              <TouchableOpacity
                style={styles.imageNavRight}
                onPress={() => onImageNavigation('next')}
                activeOpacity={1}
              />
            </View>

            {/* Image Dots Indicator */}
            <ImageDots total={profile.images.length} activeIndex={currentImageIndex} />

            {/* Like/Nope Labels */}
            {likeOpacity && (
              <Animated.View style={[styles.likeLabel, likeOpacity]}>
                <Image
                  source={require('../../../assets/images/like.png')}
                  style={styles.labelImage}
                  resizeMode="contain"
                />
              </Animated.View>
            )}
            {nopeOpacity && (
              <Animated.View style={[styles.nopeLabel, nopeOpacity]}>
                <Image
                  source={require('../../../assets/images/nope.png')}
                  style={styles.labelImage}
                  resizeMode="contain"
                />
              </Animated.View>
            )}
          </>
        )}

        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.gradient}>
          <ProfileInfo
            name={profile.name}
            age={profile.age}
            bio={profile.bio}
            showActive={showActive}
          />
        </LinearGradient>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_HEIGHT * 0.65,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  front: {
    zIndex: 3,
  },
  second: {
    zIndex: 2,
    top: 10,
  },
  third: {
    zIndex: 1,
    top: 20,
    opacity: 0.8,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardImageStyle: {
    borderRadius: 20,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
    justifyContent: 'flex-end',
    padding: 20,
  },
  imageNavigationContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 1,
  },
  imageNavLeft: {
    flex: 1,
  },
  imageNavRight: {
    flex: 1,
  },
  likeLabel: {
    position: 'absolute',
    top: 50,
    left: 30,
    padding: 0,
    transform: [{ rotate: '-25deg' }],
    zIndex: 100,
    elevation: 100,
  },
  nopeLabel: {
    position: 'absolute',
    top: 50,
    right: 30,
    padding: 0,
    transform: [{ rotate: '25deg' }],
    zIndex: 100,
    elevation: 100,
  },
  labelImage: {
    width: 180,
    height: 180,
  },
});
