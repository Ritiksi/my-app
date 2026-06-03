import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Shivangee() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        <Text style={styles.name}>SHIVANGEE</Text>
        {'\n'}Your name appears highlighted and bold here.
      </Text>
      <Text style={styles.message}>
        This section has a white background and is designed to display below the Ritik component.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#222222',
    lineHeight: 30,
  },
  name: {
    fontWeight: '800',
    color: '#1a73e8',
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  message: {
    marginTop: 14,
    fontSize: 16,
    color: '#555555',
    lineHeight: 24,
  },
});
