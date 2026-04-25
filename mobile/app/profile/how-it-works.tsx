import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const STEPS = [
  {
    num: '1', emoji: '📸', title: 'Spot an Issue',
    desc: 'Notice a pothole, overflowing garbage bin, broken streetlight, or water leak? Open CivicSeva and tap Report.',
    color: Colors.orange,
  },
  {
    num: '2', emoji: '📍', title: 'Pin the Location',
    desc: 'Your GPS location is automatically detected. You can also add a landmark to help authorities find it faster.',
    color: Colors.green,
  },
  {
    num: '3', emoji: '📷', title: 'Add a Photo',
    desc: 'Take a clear photo of the issue. A good photo helps authorities understand the severity and act quickly.',
    color: Colors.orange,
  },
  {
    num: '4', emoji: '📤', title: 'Submit the Report',
    desc: 'Your report is instantly sent to the right municipal authority — no calls, no forms, no waiting in queues.',
    color: Colors.green,
  },
  {
    num: '5', emoji: '🔔', title: 'Get Real-time Updates',
    desc: 'Track your report from Pending → Assigned → In Progress → Resolved. You get a notification at every step.',
    color: Colors.orange,
  },
  {
    num: '6', emoji: '✅', title: 'Issue Resolved!',
    desc: 'Once resolved, your Civic Score goes up. The more you report, the more impact you have on your community.',
    color: Colors.green,
  },
];

const ISSUE_TYPES = [
  { emoji: '🕳️', label: 'Potholes'     },
  { emoji: '🗑️', label: 'Garbage'      },
  { emoji: '💧', label: 'Water Leaks'  },
  { emoji: '💡', label: 'Streetlights' },
  { emoji: '🚧', label: 'Road Damage'  },
  { emoji: '🌊', label: 'Drainage'     },
];

export default function HowItWorksScreen() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>How It Works</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroDecor} />
          <Text style={styles.heroEmoji}>🏛️</Text>
          <Text style={styles.heroTitle}>CivicSeva in 6 Steps</Text>
          <Text style={styles.heroSub}>
            Report any civic issue in under 60 seconds. We handle the rest.
          </Text>
        </View>

        {/* Steps */}
        {STEPS.map((step, i) => (
          <View key={step.num} style={styles.stepRow}>
            <View style={styles.stepLeft}>
              <View style={[styles.stepCircle, { backgroundColor: step.color }]}>
                <Text style={styles.stepNum}>{step.num}</Text>
              </View>
              {i < STEPS.length - 1 && (
                <View style={[styles.stepLine, { backgroundColor: step.color + '40' }]} />
              )}
            </View>
            <View style={styles.stepCard}>
              <Text style={styles.stepEmoji}>{step.emoji}</Text>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDesc}>{step.desc}</Text>
            </View>
          </View>
        ))}

        {/* Issue types */}
        <View style={styles.typesSection}>
          <Text style={styles.typesSectionTitle}>What can you report?</Text>
          <View style={styles.typesGrid}>
            {ISSUE_TYPES.map((t) => (
              <View key={t.label} style={styles.typeChip}>
                <Text style={styles.typeEmoji}>{t.emoji}</Text>
                <Text style={styles.typeLabel}>{t.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => router.back()}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaBtnText}>Start Reporting →</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.offWhite },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: Colors.white, paddingTop: 56, paddingBottom: 16,
    paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: Colors.gray200,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.gray50,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.gray200,
  },
  backArrow: { fontSize: 18, color: Colors.gray800 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: Colors.navy },

  scroll: { padding: 20 },

  hero: {
    backgroundColor: Colors.navy, borderRadius: 24, padding: 28,
    alignItems: 'center', marginBottom: 32, overflow: 'hidden',
  },
  heroDecor: {
    position: 'absolute', top: -40, right: -40,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.orange, opacity: 0.1,
  },
  heroEmoji: { fontSize: 40, marginBottom: 12 },
  heroTitle: { fontSize: 22, fontWeight: '800', color: Colors.white, marginBottom: 8 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.65)', textAlign: 'center', lineHeight: 20 },

  stepRow: { flexDirection: 'row', gap: 16, marginBottom: 4 },
  stepLeft: { alignItems: 'center', width: 36 },
  stepCircle: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  stepNum: { fontSize: 15, fontWeight: '800', color: Colors.white },
  stepLine: { width: 2, flex: 1, minHeight: 20, marginVertical: 4 },
  stepCard: {
    flex: 1, backgroundColor: Colors.white, borderRadius: 16,
    padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  stepEmoji: { fontSize: 24, marginBottom: 6 },
  stepTitle: { fontSize: 15, fontWeight: '700', color: Colors.navy, marginBottom: 6 },
  stepDesc: { fontSize: 13, color: Colors.gray500, lineHeight: 20 },

  typesSection: {
    backgroundColor: Colors.white, borderRadius: 18, padding: 20,
    marginBottom: 20, marginTop: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  typesSectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.navy, marginBottom: 14 },
  typesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  typeChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.gray50, borderRadius: 20,
    paddingVertical: 7, paddingHorizontal: 14,
    borderWidth: 1, borderColor: Colors.gray200,
  },
  typeEmoji: { fontSize: 16 },
  typeLabel: { fontSize: 12, fontWeight: '600', color: Colors.gray800 },

  ctaBtn: {
    backgroundColor: Colors.orange, borderRadius: 50, paddingVertical: 17,
    alignItems: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 8,
  },
  ctaBtnText: { fontSize: 16, fontWeight: '700', color: Colors.white, letterSpacing: 0.3 },
});