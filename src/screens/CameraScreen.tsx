import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CameraScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📸 Camera coming soon</Text>
      <Text style={styles.sub}>Photo capture → matrix overlay → slot tagging</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  sub: {
    fontSize: 14,
    color: '#b2bec3',
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
