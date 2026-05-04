import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SlotSetupScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Slot setup coming soon</Text>
      <Text style={styles.sub}>Choose mushroom variety, substrate, inoculation date</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
  },
  sub: {
    fontSize: 14,
    color: '#636e72',
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
