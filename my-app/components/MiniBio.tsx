import { View, Text, StyleSheet } from 'react-native';
import Profile from './Profile';

export default function MiniBio() {
  return (
    <View style={styles.container}>
      <Profile />

      <Text style={styles.bio}>
        Estudante de tecnologia, buscando novas aréas de conhecimento.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },

  bio: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
});