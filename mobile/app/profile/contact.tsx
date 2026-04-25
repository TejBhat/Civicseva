import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, TextInput, Alert, Linking,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const CONTACT_OPTIONS = [
  { icon: '📧', label: 'Email Us',       value: 'support@civicseva.in',  action: 'email' },
  { icon: '📞', label: 'Call Us',        value: '+91 80 1234 5678',       action: 'call'  },
  { icon: '💬', label: 'WhatsApp',       value: '+91 98765 00000',        action: 'whatsapp' },
  { icon: '🐦', label: 'Twitter/X',      value: '@CivicSeva',             action: 'twitter' },
];

const FAQS = [
  { q: 'How long does it take to resolve an issue?', a: 'Most issues are resolved within 24–72 hours depending on priority and authority response time.' },
  { q: 'Can I report anonymously?',                  a: 'Currently reports are tied to your account so authorities can follow up. Anonymous reporting is coming soon.' },
  { q: 'What happens after I submit a report?',      a: 'The report is sent to the relevant municipal authority. You get a notification at each status change.' },
  { q: 'Can I edit a report after submitting?',      a: 'You can add comments or more photos, but the type and location cannot be changed after submission.' },
];

export default function ContactScreen() {
  const [subject, setSubject]     = useState('');
  const [message, setMessage]     = useState('');
  const [sending, setSending]     = useState(false);
  const [openFaq, setOpenFaq]     = useState<number | null>(null);

  const handleAction = (action: string, value: string) => {
    if (action === 'email')    Linking.openURL(`mailto:${value}`);
    if (action === 'call')     Linking.openURL(`tel:${value.replace(/\s/g, '')}`);
    if (action === 'whatsapp') Linking.openURL(`https://wa.me/${value.replace(/\D/g, '')}`);
    if (action === 'twitter')  Linking.openURL('https://twitter.com/CivicSeva');
  };

  const handleSend = () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert('Please fill in both subject and message');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubject(''); setMessage('');
      Alert.alert('Message Sent!', 'Our team will get back to you within 24 hours.', [{ text: 'OK' }]);
    }, 1000);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Support</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Quick contact */}
        <Text style={styles.sectionLabel}>Reach us directly</Text>
        <View style={styles.contactGrid}>
          {CONTACT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.label}
              style={styles.contactCard}
              onPress={() => handleAction(opt.action, opt.value)}
              activeOpacity={0.8}
            >
              <Text style={styles.contactIcon}>{opt.icon}</Text>
              <Text style={styles.contactLabel}>{opt.label}</Text>
              <Text style={styles.contactValue}>{opt.value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Message form */}
        <Text style={styles.sectionLabel}>Send us a message</Text>
        <View style={styles.formCard}>
          <Text style={styles.fieldLabel}>Subject</Text>
          <TextInput
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
            placeholder="What's your issue about?"
            placeholderTextColor={Colors.gray400}
          />
          <Text style={styles.fieldLabel}>Message</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={message}
            onChangeText={setMessage}
            placeholder="Describe your issue in detail..."
            placeholderTextColor={Colors.gray400}
            multiline numberOfLines={5} textAlignVertical="top"
          />
          <TouchableOpacity
            style={[styles.sendBtn, sending && styles.sendBtnDisabled]}
            onPress={handleSend} disabled={sending} activeOpacity={0.85}
          >
            <Text style={styles.sendBtnText}>{sending ? 'Sending...' : '📨 Send Message'}</Text>
          </TouchableOpacity>
        </View>

        {/* FAQs */}
        <Text style={styles.sectionLabel}>Frequently Asked Questions</Text>
        <View style={styles.faqCard}>
          {FAQS.map((faq, i) => (
            <React.Fragment key={i}>
              <TouchableOpacity
                style={styles.faqRow}
                onPress={() => setOpenFaq(openFaq === i ? null : i)}
                activeOpacity={0.8}
              >
                <Text style={styles.faqQ}>{faq.q}</Text>
                <Text style={styles.faqChevron}>{openFaq === i ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {openFaq === i && (
                <Text style={styles.faqA}>{faq.a}</Text>
              )}
              {i < FAQS.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        <View style={styles.responseInfo}>
          <Text style={styles.responseIcon}>⏱</Text>
          <Text style={styles.responseText}>Average response time: <Text style={{ fontWeight: '700', color: Colors.green }}>under 24 hours</Text></Text>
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
  sectionLabel: {
    fontSize: 12, fontWeight: '700', color: Colors.gray500,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, marginTop: 4,
  },

  contactGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  contactCard: {
    width: '47%', backgroundColor: Colors.white, borderRadius: 16, padding: 16,
    alignItems: 'center', gap: 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
    borderWidth: 1, borderColor: Colors.gray200,
  },
  contactIcon: { fontSize: 28 },
  contactLabel: { fontSize: 13, fontWeight: '700', color: Colors.navy },
  contactValue: { fontSize: 11, color: Colors.gray500, textAlign: 'center' },

  formCard: {
    backgroundColor: Colors.white, borderRadius: 18, padding: 20, marginBottom: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.navy, marginBottom: 7 },
  input: {
    borderWidth: 1.5, borderColor: Colors.gray200, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14, color: Colors.gray800, marginBottom: 16, backgroundColor: Colors.white,
  },
  textArea: { height: 110 },
  sendBtn: {
    backgroundColor: Colors.orange, borderRadius: 50, paddingVertical: 15,
    alignItems: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  sendBtnDisabled: { backgroundColor: Colors.gray200, shadowOpacity: 0, elevation: 0 },
  sendBtnText: { fontSize: 15, fontWeight: '700', color: Colors.white },

  faqCard: {
    backgroundColor: Colors.white, borderRadius: 18, padding: 4, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  faqRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 16, gap: 12,
  },
  faqQ: { flex: 1, fontSize: 13, fontWeight: '600', color: Colors.navy, lineHeight: 19 },
  faqChevron: { fontSize: 10, color: Colors.gray400 },
  faqA: {
    fontSize: 13, color: Colors.gray500, lineHeight: 20,
    paddingHorizontal: 16, paddingBottom: 16,
  },
  divider: { height: 1, backgroundColor: Colors.gray200, marginHorizontal: 16 },

  responseInfo: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.greenLight, borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: Colors.greenMid,
  },
  responseIcon: { fontSize: 18 },
  responseText: { fontSize: 13, color: Colors.green },
});