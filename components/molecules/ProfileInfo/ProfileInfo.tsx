import Badge from '@/components/atoms/Badge';
import { StyleSheet, Text, View } from 'react-native';

interface ProfileInfoProps {
  name: string;
  age: number;
  bio: string;
  showActive?: boolean;
}

export default function ProfileInfo({
  name,
  age,
  bio,
  showActive = false,
}: ProfileInfoProps) {
  return (
    <View style={styles.container}>
      {showActive && <Badge text="Active" />}
      <Text style={styles.name}>
        {name}, {age}
      </Text>
      <Text style={styles.bio}>{bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  bio: {
    fontSize: 18,
    color: '#fff',
  },
});
