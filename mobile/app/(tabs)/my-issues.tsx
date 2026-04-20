import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Colors from '../../constants/colors';

const TABS = ['All', 'Pending', 'In Progress', 'Resolved'];

const MY_ISSUES = [
  {
    id: 'CS-1042',
    type: 'Pothole',
    emoji: '🕳️',
    title: 'Large pothole on MG Road junction',
    location: 'Ward 8, Mysuru',
    date: '18 Apr 2025',
    status: 'Pending',
    progress: 15,
    updates: [
      { label: 'Reported', done: true,  time: '18 Apr, 9:00 AM' },
      { label: 'Assigned', done: false, time: '' },
      { label: 'In Progress', done: false, time: '' },
      { label: 'Resolved', done: false, time: '' },
    ],
  },
  {
    id: 'CS-0987',
    type: 'Garbage',
    emoji: '🗑️',
    title: 'Overflowing bin near Vidyaranyapura school',
    location: 'Vidyaranyapura, Bengaluru',
    date: '15 Apr 2025',
    status: 'In Progress',
    progress: 55,
    updates: [
      { label: 'Reported',    done: true, time: '15 Apr, 2:00 PM' },
      { label: 'Assigned',    done: true, time: '15 Apr, 5:30 PM' },
      { label: 'In Progress', done: true, time: '16 Apr, 10:00 AM' },
      { label: 'Resolved',    done: false, time: '' },
    ],
  },
  {
    id: 'CS-0851',
    type: 'Streetlight',
    emoji: '💡',
    title: 'Broken streetlight – 5th Main, 3rd Block',
    location: 'Mangaluru Ward 3',
    date: '10 Apr 2025',
    status: 'Resolved',
    progress: 100,
    updates: [
      { label: 'Reported',    done: true, time: '10 Apr, 8:00 AM'  },
      { label: 'Assigned',    done: true, time: '10 Apr, 11:00 AM' },
      { label: 'In Progress', done: true, time: '11 Apr, 9:00 AM'  },
      { label: 'Resolved',    done: true, time: '11 Apr, 4:00 PM'  },
    ],
  },
  {
    id: 'CS-0762',
    type: 'Water Leak',
    emoji: '💧',
    title: 'Water pipe burst near temple road',
    location: 'Hubli Ward 12',
    date: '6 Apr 2025',
    status: 'Resolved',
    progress: 100,
    updates: [
      { label: 'Reported',    done: true, time: '6 Apr, 7:00 AM'  },
      { label: 'Assigned',    done: true, time: '6 Apr, 9:30 AM'  },
      { label: 'In Progress', done: true, time: '6 Apr, 2:00 PM'  },
      { label: 'Resolved',    done: true, time: '7 Apr, 11:00 AM' },
    ],
  },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; dot: string }> = {
  'Pending':     { bg: Colors.orangeLight, text: Colors.orange, dot: Colors.orange  },
  'In Progress': { bg: '#FFF8E6',          text: '#D4860A',     dot: '#D4860A'      },
  'Resolved':    { bg: Colors.greenLight,  text: Colors.green,  dot: Colors.green   },
};

