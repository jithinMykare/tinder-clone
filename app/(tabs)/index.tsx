import { Profile } from '@/components/organisms/ProfileCard';
import SwipeTemplate from '@/components/templates/SwipeTemplate';
import { PROFILES } from '@/data/profiles';

export default function HomeScreen() {
  const handleRefresh = () => {
    console.log('Refresh profiles');
  };

  const handleSwipeComplete = (profile: Profile, direction: 'like' | 'nope') => {
    console.log(`Swiped ${direction} on ${profile.name}`);
  };

  return (
    <SwipeTemplate
      profiles={PROFILES}
      onRefresh={handleRefresh}
      onSwipeComplete={handleSwipeComplete}
    />
  );
}
