import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const USER = {
  name: 'Arjun Sharma',
  phone: '+91 98765 43210',
  city: 'Bengaluru, Karnataka',
  joined: 'March 2025',
  avatar: '👤',
};

const STATS = [
  { label: 'Reported',  value: '4',   emoji: '📋', color: Colors.orange },
  { label: 'Resolved',  value: '2',   emoji: '✅', color: Colors.green  },
  { label: 'Upvotes',   value: '38',  emoji: '👍', color: '#2196F3'     },
  { label: 'Streak',    value: '5d',  emoji: '🔥', color: '#F0A500'     },
];

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: '👤', label: 'Edit Profile',       arrow: true  },
      { icon: '🔔', label: 'Notifications',       toggle: true },
      { icon: '📍', label: 'Saved Locations',     arrow: true  },
      { icon: '🌐', label: 'Language',            arrow: true, value: 'English' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: '❓', label: 'How It Works',        arrow: true },
      { icon: '📞', label: 'Contact Support',     arrow: true },
      { icon: '⭐', label: 'Rate the App',        arrow: true },
      { icon: '📢', label: 'Report a Bug',        arrow: true },
    ],
  },
  {
    title: 'Legal',
    items: [
      { icon: '📄', label: 'Terms of Service',   arrow: true },
      { icon: '🔒', label: 'Privacy Policy',     arrow: true },
    ],
  },
];

