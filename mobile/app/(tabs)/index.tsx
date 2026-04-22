import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const { width } = Dimensions.get('window');

const FILTERS = ['All', 'Pothole', 'Garbage', 'Water', 'Lights'];

const MOCK_ISSUES = [
  {
    id: '1',
    type: 'Pothole',
    emoji: '🕳️',
    title: 'Large pothole on MG Road',
    location: 'Ward 8, Mysuru',
    time: '2 hours ago',
    status: 'Pending',
    votes: 14,
  },
  {
    id: '2',
    type: 'Garbage',
    emoji: '🗑️',
    title: 'Overflowing garbage bin near school',
    location: 'Whitefield, Bengaluru',
    time: '5 hours ago',
    status: 'In Progress',
    votes: 31,
  },
  {
    id: '3',
    type: 'Lights',
    emoji: '💡',
    title: 'Streetlight out – 5th Main',
    location: 'Mangaluru, Ward 3',
    time: '1 day ago',
    status: 'Resolved',
    votes: 9,
  },
  {
    id: '4',
    type: 'Water',
    emoji: '💧',
    title: 'Water pipe leaking on 2nd Cross',
    location: 'Hubli, Ward 12',
    time: '3 hours ago',
    status: 'Pending',
    votes: 22,
  },
];

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  Pending:     { bg: Colors.orangeLight, text: Colors.orange },
  'In Progress': { bg: '#FFF8E6',        text: '#D4860A'     },
  Resolved:    { bg: Colors.greenLight,  text: Colors.green  },
};

export default function HomeScreen() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? MOCK_ISSUES
      : MOCK_ISSUES.filter((i) => i.type === activeFilter);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerDecorOrange} />
          <View style={styles.headerDecorGreen} />

          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good morning 👋</Text>
              <Text style={styles.headerTitle}>
                Civic<Text style={{ color: Colors.orange }}>Seva</Text>
              </Text>
            </View>
            <TouchableOpacity style={styles.notifBtn}>
              <Text style={styles.notifIcon}>🔔</Text>
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>

          <Text style={styles.headerSub}>
            📍 Bengaluru, Karnataka
          </Text>
        </View>

        {/* ── Stats row ── */}
        <View style={styles.statsRow}>
          {[
            { label: 'Open',     num: '48',  color: Colors.orange, emoji: '🔴' },
            { label: 'Progress', num: '12',  color: '#D4860A',     emoji: '🟡' },
            { label: 'Resolved', num: '186', color: Colors.green,  emoji: '🟢' },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statNum, { color: s.color }]}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Filter pills ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[
                styles.filterPill,
                activeFilter === f && styles.filterPillActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === f && styles.filterTextActive,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Section title ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Issues</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all →</Text>
          </TouchableOpacity>
        </View>

        {/* ── Issue cards ── */}
        {filtered.map((issue) => {
          const statusStyle = STATUS_COLORS[issue.status];
          return (
            <TouchableOpacity key={issue.id} style={styles.issueCard} activeOpacity={0.85}>
              {/* Image placeholder */}
              <View style={styles.issueImg}>
                <Text style={styles.issueImgEmoji}>{issue.emoji}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                  <View style={[styles.statusDot, { backgroundColor: statusStyle.text }]} />
                  <Text style={[styles.statusText, { color: statusStyle.text }]}>
                    {issue.status}
                  </Text>
                </View>
              </View>

              {/* Body */}
              <View style={styles.issueBody}>
                <Text style={styles.issueTitle} numberOfLines={2}>
                  {issue.title}
                </Text>
                <View style={styles.issueMeta}>
                  <Text style={styles.issueMetaText}>📍 {issue.location}</Text>
                  <Text style={styles.issueMetaText}>🕐 {issue.time}</Text>
                </View>

                <View style={styles.issueFooter}>
                  <View style={styles.voteRow}>
                    <Text style={styles.voteIcon}>👍</Text>
                    <Text style={styles.voteCount}>{issue.votes} upvotes</Text>
                  </View>
                  <TouchableOpacity style={styles.viewBtn} onPress={() => router.push(`/issue/${issue.id}`)}>
                    <Text style={styles.viewBtnText}>View →</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Bottom padding for floating tab bar */}
        <View style={{ height: 110 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  scroll: {
    paddingBottom: 20,
  },

  // Header
  header: {
    backgroundColor: Colors.white,
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  headerDecorOrange: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.orange,
    opacity: 0.06,
    top: -60,
    right: -40,
  },
  headerDecorGreen: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.green,
    opacity: 0.05,
    bottom: -30,
    left: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  greeting: {
    fontSize: 13,
    color: Colors.gray500,
    fontWeight: '500',
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: 0.3,
  },
  headerSub: {
    fontSize: 13,
    color: Colors.gray500,
    fontWeight: '500',
  },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.gray200,
    position: 'relative',
  },
  notifIcon: { fontSize: 18 },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.orange,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statEmoji: { fontSize: 14 },
  statNum: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 26,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.gray500,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },

  // Filter
  filterRow: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 20,
  },
  filterPill: {
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.gray200,
  },
  filterPillActive: {
    backgroundColor: Colors.orange,
    borderColor: Colors.orange,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.gray500,
  },
  filterTextActive: {
    color: Colors.white,
  },

  // Section
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.navy,
  },
  seeAll: {
    fontSize: 13,
    color: Colors.orange,
    fontWeight: '600',
  },

  // Issue card
  issueCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    marginHorizontal: 20,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  issueImg: {
    height: 130,
    backgroundColor: Colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  issueImgEmoji: { fontSize: 48, opacity: 0.4 },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  issueBody: { padding: 16 },
  issueTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.navy,
    marginBottom: 8,
    lineHeight: 21,
  },
  issueMeta: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  issueMetaText: {
    fontSize: 12,
    color: Colors.gray500,
    fontWeight: '500',
  },
  issueFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  voteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  voteIcon: { fontSize: 13 },
  voteCount: {
    fontSize: 12,
    color: Colors.gray500,
    fontWeight: '500',
  },
  viewBtn: {
    backgroundColor: Colors.orangeLight,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  viewBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.orange,
  },
});