import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const LANGUAGES = [
  { code: 'en',    label: 'English',    native: 'English',    flag: '🇬🇧' },
  { code: 'hi',    label: 'Hindi',      native: 'हिन्दी',      flag: '🇮🇳' },
  { code: 'kn',    label: 'Kannada',    native: 'ಕನ್ನಡ',      flag: '🇮🇳' },
  { code: 'ta',    label: 'Tamil',      native: 'தமிழ்',       flag: '🇮🇳' },
  { code: 'te',    label: 'Telugu',     native: 'తెలుగు',      flag: '🇮🇳' },
  { code: 'ml',    label: 'Malayalam',  native: 'മലയാളം',     flag: '🇮🇳' },
  { code: 'mr',    label: 'Marathi',    native: 'मराठी',       flag: '🇮🇳' },
  { code: 'gu',    label: 'Gujarati',   native: 'ગુજરાતી',    flag: '🇮🇳' },
];

export default function LanguageScreen() {
  const [selected, setSelected] = useState('en');

  const handleSelect = (code: string) => {
    setSelected(code);
    Alert.alert(
      'Language Changed',
      `App language set to ${LANGUAGES.find(l => l.code === code)?.label}. Restart the app to apply.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Language</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.hint}>Select your preferred language for the app.</Text>

        <View style={styles.card}>
          {LANGUAGES.map((lang, i) => (
            <React.Fragment key={lang.code}>
              <TouchableOpacity
                style={styles.langRow}
                onPress={() => handleSelect(lang.code)}
                activeOpacity={0.7}
              >
                <Text style={styles.flag}>{lang.flag}</Text>
                <View style={styles.langInfo}>
                  <Text style={styles.langLabel}>{lang.label}</Text>
                  <Text style={styles.langNative}>{lang.native}</Text>
                </View>
                <View style={[
                  styles.radio,
                  selected === lang.code && styles.radioSelected,
                ]}>
                  {selected === lang.code && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
              {i < LANGUAGES.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>🇮🇳</Text>
          <Text style={styles.infoText}>
            CivicSeva supports all major Indian languages. More languages coming soon.
          </Text>
        </View>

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
  hint: { fontSize: 13, color: Colors.gray500, lineHeight: 20, marginBottom: 20 },

  card: {
    backgroundColor: Colors.white, borderRadius: 18, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  langRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 18, paddingVertical: 16,
  },
  flag: { fontSize: 24 },
  langInfo: { flex: 1 },
  langLabel: { fontSize: 14, fontWeight: '600', color: Colors.navy },
  langNative: { fontSize: 12, color: Colors.gray500, marginTop: 2 },
  radio: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: Colors.gray200,
    alignItems: 'center', justifyContent: 'center',
  },
  radioSelected: { borderColor: Colors.orange },
  radioDot: {
    width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.orange,
  },
  divider: { height: 1, backgroundColor: Colors.gray200, marginLeft: 56 },

  infoCard: {
    flexDirection: 'row', gap: 12, alignItems: 'flex-start',
    backgroundColor: Colors.orangeLight, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: Colors.orangeMid,
  },
  infoIcon: { fontSize: 20 },
  infoText: { flex: 1, fontSize: 13, color: Colors.orange, lineHeight: 19, fontWeight: '500' },
});