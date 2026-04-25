import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, TextInput, StatusBar, Alert,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

export default function EditProfileScreen() {
  const [name,  setName]  = useState('Arjun Sharma');
  const [email, setEmail] = useState('arjun@email.com');
  const [city,  setCity]  = useState('Bengaluru');
  const [phone] = useState('+91 98765 43210'); // phone is read-only (OTP-verified)
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!name.trim()) { Alert.alert('Name cannot be empty'); return; }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      Alert.alert('Profile Updated', 'Your details have been saved.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }, 900);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <TouchableOpacity style={styles.changePhotoBtn}>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Fields */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Info</Text>

          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your full name"
            placeholderTextColor={Colors.gray400}
          />

          <Text style={styles.fieldLabel}>Mobile Number</Text>
          <View style={styles.inputDisabled}>
            <Text style={styles.inputDisabledText}>{phone}</Text>
            <View style={styles.verifiedPill}>
              <Text style={styles.verifiedText}>✓ Verified</Text>
            </View>
          </View>
          <Text style={styles.fieldHint}>Mobile number cannot be changed here</Text>

          <Text style={styles.fieldLabel}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor={Colors.gray400}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>City</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Your city"
            placeholderTextColor={Colors.gray400}
          />
        </View>

        {/* Save button */}
        <TouchableOpacity
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>{saving ? 'Saving...' : 'Save Changes'}</Text>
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
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: Colors.gray50, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.gray200,
  },
  backArrow: { fontSize: 18, color: Colors.gray800 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: Colors.navy },

  scroll: { padding: 20 },

  avatarSection: { alignItems: 'center', marginBottom: 28, marginTop: 8 },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: Colors.orange, alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 12, elevation: 8, marginBottom: 12,
  },
  avatarEmoji: { fontSize: 42 },
  changePhotoBtn: {
    backgroundColor: Colors.orangeLight, borderRadius: 20,
    paddingVertical: 7, paddingHorizontal: 18,
    borderWidth: 1, borderColor: Colors.orangeMid,
  },
  changePhotoText: { fontSize: 13, fontWeight: '700', color: Colors.orange },

  section: {
    backgroundColor: Colors.white, borderRadius: 18, padding: 20,
    marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  sectionTitle: {
    fontSize: 13, fontWeight: '700', color: Colors.gray500,
    textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 16,
  },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.navy, marginBottom: 7 },
  input: {
    borderWidth: 1.5, borderColor: Colors.gray200, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 13,
    fontSize: 14, color: Colors.gray800, marginBottom: 16,
    backgroundColor: Colors.white,
  },
  inputDisabled: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1.5, borderColor: Colors.gray200, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 13,
    backgroundColor: Colors.gray50, marginBottom: 4,
  },
  inputDisabledText: { fontSize: 14, color: Colors.gray500 },
  verifiedPill: {
    backgroundColor: Colors.greenLight, borderRadius: 20,
    paddingVertical: 3, paddingHorizontal: 10,
    borderWidth: 1, borderColor: Colors.greenMid,
  },
  verifiedText: { fontSize: 11, fontWeight: '700', color: Colors.green },
  fieldHint: { fontSize: 11, color: Colors.gray400, marginBottom: 16 },

  saveBtn: {
    backgroundColor: Colors.orange, borderRadius: 50, paddingVertical: 17,
    alignItems: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 8,
  },
  saveBtnDisabled: { backgroundColor: Colors.gray200, shadowOpacity: 0, elevation: 0 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: Colors.white, letterSpacing: 0.3 },
});