import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const logoScale   = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY       = useRef(new Animated.Value(16)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const barWidth     = useRef(new Animated.Value(0)).current;
  const bottomOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    StatusBar.setBarStyle('light-content');

    // 1. Logo pops in
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.spring(logoScale,   { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
      ]),
    ]).start();

    // 2. Brand name slides up
    Animated.sequence([
      Animated.delay(650),
      Animated.parallel([
        Animated.timing(titleOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(titleY,       { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
    ]).start();

    // 3. Tagline fades in
    Animated.sequence([
      Animated.delay(900),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
    ]).start();

    // 4. Bottom section fades in
    Animated.sequence([
      Animated.delay(1000),
      Animated.timing(bottomOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();

    // 5. Loading bar fills
    Animated.sequence([
      Animated.delay(1100),
      Animated.timing(barWidth, {
        toValue: width * 0.44,
        duration: 1600,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      router.replace('/(auth)/welcome');
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.navy} />

      {/* ── Decorative background blobs ── */}
      <View style={styles.blobTopRight} />
      <View style={styles.blobBottomLeft} />

      {/* ── Corner brackets ── */}
      <View style={[styles.corner, styles.cornerTL]} />
      <View style={[styles.corner, styles.cornerBR]} />

      {/* ── Centered content column ── */}
      <View style={styles.centerCol}>

        {/* Logo block */}
        <Animated.View style={[styles.logoWrap, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
          {/* Outer glow ring */}
          <View style={styles.logoGlow} />
          {/* Icon box */}
          <View style={styles.logoBox}>
            <View style={styles.logoInner}>
              <Text style={styles.logoEmoji}>🏛️</Text>
            </View>
          </View>
        </Animated.View>

        {/* Brand name */}
        <Animated.View style={{ opacity: titleOpacity, transform: [{ translateY: titleY }], alignItems: 'center', marginTop: 28 }}>
          <Text style={styles.brandName}>
            Civic<Text style={styles.brandAccent}>Seva</Text>
          </Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
          Serving the community by{'\n'}improving civic issues
        </Animated.Text>

        {/* Tricolor divider */}
        <Animated.View style={[styles.tricolor, { opacity: taglineOpacity }]}>
          <View style={[styles.triSlice, { backgroundColor: '#FF9933' }]} />
          <View style={[styles.triSlice, { backgroundColor: '#FFFFFF', opacity: 0.6 }]} />
          <View style={[styles.triSlice, { backgroundColor: '#138808' }]} />
        </Animated.View>

        {/* Loading bar */}
        <Animated.View style={{ opacity: bottomOpacity, alignItems: 'center', marginTop: 40 }}>
          <View style={styles.barTrack}>
            <Animated.View style={[styles.barFill, { width: barWidth }]} />
          </View>
          <Text style={styles.loadingText}>Loading...</Text>
        </Animated.View>

      </View>

      {/* ── Fixed bottom label ── */}
      <Animated.Text style={[styles.madeIn, { opacity: bottomOpacity }]}>
        🇮🇳 Made for India
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Background blobs
  blobTopRight: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: Colors.orange,
    opacity: 0.09,
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: -120,
    left: -80,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: Colors.green,
    opacity: 0.1,
  },

  // Corner brackets
  corner: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  cornerTL: {
    top: 56,
    left: 24,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 10,
  },
  cornerBR: {
    bottom: 72,
    right: 24,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 10,
  },

  // Single centered flex column — everything stacks cleanly
  centerCol: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 24,
  },

  // Logo
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: Colors.orange,
    opacity: 0.15,
  },
  logoBox: {
    width: 108,
    height: 108,
    borderRadius: 30,
    backgroundColor: Colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 18,
  },
  logoInner: {
    width: 76,
    height: 76,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 36,
  },

  // Brand
  brandName: {
    fontSize: 40,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 1.5,
  },
  brandAccent: {
    color: Colors.orangeMid,
  },

  // Tagline
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
    letterSpacing: 0.4,
  },

  // Tricolor stripe
  tricolor: {
    flexDirection: 'row',
    marginTop: 24,
    borderRadius: 4,
    overflow: 'hidden',
    height: 3,
    width: 64,
  },
  triSlice: {
    flex: 1,
  },

  // Loading bar
  barTrack: {
    width: width * 0.44,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.orange,
    borderRadius: 10,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 11,
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // Bottom
  madeIn: {
    position: 'absolute',
    bottom: 40,
    fontSize: 12,
    color: 'rgba(255,255,255,0.35)',
    letterSpacing: 0.5,
  },
});