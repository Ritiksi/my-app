import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

/**
 * Ritik component - improved card UI for Expo app
 */
const Ritik = ({ name = 'Ritik' }) => {
  return (
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} start={[0,0]} end={[1,1]} style={styles.screen}>
      <BlurView intensity={60} tint="default" style={styles.cardWrapper}>
        <View style={styles.card}>
          <Text style={styles.title}>Hello {name}</Text>
        </View>
      </BlurView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  screen: {
    width: '100%',
    minHeight: 360,
    backgroundColor: '#F6F7FB',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    width: '85%',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  cardWrapper: {
    width: '85%',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
  },
  title: {
    color: '#6200EE',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default Ritik;