export default function ProfileScreen() {
  const [notifEnabled, setNotifEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.navy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header / Avatar section */}
        <View style={styles.headerBg}>
          <View style={styles.headerDecor1} />
          <View style={styles.headerDecor2} />

          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{USER.avatar}</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarBtn}>
              <Text style={styles.editAvatarIcon}>✏️</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>{USER.name}</Text>
          <View style={styles.userMeta}>
            <Text style={styles.userMetaText}>📱 {USER.phone}</Text>
            <Text style={styles.userMetaDot}>·</Text>
            <Text style={styles.userMetaText}>📍 {USER.city}</Text>
          </View>
          <View style={styles.joinedPill}>
            <Text style={styles.joinedText}>🗓 Member since {USER.joined}</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsCard}>
          {STATS.map((s, i) => (
            <React.Fragment key={s.label}>
              <View style={styles.statItem}>
                <Text style={styles.statEmoji}>{s.emoji}</Text>
                <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
              {i < STATS.length - 1 && <View style={styles.statDivider} />}
            </React.Fragment>
          ))}
        </View>

        {/* Civic score card */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreLeft}>
            <Text style={styles.scoreTitle}>🏆 Civic Score</Text>
            <Text style={styles.scoreSub}>Based on reports, upvotes & resolutions</Text>
            <View style={styles.scoreBarTrack}>
              <View style={[styles.scoreBarFill, { width: '68%' }]} />
            </View>
            <Text style={styles.scoreFooter}>68/100 — Active Citizen</Text>
          </View>
          <Text style={styles.scoreBadge}>🥈</Text>
        </View>

        {/* Menu sections */}
        {MENU_SECTIONS.map((section) => (
          <View key={section.title} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, i) => (
                <React.Fragment key={item.label}>
                  <TouchableOpacity
                    style={styles.menuRow}
                    activeOpacity={item.toggle ? 1 : 0.7}
                  >
                    <View style={styles.menuIconBox}>
                      <Text style={styles.menuIcon}>{item.icon}</Text>
                    </View>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    <View style={styles.menuRight}>
                      {item.value && (
                        <Text style={styles.menuValue}>{item.value}</Text>
                      )}
                      {item.toggle && (
                        <Switch
                          value={notifEnabled}
                          onValueChange={setNotifEnabled}
                          trackColor={{ false: Colors.gray200, true: Colors.green + '60' }}
                          thumbColor={notifEnabled ? Colors.green : Colors.gray400}
                        />
                      )}
                      {item.arrow && (
                        <Text style={styles.menuArrow}>›</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                  {i < section.items.length - 1 && <View style={styles.menuDivider} />}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>CivicSeva v1.0.0 · Made with 🇮🇳 for India</Text>

        <View style={{ height: 110 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.offWhite },
  scroll: { paddingBottom: 20 },

  // Header
  headerBg: {
    backgroundColor: Colors.navy,
    paddingTop: 64, paddingBottom: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
    overflow: 'hidden',
    marginBottom: 20,
  },
  headerDecor1: {
    position: 'absolute', top: -60, right: -40,
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: Colors.orange, opacity: 0.12,
  },
  headerDecor2: {
    position: 'absolute', bottom: -40, left: -30,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.green, opacity: 0.12,
  },

  avatarWrap: { position: 'relative', marginBottom: 14 },
  avatarCircle: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.orange,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
  },
  avatarEmoji: { fontSize: 40 },
  editAvatarBtn: {
    position: 'absolute', bottom: 0, right: 0,
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6, elevation: 4,
  },
  editAvatarIcon: { fontSize: 13 },

  userName: { fontSize: 22, fontWeight: '800', color: Colors.white, marginBottom: 8 },
  userMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  userMetaText: { fontSize: 12, color: 'rgba(255,255,255,0.65)' },
  userMetaDot: { fontSize: 12, color: 'rgba(255,255,255,0.3)' },
  joinedPill: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20, paddingVertical: 5, paddingHorizontal: 14,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  joinedText: { fontSize: 12, color: 'rgba(255,255,255,0.75)', fontWeight: '500' },

  // Stats
  statsCard: {
    flexDirection: 'row', backgroundColor: Colors.white,
    marginHorizontal: 20, borderRadius: 20, padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07, shadowRadius: 12, elevation: 4,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statEmoji: { fontSize: 18 },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 10, color: Colors.gray500, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },
  statDivider: { width: 1, backgroundColor: Colors.gray200, marginVertical: 4 },

  // Score card
  scoreCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.navy,
    marginHorizontal: 20, borderRadius: 20, padding: 20,
    marginBottom: 24, gap: 16,
  },
  scoreLeft: { flex: 1 },
  scoreTitle: { fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 4 },
  scoreSub: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },
  scoreBarTrack: {
    height: 6, backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10, overflow: 'hidden', marginBottom: 6,
  },
  scoreBarFill: {
    height: '100%', backgroundColor: Colors.orange, borderRadius: 10,
  },
  scoreFooter: { fontSize: 11, color: Colors.orangeMid, fontWeight: '600' },
  scoreBadge: { fontSize: 40 },

  // Menu
  menuSection: { paddingHorizontal: 20, marginBottom: 16 },
  sectionTitle: {
    fontSize: 12, fontWeight: '700', color: Colors.gray500,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10,
  },
  menuCard: {
    backgroundColor: Colors.white, borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  menuRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, gap: 12,
  },
  menuIconBox: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: Colors.gray50,
    alignItems: 'center', justifyContent: 'center',
  },
  menuIcon: { fontSize: 18 },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: Colors.gray800 },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuValue: { fontSize: 13, color: Colors.gray400, fontWeight: '500' },
  menuArrow: { fontSize: 20, color: Colors.gray400, lineHeight: 22 },
  menuDivider: { height: 1, backgroundColor: Colors.gray200, marginLeft: 64 },

  // Logout
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, marginHorizontal: 20, marginBottom: 16,
    backgroundColor: '#FFF0F0',
    borderRadius: 18, paddingVertical: 16,
    borderWidth: 1.5, borderColor: '#FFD0D0',
  },
  logoutIcon: { fontSize: 18 },
  logoutText: { fontSize: 15, fontWeight: '700', color: '#E85555' },

  version: {
    textAlign: 'center', fontSize: 11,
    color: Colors.gray400, paddingBottom: 8,
  },
});