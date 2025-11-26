import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

export default function SplashScreen() {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Fade in and scale animation
    opacity.value = withTiming(1, { duration: 4000 });
    scale.value = withSequence(
      withSpring(1.2, { damping: 10, stiffness: 100 }),
      withSpring(1, { damping: 8, stiffness: 80 })
    );

    // Pulse animation
    setTimeout(() => {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.05, { duration: 8000 }),
          withTiming(1, { duration: 8000 })
        ),
        -1,
        true
      );
    }, 8000);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, animatedStyle]}>
        <Image
          source={require('../../../assets/images/tinder-icon-white.png')}
          style={{ width: 100, height: 100 }}
        />
        <Text style={styles.iconText}>tinder</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconText: {
    color: '#fff',
    fontSize: 50,
    fontWeight: 'bold',
  },
});
