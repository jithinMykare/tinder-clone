import ProfileCard, { Profile } from '@/components/organisms/ProfileCard';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;
const ROTATION_ANGLE = 60;

interface CardStackProps {
  profiles: Profile[];
  onSwipeComplete?: (profile: Profile, direction: 'like' | 'nope') => void;
}

export default function CardStack({ profiles, onSwipeComplete }: CardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageIndices, setImageIndices] = useState<{ [key: number]: number }>({});

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);
  const scale = useSharedValue(0.95);
  const secondCardScale = useSharedValue(0.95);
  const thirdCardScale = useSharedValue(0.9);
  const cardOpacity = useSharedValue(1);

  const visibleProfiles = [
    profiles[currentIndex % profiles.length],
    profiles[(currentIndex + 1) % profiles.length],
    profiles[(currentIndex + 2) % profiles.length],
  ];

  const getCurrentImageIndex = (profileIndex: number) => {
    return imageIndices[profileIndex] || 0;
  };

  const handleImageNavigation = (profileIndex: number, direction: 'next' | 'prev') => {
    const profile = profiles[profileIndex % profiles.length];
    const currentImgIndex = getCurrentImageIndex(profileIndex);

    if (direction === 'next' && currentImgIndex < profile.images.length - 1) {
      setImageIndices((prev) => ({ ...prev, [profileIndex]: currentImgIndex + 1 }));
    } else if (direction === 'prev' && currentImgIndex > 0) {
      setImageIndices((prev) => ({ ...prev, [profileIndex]: currentImgIndex - 1 }));
    }
  };

  const handleSwipeComplete = useCallback(
    (direction: 'like' | 'nope') => {
      setIsAnimating(false);
      secondCardScale.value = withSpring(0.95, { damping: 20, stiffness: 90 });
      thirdCardScale.value = withSpring(0.9, { damping: 20, stiffness: 90 });
      cardOpacity.value = withTiming(1, { duration: 200 });

      const swipedProfile = profiles[currentIndex % profiles.length];
      onSwipeComplete?.(swipedProfile, direction);

      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % profiles.length;
        setImageIndices((indices) => {
          const newIndices = { ...indices };
          delete newIndices[prev % profiles.length];
          return newIndices;
        });
        return nextIndex;
      });
    },
    [currentIndex, profiles, onSwipeComplete]
  );

  const panGesture = Gesture.Pan()
    .enabled(!isAnimating)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      rotate.value = interpolate(
        event.translationX,
        [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
        [-ROTATION_ANGLE, 0, ROTATION_ANGLE]
      );

      const progress = Math.min(Math.abs(event.translationX) / SWIPE_THRESHOLD, 1);
      scale.value = interpolate(progress, [0, 1], [0.95, 1]);
      secondCardScale.value = interpolate(progress, [0, 1], [0.95, 1]);
      thirdCardScale.value = interpolate(progress, [0, 1], [0.9, 0.95]);
      cardOpacity.value = interpolate(Math.abs(event.translationX), [0, SWIPE_THRESHOLD * 2], [1, 0.5]);
    })
    .onEnd((event) => {
      const shouldDismiss = Math.abs(event.translationX) > SWIPE_THRESHOLD;

      if (shouldDismiss) {
        const direction = event.translationX > 0 ? 'like' : 'nope';
        runOnJS(setIsAnimating)(true);

        const toValue = event.translationX > 0 ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5;

        translateX.value = withTiming(
          toValue,
          { duration: 400, easing: Easing.out(Easing.cubic) },
          (finished) => {
            if (finished) {
              runOnJS(handleSwipeComplete)(direction);
              translateX.value = 0;
              translateY.value = 0;
              rotate.value = 0;
              scale.value = 0.95;
            }
          }
        );

        translateY.value = withTiming(event.translationY + event.velocityY * 0.1, {
          duration: 400,
          easing: Easing.out(Easing.cubic),
        });

        rotate.value = withTiming(
          event.translationX > 0 ? ROTATION_ANGLE * 1.5 : -ROTATION_ANGLE * 1.5,
          { duration: 400, easing: Easing.out(Easing.cubic) }
        );

        cardOpacity.value = withTiming(0, { duration: 400 });
      } else {
        translateX.value = withSpring(0, { damping: 20, stiffness: 200, mass: 1 });
        translateY.value = withSpring(0, { damping: 20, stiffness: 200, mass: 1 });
        rotate.value = withSpring(0, { damping: 20, stiffness: 200, mass: 1 });
        scale.value = withSpring(0.95, { damping: 20, stiffness: 200, mass: 1 });
        secondCardScale.value = withSpring(0.95, { damping: 20, stiffness: 200, mass: 1 });
        thirdCardScale.value = withSpring(0.9, { damping: 20, stiffness: 200, mass: 1 });
        cardOpacity.value = withSpring(1, { damping: 20, stiffness: 200, mass: 1 });
      }
    });

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotateZ: `${rotate.value}deg` },
    ],
    opacity: cardOpacity.value,
  }));

  const secondCardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: secondCardScale.value }],
  }));

  const thirdCardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: thirdCardScale.value }],
  }));

  const likeOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0, 1]),
  }));

  const nopeOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD, 0], [1, 0]),
  }));

  return (
    <View style={styles.container}>
      {/* Third Card */}
      {visibleProfiles[2] && (
        <ProfileCard
          profile={visibleProfiles[2]}
          currentImageIndex={getCurrentImageIndex((currentIndex + 2) % profiles.length)}
          onImageNavigation={() => { }}
          cardStyle="third"
          animatedStyle={thirdCardAnimatedStyle}
        />
      )}

      {/* Second Card */}
      {visibleProfiles[1] && (
        <ProfileCard
          profile={visibleProfiles[1]}
          currentImageIndex={getCurrentImageIndex((currentIndex + 1) % profiles.length)}
          onImageNavigation={() => { }}
          cardStyle="second"
          animatedStyle={secondCardAnimatedStyle}
        />
      )}

      {/* First Card */}
      <GestureDetector gesture={panGesture}>
        <ProfileCard
          profile={visibleProfiles[0]}
          currentImageIndex={getCurrentImageIndex(currentIndex % profiles.length)}
          onImageNavigation={(direction) =>
            handleImageNavigation(currentIndex % profiles.length, direction)
          }
          showActive
          cardStyle="front"
          animatedStyle={animatedCardStyle}
          likeOpacity={likeOpacity}
          nopeOpacity={nopeOpacity}
          interactive
        />
      </GestureDetector>

      {/* Loading Overlay */}
      {isAnimating && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#FF6B6B" />
        </View>
      )}

      {/* Floating Icons */}
      <Animated.View style={[styles.loveLabel, likeOpacity]}>
        <Image
          source={require('../../../assets/images/love.png')}
          style={styles.iconImage}
          resizeMode="contain"
        />
      </Animated.View>
      <Animated.View style={[styles.crossLabel, nopeOpacity]}>
        <Image
          source={require('../../../assets/images/cross.png')}
          style={styles.iconImage}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loveLabel: {
    position: 'absolute',
    bottom: -30,
    left: 100,
    zIndex: 10,
  },
  crossLabel: {
    position: 'absolute',
    bottom: -30,
    right: 100,
    zIndex: 10,
  },
  iconImage: {
    width: 80,
    height: 80,
  },
});
