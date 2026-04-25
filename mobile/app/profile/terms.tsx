import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content: `By downloading, installing, or using the CivicSeva mobile application ("App"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.\n\nThese Terms apply to all users of the App, including citizens who report issues and authorities who manage them.`,
  },
  {
    title: '2. Use of the App',
    content: `CivicSeva is designed to help citizens report civic issues to local municipal authorities. You agree to use the App only for lawful purposes and in a manner that does not infringe the rights of others.\n\nYou must not submit false, misleading, or duplicate reports. Misuse of the platform may result in account suspension.`,
  },
  {
    title: '3. User Accounts',
    content: `You must register with a valid Indian mobile number. You are responsible for maintaining the confidentiality of your account and for all activities that occur under your account.\n\nYou must immediately notify us of any unauthorized use of your account at support@civicseva.in.`,
  },
  {
    title: '4. Content You Submit',
    content: `When you submit a report (including photos, descriptions, and location data), you grant CivicSeva a non-exclusive, royalty-free license to use, store, and display that content for the purpose of resolving civic issues.\n\nYou must not submit content that is defamatory, obscene, or violates any person's privacy or intellectual property rights.`,
  },
  {
    title: '5. Location Data',
    content: `The App collects your GPS location when you submit a report. This data is used solely to identify the location of the civic issue and route it to the correct municipal authority.\n\nLocation data is not shared with third parties for advertising or commercial purposes.`,
  },
  {
    title: '6. Limitation of Liability',
    content: `CivicSeva is a platform that facilitates communication between citizens and authorities. We do not guarantee that any reported issue will be resolved within a specific timeframe, or that the relevant authority will take action.\n\nWe are not liable for any damages arising from your use or inability to use the App.`,
  },
  {
    title: '7. Changes to Terms',
    content: `We reserve the right to update these Terms at any time. We will notify you of significant changes through the App. Continued use of the App after changes constitutes acceptance of the new Terms.`,
  },
  {
    title: '8. Governing Law',
    content: `These Terms are governed by the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.`,
  },
  {
    title: '9. Contact',
    content: `For any questions regarding these Terms, please contact us at:\n\nEmail: legal@civicseva.in\nAddress: CivicSeva Technologies Pvt. Ltd., Bengaluru, Karnataka, India — 560001`,
  },
];

export default function TermsScreen() {
  const [openSection, setOpenSection] = useState<number | null>(0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms of Service</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.metaCard}>
          <Text style={styles.metaEmoji}>📄</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.metaTitle}>CivicSeva Terms of Service</Text>
            <Text style={styles.metaDate}>Last updated: 1 April 2025 · Version 1.0</Text>
          </View>
        </View>

        <Text style={styles.intro}>
          Please read these terms carefully before using CivicSeva. By using the app, you agree to these terms.
        </Text>

        {SECTIONS.map((section, i) => (
          <TouchableOpacity
            key={i}
            style={styles.sectionCard}
            onPress={() => setOpenSection(openSection === i ? null : i)}
            activeOpacity={0.8}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.chevron}>{openSection === i ? '▲' : '▼'}</Text>
            </View>
            {openSection === i && (
              <Text style={styles.sectionContent}>{section.content}</Text>
            )}
          </TouchableOpacity>
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerText}>
            By using CivicSeva, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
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

  metaCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.navy, borderRadius: 18, padding: 20, marginBottom: 16,
  },
  metaEmoji: { fontSize: 32 },
  metaTitle: { fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 4 },
  metaDate: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },

  intro: {
    fontSize: 13, color: Colors.gray500, lineHeight: 20, marginBottom: 20,
  },

  sectionCard: {
    backgroundColor: Colors.white, borderRadius: 14, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: Colors.gray200,
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  sectionTitle: { flex: 1, fontSize: 14, fontWeight: '700', color: Colors.navy, paddingRight: 8 },
  chevron: { fontSize: 10, color: Colors.gray400 },
  sectionContent: {
    fontSize: 13, color: Colors.gray500, lineHeight: 21, marginTop: 12,
  },

  footerCard: {
    backgroundColor: Colors.greenLight, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: Colors.greenMid, marginTop: 8,
  },
  footerText: { fontSize: 13, color: Colors.green, lineHeight: 20, fontWeight: '500' },
});