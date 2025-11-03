import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Bai4() {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=5' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Nguyễn Văn A</Text>
      <Text style={styles.job}>Frontend Developer</Text>
      <Text style={styles.contact}>📧 nguyenvana@example.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8, // cho Android
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  job: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 8,
  },
  contact: {
    fontSize: 14,
    color: '#007AFF',
  },
});
