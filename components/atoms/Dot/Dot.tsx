import { StyleSheet, View } from 'react-native';

interface DotProps {
  active?: boolean;
}

export default function Dot({ active = false }: DotProps) {
  return <View style={[styles.dot, active && styles.activeDot]} />;
}

const styles = StyleSheet.create({
  dot: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 2,
  },
  activeDot: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
});
