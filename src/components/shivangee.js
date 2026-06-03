import React, { useState, useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

/**
 * Shivangee component - enhanced interactive UI component
 * Features: Animated cards, gradient backgrounds, blur effects
 */
const Shivangee = ({ name = 'Shivangee', theme = 'purple' }) => {
  const [isPressed, setIsPressed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    setIsPressed(!isPressed);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const gradientColors = theme === 'purple' 
    ? ['#667eea', '#764ba2', '#f093fb']
    : ['#fa709a', '#fee140', '#30b0ca'];

  return (
    <LinearGradient colors={gradientColors} start={[0, 0]} end={[1, 1]} style={styles.screen}>
      <BlurView intensity={50} tint="default" style={styles.cardWrapper}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity onPress={handlePress}>
            <Text style={styles.title}>Hello {name}</Text>
            <Text style={styles.subtitle}>Interactive Component</Text>
            <Text style={styles.description}>
              {isPressed ? '✓ You tapped me!' : 'Tap to interact'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </BlurView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  screen: {
    width: '100%',
    minHeight: 300,
    backgroundColor: '#F6F7FB',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    borderRadius: 16,
    width: '85%',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  cardWrapper: {
    width: '85%',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
  },
  title: {
    color: '#667eea',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#764ba2',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    color: '#666666',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default Shivangee;