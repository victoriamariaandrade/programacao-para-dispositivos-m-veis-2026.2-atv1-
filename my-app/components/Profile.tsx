import { View, Text, Image, StyleSheet } from 'react-native';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/minha-foto.jpg')}
        style={styles.image}
      />

      <Text style={styles.name}>Victória</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },

  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
  },
});