export default function MyIssuesScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = activeTab === 'All'
    ? MY_ISSUES
    : MY_ISSUES.filter(i => i.status === activeTab);

  const toggle = (id: string) => setExpanded(prev => prev === id ? null : id);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerDecor} />
        <Text style={styles.headerTitle}>My Reports</Text>
        <Text style={styles.headerSub}>{MY_ISSUES.length} issues submitted by you</Text>

        {/* Summary pills */}
        <View style={styles.summaryRow}>
          {[
            { label: 'Pending',     count: MY_ISSUES.filter(i => i.status === 'Pending').length,     color: Colors.orange },
            { label: 'In Progress', count: MY_ISSUES.filter(i => i.status === 'In Progress').length, color: '#D4860A'     },
            { label: 'Resolved',    count: MY_ISSUES.filter(i => i.status === 'Resolved').length,    color: Colors.green  },
          ].map(s => (
            <View key={s.label} style={[styles.summaryPill, { borderColor: s.color + '40', backgroundColor: s.color + '10' }]}>
              <Text style={[styles.summaryCount, { color: s.color }]}>{s.count}</Text>
              <Text style={[styles.summaryLabel, { color: s.color }]}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.filterTab, activeTab === tab && styles.filterTabActive]}
          >
            <Text style={[styles.filterText, activeTab === tab && styles.filterTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No {activeTab} issues</Text>
            <Text style={styles.emptySub}>Issues you report will appear here.</Text>
          </View>
        )}

        {filtered.map(issue => {
          const s = STATUS_STYLE[issue.status];
          const isOpen = expanded === issue.id;

          return (
            <TouchableOpacity
              key={issue.id}
              style={styles.issueCard}
              onPress={() => toggle(issue.id)}
              activeOpacity={0.9}
            >
              {/* Card top */}
              <View style={styles.cardTop}>
                <View style={[styles.emojiBox, { backgroundColor: s.bg }]}>
                  <Text style={styles.emojiText}>{issue.emoji}</Text>
                </View>

                <View style={styles.cardMeta}>
                  <Text style={styles.issueTitle} numberOfLines={2}>{issue.title}</Text>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaText}>📍 {issue.location}</Text>
                    <Text style={styles.metaDot}>·</Text>
                    <Text style={styles.metaText}>{issue.date}</Text>
                  </View>
                  <View style={styles.cardFooter}>
                    <Text style={styles.issueId}>#{issue.id}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
                      <View style={[styles.statusDot, { backgroundColor: s.dot }]} />
                      <Text style={[styles.statusText, { color: s.text }]}>{issue.status}</Text>
                    </View>
                  </View>
                </View>

                <Text style={styles.chevron}>{isOpen ? '▲' : '▼'}</Text>
              </View>

              {/* Progress bar */}
              <View style={styles.progressWrap}>
                <View style={styles.progressTrack}>
                  <View style={[
                    styles.progressFill,
                    {
                      width: `${issue.progress}%` as any,
                      backgroundColor: issue.status === 'Resolved' ? Colors.green : issue.status === 'In Progress' ? '#F0A500' : Colors.orange,
                    }
                  ]} />
                </View>
                <Text style={styles.progressPct}>{issue.progress}%</Text>
              </View>

              {/* Expanded timeline */}
              {isOpen && (
                <View style={styles.timeline}>
                  <View style={styles.timelineDivider} />
                  {issue.updates.map((u, i) => (
                    <View key={i} style={styles.timelineRow}>
                      <View style={styles.timelineLeft}>
                        <View style={[
                          styles.timelineCircle,
                          u.done
                            ? { backgroundColor: Colors.green, borderColor: Colors.green }
                            : { backgroundColor: Colors.white, borderColor: Colors.gray200 }
                        ]}>
                          {u.done && <Text style={styles.timelineTick}>✓</Text>}
                        </View>
                        {i < issue.updates.length - 1 && (
                          <View style={[styles.timelineLine, u.done && { backgroundColor: Colors.green }]} />
                        )}
                      </View>
                      <View style={styles.timelineContent}>
                        <Text style={[styles.timelineLabel, u.done && { color: Colors.navy, fontWeight: '700' }]}>
                          {u.label}
                        </Text>
                        {u.time ? (
                          <Text style={styles.timelineTime}>{u.time}</Text>
                        ) : (
                          <Text style={styles.timelinePending}>Waiting...</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        <View style={{ height: 110 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.offWhite },

  header: {
    backgroundColor: Colors.white,
    paddingTop: 56, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
  },
  headerDecor: {
    position: 'absolute', top: -50, right: -30,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.green, opacity: 0.07,
  },
  headerTitle: {
    fontSize: 28, fontWeight: '800', color: Colors.navy, marginBottom: 4,
  },
  headerSub: { fontSize: 13, color: Colors.gray500, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryPill: {
    flex: 1, borderRadius: 14, borderWidth: 1,
    paddingVertical: 10, alignItems: 'center', gap: 2,
  },
  summaryCount: { fontSize: 20, fontWeight: '800' },
  summaryLabel: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },

  filterRow: {
    paddingHorizontal: 20, paddingVertical: 14, gap: 8,
  },
  filterTab: {
    paddingVertical: 7, paddingHorizontal: 18, borderRadius: 20,
    backgroundColor: Colors.white, borderWidth: 1.5, borderColor: Colors.gray200,
  },
  filterTabActive: { backgroundColor: Colors.green, borderColor: Colors.green },
  filterText: { fontSize: 13, fontWeight: '600', color: Colors.gray500 },
  filterTextActive: { color: Colors.white },

  scroll: { paddingHorizontal: 20, paddingTop: 4 },

  emptyState: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: Colors.navy },
  emptySub: { fontSize: 14, color: Colors.gray500 },

  issueCard: {
    backgroundColor: Colors.white, borderRadius: 18,
    marginBottom: 14, padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06, shadowRadius: 10, elevation: 3,
  },
  cardTop: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  emojiBox: {
    width: 48, height: 48, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  emojiText: { fontSize: 24 },
  cardMeta: { flex: 1, gap: 4 },
  issueTitle: { fontSize: 14, fontWeight: '700', color: Colors.navy, lineHeight: 20 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 11, color: Colors.gray500 },
  metaDot: { fontSize: 11, color: Colors.gray400 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  issueId: { fontSize: 11, color: Colors.gray400, fontWeight: '600' },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingVertical: 3, paddingHorizontal: 10, borderRadius: 20,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: '700' },
  chevron: { fontSize: 10, color: Colors.gray400, alignSelf: 'center' },

  progressWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  progressTrack: {
    flex: 1, height: 5, backgroundColor: Colors.gray200,
    borderRadius: 10, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 10 },
  progressPct: { fontSize: 11, fontWeight: '700', color: Colors.gray500, width: 32, textAlign: 'right' },

  // Timeline
  timeline: { marginTop: 16 },
  timelineDivider: { height: 1, backgroundColor: Colors.gray200, marginBottom: 16 },
  timelineRow: { flexDirection: 'row', gap: 14, marginBottom: 0 },
  timelineLeft: { alignItems: 'center', width: 22 },
  timelineCircle: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, alignItems: 'center', justifyContent: 'center',
  },
  timelineTick: { fontSize: 10, color: Colors.white, fontWeight: '800' },
  timelineLine: {
    width: 2, flex: 1, minHeight: 24,
    backgroundColor: Colors.gray200, marginVertical: 2,
  },
  timelineContent: { flex: 1, paddingBottom: 18 },
  timelineLabel: { fontSize: 13, color: Colors.gray500, fontWeight: '500' },
  timelineTime: { fontSize: 11, color: Colors.gray400, marginTop: 2 },
  timelinePending: { fontSize: 11, color: Colors.gray200 ?? Colors.gray200, marginTop: 2, fontStyle: 'italic' },
});