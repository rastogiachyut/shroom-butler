import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useAppStore } from '../store/appStore';
import type { Tent } from '../types';

export default function HomeScreen({ navigation }: any) {
  const tents = useAppStore((s) => s.tents);
  const addTent = useAppStore((s) => s.addTent);

  const renderTent = ({ item }: { item: Tent }) => (
    <TouchableOpacity
      style={styles.tentCard}
      onPress={() => navigation.navigate('Tent', { tentId: item.id })}
      activeOpacity={0.7}
    >
      <Text style={styles.tentName}>{item.name}</Text>
      <Text style={styles.tentMeta}>
        {item.rows}×{item.columns} grid · {item.slots.length} slots
      </Text>
      <Text style={styles.tentMeta}>
        {item.slots.filter((s) => s.status !== 'empty').length} active
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {tents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🍄</Text>
          <Text style={styles.emptyTitle}>No tents yet</Text>
          <Text style={styles.emptySub}>
            Set up your first Martha tent to start tracking your grows
          </Text>
        </View>
      ) : (
        <FlatList
          data={tents}
          renderItem={renderTent}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Camera')}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+ Add Martha Tent</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  list: {
    padding: 16,
  },
  tentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tentName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 4,
  },
  tentMeta: {
    fontSize: 14,
    color: '#636e72',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 16,
    color: '#636e72',
    textAlign: 'center',
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: '#00b894',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
