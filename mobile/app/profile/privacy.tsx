import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const SECTIONS = [
  {
    icon: '📋',
    title: 'What Data We Collect',
    content: `We collect the following information when you use CivicSeva:\n\n• Mobile number (for authentication)\n• Name and profile details (optional)\n• GPS location (when you submit a report)\n• Photos you attach to reports\n• Report descriptions and comments\n• Device type and OS version (for bug fixing)\n• App usage analytics (anonymised)`,
  },
  {
    icon: '🎯',
    title: 'How We Use Your Data',
    content: `Your data is used solely for:\n\n• Routing your reports to the correct municipal authority\n• Sending you status update notifications\n• Improving app performance and fixing bugs\n• Generating anonymised civic data for public dashboards\n\nWe do NOT use your data for advertising or sell it to third parties.`,
  },
  {
    icon: '📍',
    title: 'Location Data',
    content: `Location is only accessed when you submit a report — we do not track your location in the background.\n\nYour GPS coordinates are used to identify the issue location and assign it to the correct ward authority. Precise coordinates are visible to the assigned authority and anonymised in public reports.`,
  },
  {
    icon: '📷',
    title: 'Photos & Media',
    content: `Photos you upload are stored securely on our servers and shared with the assigned municipal authority to help them identify and resolve the issue.\n\nPhotos may be used in anonymised public dashboards to show issue resolution progress. Your name or personal details are not attached to public-facing photos.`,
  },
  {
    icon: '🔒',
    title: 'Data Security',
    content: `We implement industry-standard security measures including:\n\n• End-to-end HTTPS encryption for all data transmission\n• Secure cloud storage with access controls\n• JWT-based authentication with refresh token rotation\n• Regular security audits\n\nHowever, no method of transmission over the internet is 100% secure.`,
  },
  {
    icon: '🤝',
    title: 'Data Sharing',
    content: `We share your data with:\n\n• Municipal authorities — to resolve reported issues\n• Cloud service providers — for storage and processing (under strict data processing agreements)\n\nWe never share your personal data with advertisers, data brokers, or any third parties for commercial purposes.`,
  },
  {
    icon: '⏳',
    title: 'Data Retention',
    content: `• Your account data is retained as long as your account is active\n• Resolved issue reports are retained for 2 years for audit and analytics purposes\n• If you delete your account, your personal data is removed within 30 days\n• Anonymised data may be retained indefinitely for civic research`,
  },
  {
    icon: '✅',
    title: 'Your Rights',
    content: `Under applicable Indian data protection laws, you have the right to:\n\n• Access the personal data we hold about you\n• Correct inaccurate data\n• Request deletion of your data\n• Withdraw consent for data processing\n• Export your data in a portable format\n\nTo exercise any of these rights, contact privacy@civicseva.in`,
  },
  {
    icon: '🔄',
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes through an in-app notification. Your continued use of the app after changes constitutes acceptance of the updated policy.`,
  },
  {
    icon: '📬',
    title: 'Contact Us',
    content: `For any privacy-related questions or requests:\n\nEmail: privacy@civicseva.in\nData Protection Officer: dpo@civicseva.in\nAddress: CivicSeva Technologies Pvt. Ltd.\nBengaluru, Karnataka, India — 560001`,
  },
];

export default function PrivacyScreen() {
  const [openSection, setOpenSection] = useState<number | null>(null);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>🔒 Your Privacy Matters</Text>
          </View>
          <Text style={styles.heroTitle}>We protect your data</Text>
          <Text style={styles.heroSub}>
            CivicSeva collects only what's needed to resolve civic issues. We never sell your data or use it for ads.
          </Text>
          <Text style={styles.heroDate}>Last updated: 1 April 2025 · Version 1.0</Text>
        </View>

        {/* Quick summary pills */}
        <Text style={styles.quickLabel}>Quick Summary</Text>
        <View style={styles.quickRow}>
          {[
            { icon: '🚫', text: 'No ads'      },
            { icon: '🤐', text: 'No selling'  },
            { icon: '📍', text: 'GPS on-demand' },
            { icon: '🔐', text: 'Encrypted'   },
          ].map((q) => (
            <View key={q.text} style={styles.quickPill}>
              <Text style={styles.quickIcon}>{q.icon}</Text>
              <Text style={styles.quickText}>{q.text}</Text>
            </View>
          ))}
        </View>

        {/* Sections */}
        {SECTIONS.map((section, i) => (
          <TouchableOpacity
            key={i}
            style={styles.sectionCard}
            onPress={() => setOpenSection(openSection === i ? null : i)}
            activeOpacity={0.8}
          >
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconBox}>
                <Text style={styles.sectionIcon}>{section.icon}</Text>
              </View>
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
            🇮🇳 CivicSeva complies with applicable Indian data protection regulations and is committed to the responsible handling of citizen data.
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

  heroCard: {
    backgroundColor: Colors.navy, borderRadius: 24, padding: 24, marginBottom: 20,
    overflow: 'hidden',
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, alignSelf: 'flex-start',
    paddingVertical: 5, paddingHorizontal: 14, marginBottom: 14,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  heroBadgeText: { fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: '600' },
  heroTitle: { fontSize: 22, fontWeight: '800', color: Colors.white, marginBottom: 8 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 20, marginBottom: 14 },
  heroDate: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },

  quickLabel: {
    fontSize: 12, fontWeight: '700', color: Colors.gray500,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12,
  },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 20, flexWrap: 'wrap' },
  quickPill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.greenLight, borderRadius: 20,
    paddingVertical: 7, paddingHorizontal: 14,
    borderWidth: 1, borderColor: Colors.greenMid,
  },
  quickIcon: { fontSize: 14 },
  quickText: { fontSize: 12, fontWeight: '600', color: Colors.green },

  sectionCard: {
    backgroundColor: Colors.white, borderRadius: 14, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: Colors.gray200,
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  sectionIconBox: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: Colors.gray50, alignItems: 'center', justifyContent: 'center',
  },
  sectionIcon: { fontSize: 18 },
  sectionTitle: { flex: 1, fontSize: 14, fontWeight: '700', color: Colors.navy },
  chevron: { fontSize: 10, color: Colors.gray400 },
  sectionContent: {
    fontSize: 13, color: Colors.gray500, lineHeight: 21,
    marginTop: 14, paddingTop: 14,
    borderTopWidth: 1, borderTopColor: Colors.gray200,
  },

  footerCard: {
    backgroundColor: Colors.orangeLight, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: Colors.orangeMid, marginTop: 8,
  },
  footerText: { fontSize: 13, color: Colors.orange, lineHeight: 20, fontWeight: '500' },
});