import Dot from '@/components/atoms/Dot';
import { StyleSheet, View } from 'react-native';

interface ImageDotsProps {
  total: number;
  activeIndex: number;
}

export default function ImageDots({ total, activeIndex }: ImageDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <Dot key={index} active={index === activeIndex} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 10,
    zIndex: 2,
  },
});
