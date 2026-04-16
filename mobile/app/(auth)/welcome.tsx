import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Animated,
  StatusBar,
  ViewToken,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    emoji: '📸',
    title: 'Spot an Issue?',
    subtitle: 'Snap a photo of any civic problem — pothole, garbage, broken streetlight, water leak.',
    accent: Colors.orange,
    bg: Colors.orangeLight,
  },
  {
    id: '2',
    emoji: '📍',
    title: 'Pin the Location',
    subtitle: 'GPS auto-captures where you are. Add a quick description and submit in seconds.',
    accent: Colors.green,
    bg: Colors.greenLight,
  },
  {
    id: '3',
    emoji: '✅',
    title: 'Track Until Fixed',
    subtitle: 'Get real-time updates as authorities respond. Know when your street gets better.',
    accent: Colors.orange,
    bg: Colors.orangeLight,
  },
];

export default function WelcomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
    } else {
      router.push('/(auth)/login');
    }
  };

  const handleSkip = () => {
    router.push('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Skip */}
      {activeIndex < slides.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* Illustration area */}
            <View style={[styles.illustrationWrap, { backgroundColor: item.bg }]}>
              {/* Background circle */}
              <View style={[styles.illustCircle, { backgroundColor: item.accent, opacity: 0.1 }]} />

              {/* Decorative card behind */}
              <View style={styles.cardShadow} />

              {/* Main card */}
              <View style={styles.illustCard}>
                <Text style={styles.illustEmoji}>{item.emoji}</Text>

                {/* Mock UI inside card */}
                <View style={styles.mockRow}>
                  <View style={[styles.mockBar, { width: '60%', backgroundColor: item.accent, opacity: 0.3 }]} />
                  <View style={[styles.mockDot, { backgroundColor: item.accent }]} />
                </View>
                <View style={styles.mockRow}>
                  <View style={[styles.mockBar, { width: '40%', backgroundColor: Colors.gray200 }]} />
                </View>
                <View style={[styles.mockChip, { backgroundColor: item.bg, borderColor: item.accent }]}>
                  <View style={[styles.mockChipDot, { backgroundColor: item.accent }]} />
                  <View style={[styles.mockBar, { width: 60, backgroundColor: item.accent, opacity: 0.4 }]} />
                </View>
              </View>

              {/* Floating badge */}
              <View style={[styles.floatBadge, { borderColor: item.accent }]}>
                <Text style={[styles.floatBadgeText, { color: item.accent }]}>
                  {item.id === '1' ? '🔴 Reported' : item.id === '2' ? '📍 Pinned' : '✅ Resolved'}
                </Text>
              </View>
            </View>

            {/* Text content */}
            <View style={styles.textBlock}>
              <Text style={[styles.slideTitle, { color: item.accent }]}>{item.title}</Text>
              <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dotsRow}>
        {slides.map((_, i) => {
          const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 24, 8],
            extrapolate: 'clamp',
          });
          const dotColor = scrollX.interpolate({
            inputRange,
            outputRange: [Colors.gray200, slides[i].accent, Colors.gray200],
            extrapolate: 'clamp',
          });
          return (
            <Animated.View
              key={i}
              style={[styles.dot, { width: dotWidth, backgroundColor: dotColor }]}
            />
          );
        })}
      </View>

      {/* CTA Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: slides[activeIndex].accent }]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextBtnText}>
            {activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <Text style={styles.nextArrow}>
            {activeIndex === slides.length - 1 ? '🚀' : '→'}
          </Text>
        </TouchableOpacity>

        {activeIndex === slides.length - 1 && (
          <TouchableOpacity onPress={() => router.push('/(auth)/login')} style={styles.loginLink}>
            <Text style={styles.loginLinkText}>
              Already have an account?{' '}
              <Text style={{ color: Colors.orange, fontWeight: '700' }}>Log in</Text>
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  skipBtn: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: Colors.gray50,
  },
  skipText: {
    fontSize: 13,
    color: Colors.gray500,
    fontWeight: '600',
  },

  slide: {
    width,
    paddingTop: 60,
    alignItems: 'center',
  },

  illustrationWrap: {
    width: width * 0.82,
    height: height * 0.38,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  illustCircle: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    bottom: -60,
    right: -60,
  },
  cardShadow: {
    position: 'absolute',
    width: 180,
    height: 200,
    backgroundColor: 'rgba(0,0,0,0.06)',
    borderRadius: 20,
    top: 50,
    transform: [{ rotate: '6deg' }],
  },
  illustCard: {
    width: 180,
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    zIndex: 2,
  },
  illustEmoji: {
    fontSize: 36,
    marginBottom: 16,
  },
  mockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  mockBar: {
    height: 8,
    borderRadius: 4,
  },
  mockDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  mockChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  mockChipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  floatBadge: {
    position: 'absolute',
    top: 24,
    right: 20,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  floatBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  textBlock: {
    paddingHorizontal: 32,
    paddingTop: 36,
    alignItems: 'center',
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  slideSubtitle: {
    fontSize: 15,
    color: Colors.gray500,
    textAlign: 'center',
    lineHeight: 23,
  },

  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 32,
    marginBottom: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },

  bottomSection: {
    paddingHorizontal: 28,
    paddingBottom: 48,
    paddingTop: 16,
    gap: 14,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 17,
    borderRadius: 50,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  nextArrow: {
    fontSize: 16,
  },

  loginLink: {
    alignItems: 'center',
  },
  loginLinkText: {
    fontSize: 14,
    color: Colors.gray500,
  },
});