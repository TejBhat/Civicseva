import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, TextInput, Alert,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const BUG_CATEGORIES = [
  { id: 'crash',   label: 'App Crash',           emoji: '💥' },
  { id: 'ui',      label: 'UI / Display Issue',  emoji: '🖥️' },
  { id: 'camera',  label: 'Camera / Photo',      emoji: '📷' },
  { id: 'gps',     label: 'Location / GPS',      emoji: '📍' },
  { id: 'otp',     label: 'OTP / Login',         emoji: '🔐' },
  { id: 'other',   label: 'Other',               emoji: '🐛' },
];

export default function ReportBugScreen() {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = () => {
    if (!category) { Alert.alert('Please select a bug category'); return; }
    if (!description.trim()) { Alert.alert('Please describe the bug'); return; }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setCategory(''); setDescription(''); setSteps('');
      Alert.alert(
        '🐛 Bug Reported!',
        'Thanks for helping us improve CivicSeva. Our team will investigate this.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }, 1000);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report a Bug</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        <View style={styles.heroBanner}>
          <Text style={styles.heroEmoji}>🐛</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Found a bug?</Text>
            <Text style={styles.heroSub}>Help us fix it by sharing the details below.</Text>
          </View>
        </View>

        {/* Category */}
        <Text style={styles.sectionLabel}>Bug Category</Text>
        <View style={styles.categoryGrid}>
          {BUG_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.categoryCard, category === cat.id && styles.categoryCardSelected]}
              onPress={() => setCategory(cat.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              <Text style={[styles.categoryLabel, category === cat.id && styles.categoryLabelSelected]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description */}
        <Text style={styles.sectionLabel}>Describe the Bug</Text>
        <View style={styles.formCard}>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="What went wrong? What did you expect to happen?"
            placeholderTextColor={Colors.gray400}
            multiline numberOfLines={4} textAlignVertical="top"
          />
        </View>

        {/* Steps to reproduce */}
        <Text style={styles.sectionLabel}>Steps to Reproduce <Text style={styles.optional}>(optional)</Text></Text>
        <View style={styles.formCard}>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={steps}
            onChangeText={setSteps}
            placeholder="1. Open the app&#10;2. Tap on Report&#10;3. ..."
            placeholderTextColor={Colors.gray400}
            multiline numberOfLines={4} textAlignVertical="top"
          />
        </View>

        {/* Device info auto-collected notice */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>📱</Text>
          <Text style={styles.infoText}>
            Basic device info (OS version, app version) is automatically attached to help us debug faster.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, sending && styles.submitBtnDisabled]}
          onPress={handleSubmit} disabled={sending} activeOpacity={0.85}
        >
          <Text style={styles.submitBtnText}>{sending ? 'Submitting...' : '📤 Submit Bug Report'}</Text>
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

  heroBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.orangeLight, borderRadius: 16, padding: 18,
    borderWidth: 1, borderColor: Colors.orangeMid, marginBottom: 24,
  },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy, marginBottom: 3 },
  heroSub: { fontSize: 13, color: Colors.gray500 },

  sectionLabel: {
    fontSize: 12, fontWeight: '700', color: Colors.gray500,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12,
  },
  optional: { color: Colors.gray400, fontWeight: '400', textTransform: 'none', letterSpacing: 0 },

  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  categoryCard: {
    width: '30%', backgroundColor: Colors.white, borderRadius: 14, padding: 14,
    alignItems: 'center', gap: 6, borderWidth: 1.5, borderColor: Colors.gray200,
  },
  categoryCardSelected: { borderColor: Colors.orange, backgroundColor: Colors.orangeLight },
  categoryEmoji: { fontSize: 24 },
  categoryLabel: { fontSize: 11, fontWeight: '600', color: Colors.gray800, textAlign: 'center' },
  categoryLabelSelected: { color: Colors.orange },

  formCard: {
    backgroundColor: Colors.white, borderRadius: 16, padding: 4, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  input: {
    borderWidth: 1.5, borderColor: Colors.gray200, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14, color: Colors.gray800, backgroundColor: Colors.white,
  },
  textArea: { height: 110 },

  infoCard: {
    flexDirection: 'row', gap: 12, alignItems: 'flex-start',
    backgroundColor: Colors.greenLight, borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: Colors.greenMid, marginBottom: 24,
  },
  infoIcon: { fontSize: 18 },
  infoText: { flex: 1, fontSize: 12, color: Colors.green, lineHeight: 18 },

  submitBtn: {
    backgroundColor: Colors.orange, borderRadius: 50, paddingVertical: 17, alignItems: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 8,
  },
  submitBtnDisabled: { backgroundColor: Colors.gray200, shadowOpacity: 0, elevation: 0 },
  submitBtnText: { fontSize: 16, fontWeight: '700', color: Colors.white, letterSpacing: 0.3 },
});