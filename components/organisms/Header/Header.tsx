import { Image, StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Image source={require('../../../assets/images/icon.png')} style={styles.logoImage} />
      <Text style={styles.logo}>tinder</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    gap: 8,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  logoImage: {
    width: 35,
    height: 35,
  },
});
