import ActionButtons from '@/components/molecules/ActionButtons';
import CardStack from '@/components/organisms/CardStack';
import Header from '@/components/organisms/Header';
import { Profile } from '@/components/organisms/ProfileCard';
import { StyleSheet, View } from 'react-native';

interface SwipeTemplateProps {
  profiles: Profile[];
  onRefresh: () => void;
  onSwipeComplete?: (profile: Profile, direction: 'like' | 'nope') => void;
}

export default function SwipeTemplate({
  profiles,
  onRefresh,
  onSwipeComplete,
}: SwipeTemplateProps) {
  const handleLike = () => {
    // Trigger programmatic swipe right
    console.log('Like button pressed');
  };

  const handleNope = () => {
    // Trigger programmatic swipe left
    console.log('Nope button pressed');
  };

  return (
    <View style={styles.container}>
      <Header />
      <CardStack profiles={profiles} onSwipeComplete={onSwipeComplete} />
      <ActionButtons
        onRefresh={onRefresh}
        onNope={handleNope}
        onLike={handleLike}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
});
