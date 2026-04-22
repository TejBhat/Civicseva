import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Colors from '../../constants/colors';

const { width } = Dimensions.get('window');

// Mock data — replace with real API call using the id param
const MOCK_ISSUES: Record<string, any> = {
  '1': {
    id: 'CS-1042',
    type: 'Pothole',
    emoji: '🕳️',
    title: 'Large pothole on MG Road junction',
    description: 'There is a very large pothole near the MG Road junction. It has been here for over 2 weeks and is causing danger to vehicles and pedestrians.',
    location: 'MG Road Junction, Ward 8, Mysuru',
    coords: { latitude: 12.3051, longitude: 76.6551 },
    date: '18 Apr 2025',
    status: 'Pending',
    priority: 'High',
    reportedBy: 'Arjun Sharma',
    imageUri: null, // replace with real uri string
    votes: 14,
    ward: 'Ward 8',
    authority: 'Mysuru City Corporation',
    updates: [
      { label: 'Reported',    done: true,  time: '18 Apr, 9:00 AM',  note: 'Issue reported by citizen' },
      { label: 'Assigned',    done: false, time: '',                  note: '' },
      { label: 'In Progress', done: false, time: '',                  note: '' },
      { label: 'Resolved',    done: false, time: '',                  note: '' },
    ],
    comments: [
      { author: 'Ravi Kumar',    time: '18 Apr, 10:00 AM', text: 'This pothole damaged my bike tyre yesterday!' },
      { author: 'Priya M',       time: '18 Apr, 2:00 PM',  text: 'Very dangerous at night. No street lighting nearby either.' },
    ],
  },
  '2': {
    id: 'CS-0987',
    type: 'Garbage',
    emoji: '🗑️',
    title: 'Overflowing bin near Vidyaranyapura school',
    description: 'The garbage bin outside the school has been overflowing for 3 days. Children are walking past it every day. Needs urgent attention.',
    location: 'Vidyaranyapura Main Road, Bengaluru',
    coords: { latitude: 13.0623, longitude: 77.5552 },
    date: '15 Apr 2025',
    status: 'In Progress',
    priority: 'Medium',
    reportedBy: 'Arjun Sharma',
    imageUri: null,
    votes: 31,
    ward: 'Ward 12',
    authority: 'BBMP',
    updates: [
      { label: 'Reported',    done: true, time: '15 Apr, 2:00 PM',  note: 'Issue submitted via CivicSeva app' },
      { label: 'Assigned',    done: true, time: '15 Apr, 5:30 PM',  note: 'Assigned to Ward 12 sanitation team' },
      { label: 'In Progress', done: true, time: '16 Apr, 10:00 AM', note: 'Cleanup team dispatched to location' },
      { label: 'Resolved',    done: false, time: '',                 note: '' },
    ],
    comments: [
      { author: 'School Principal', time: '15 Apr, 3:00 PM', text: 'Please prioritize — this is right outside our school gate.' },
    ],
  },
};

const STATUS_STYLE: Record<string, { bg: string; text: string; dot: string }> = {
  'Pending':     { bg: Colors.orangeLight, text: Colors.orange, dot: Colors.orange },
  'In Progress': { bg: '#FFF8E6',          text: '#D4860A',     dot: '#D4860A'     },
  'Resolved':    { bg: Colors.greenLight,  text: Colors.green,  dot: Colors.green  },
};

const PRIORITY_STYLE: Record<string, { color: string }> = {
  'High':   { color: '#E85555' },
  'Medium': { color: '#D4860A' },
  'Low':    { color: Colors.green },
};

export default function IssueDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [voted, setVoted] = useState(false);

  // Fallback to first issue if id not found
  const issue = MOCK_ISSUES[id ?? '1'] ?? MOCK_ISSUES['1'];
  const s = STATUS_STYLE[issue.status];
  const p = PRIORITY_STYLE[issue.priority];
  const completedSteps = issue.updates.filter((u: any) => u.done).length;
  const progress = Math.round((completedSteps / issue.updates.length) * 100);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerDecor} />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerMeta}>
            <Text style={styles.issueId}>#{issue.id}</Text>
            <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
              <View style={[styles.statusDot, { backgroundColor: s.dot }]} />
              <Text style={[styles.statusText, { color: s.text }]}>{issue.status}</Text>
            </View>
          </View>
          <Text style={styles.issueTitle}>{issue.title}</Text>
          <View style={styles.headerFooter}>
            <Text style={styles.headerMeta2}>📍 {issue.location}</Text>
            <Text style={styles.headerMeta2}>🕐 {issue.date}</Text>
          </View>
        </View>

        {/* ── Issue Photo ── */}
        <View style={styles.section}>
          {issue.imageUri ? (
            <Image source={{ uri: issue.imageUri }} style={styles.issueImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderEmoji}>{issue.emoji}</Text>
              <Text style={styles.imagePlaceholderText}>No photo attached</Text>
            </View>
          )}
        </View>

        {/* ── Info cards row ── */}
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Type</Text>
            <Text style={styles.infoCardEmoji}>{issue.emoji}</Text>
            <Text style={styles.infoCardValue}>{issue.type}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Priority</Text>
            <Text style={styles.infoCardEmoji}>🚨</Text>
            <Text style={[styles.infoCardValue, { color: p.color }]}>{issue.priority}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Ward</Text>
            <Text style={styles.infoCardEmoji}>🏘️</Text>
            <Text style={styles.infoCardValue}>{issue.ward}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Upvotes</Text>
            <Text style={styles.infoCardEmoji}>👍</Text>
            <Text style={[styles.infoCardValue, { color: Colors.orange }]}>
              {voted ? issue.votes + 1 : issue.votes}
            </Text>
          </View>
        </View>

        {/* ── Description ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <View style={styles.descCard}>
            <Text style={styles.descText}>{issue.description}</Text>
          </View>
        </View>

        {/* ── Progress ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Resolution Progress</Text>
            <Text style={styles.progressPct}>{progress}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progress}%` as any,
                  backgroundColor: issue.status === 'Resolved'
                    ? Colors.green
                    : issue.status === 'In Progress'
                    ? '#F0A500'
                    : Colors.orange,
                },
              ]}
            />
          </View>
        </View>

        {/* ── Timeline ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status Timeline</Text>
          <View style={styles.timelineCard}>
            {issue.updates.map((u: any, i: number) => (
              <View key={i} style={styles.timelineRow}>
                <View style={styles.timelineLeft}>
                  <View style={[
                    styles.timelineCircle,
                    u.done
                      ? { backgroundColor: Colors.green, borderColor: Colors.green }
                      : { backgroundColor: Colors.white, borderColor: Colors.gray200 },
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
                  {u.time
                    ? <Text style={styles.timelineTime}>{u.time}</Text>
                    : <Text style={styles.timelinePending}>Waiting...</Text>
                  }
                  {u.note ? <Text style={styles.timelineNote}>{u.note}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Location map placeholder ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapEmoji}>🗺️</Text>
            <View>
              <Text style={styles.mapTitle}>{issue.location}</Text>
              <Text style={styles.mapCoords}>
                {issue.coords.latitude.toFixed(4)}, {issue.coords.longitude.toFixed(4)}
              </Text>
            </View>
          </View>
          {/* 
            When you add react-native-maps, replace the placeholder above with:
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: issue.coords.latitude,
                longitude: issue.coords.longitude,
                latitudeDelta: 0.003,
                longitudeDelta: 0.003,
              }}
            >
              <Marker coordinate={issue.coords} title={issue.title} />
            </MapView>
          */}
        </View>

        {/* ── Authority ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Assigned Authority</Text>
          <View style={styles.authorityCard}>
            <View style={styles.authorityIconBox}>
              <Text style={styles.authorityIcon}>🏛️</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.authorityName}>{issue.authority}</Text>
              <Text style={styles.authoritySub}>{issue.ward} · Bengaluru</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
              <Text style={[styles.statusText, { color: s.text }]}>{issue.status}</Text>
            </View>
          </View>
        </View>

        {/* ── Comments ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Community Comments ({issue.comments.length})</Text>
          {issue.comments.map((c: any, i: number) => (
            <View key={i} style={styles.commentCard}>
              <View style={styles.commentHeader}>
                <View style={styles.commentAvatar}>
                  <Text style={styles.commentAvatarText}>{c.author[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.commentAuthor}>{c.author}</Text>
                  <Text style={styles.commentTime}>{c.time}</Text>
                </View>
              </View>
              <Text style={styles.commentText}>{c.text}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 110 }} />
      </ScrollView>

      {/* ── Bottom action bar ── */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.upvoteBtn, voted && styles.upvoteBtnActive]}
          onPress={() => setVoted(v => !v)}
        >
          <Text style={styles.upvoteBtnIcon}>👍</Text>
          <Text style={[styles.upvoteBtnText, voted && { color: Colors.orange }]}>
            {voted ? 'Upvoted' : 'Upvote'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareBtn}>
          <Text style={styles.shareBtnIcon}>📤</Text>
          <Text style={styles.shareBtnText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.offWhite },
  scroll: { paddingBottom: 20 },

  // Header
  header: {
    backgroundColor: Colors.white,
    paddingTop: 56, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    overflow: 'hidden', marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
  },
  headerDecor: {
    position: 'absolute', top: -40, right: -40,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.orange, opacity: 0.06,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: Colors.gray50, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.gray200, marginBottom: 14,
  },
  backArrow: { fontSize: 18, color: Colors.gray800 },
  headerMeta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  issueId: { fontSize: 12, fontWeight: '700', color: Colors.gray500 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: '700' },
  issueTitle: { fontSize: 20, fontWeight: '800', color: Colors.navy, lineHeight: 27, marginBottom: 10 },
  headerFooter: { gap: 4 },
  headerMeta2: { fontSize: 12, color: Colors.gray500, fontWeight: '500' },

  // Image
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.navy, marginBottom: 12 },

  issueImage: { width: '100%', height: 220, borderRadius: 18 },
  imagePlaceholder: {
    height: 180, backgroundColor: Colors.white, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center', gap: 8,
    borderWidth: 1.5, borderColor: Colors.gray200, borderStyle: 'dashed',
  },
  imagePlaceholderEmoji: { fontSize: 44, opacity: 0.3 },
  imagePlaceholderText: { fontSize: 13, color: Colors.gray400 },

  // Info row
  infoRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginBottom: 20 },
  infoCard: {
    flex: 1, backgroundColor: Colors.white, borderRadius: 14,
    padding: 12, alignItems: 'center', gap: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  infoCardLabel: { fontSize: 9, color: Colors.gray400, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },
  infoCardEmoji: { fontSize: 18 },
  infoCardValue: { fontSize: 11, fontWeight: '700', color: Colors.navy, textAlign: 'center' },

  // Description
  descCard: {
    backgroundColor: Colors.white, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: Colors.gray200,
  },
  descText: { fontSize: 14, color: Colors.gray800, lineHeight: 22 },

  // Progress
  progressTrack: {
    height: 8, backgroundColor: Colors.gray200, borderRadius: 10, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 10 },
  progressPct: { fontSize: 13, fontWeight: '700', color: Colors.orange },

  // Timeline
  timelineCard: {
    backgroundColor: Colors.white, borderRadius: 18, padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  timelineRow: { flexDirection: 'row', gap: 14 },
  timelineLeft: { alignItems: 'center', width: 24 },
  timelineCircle: {
    width: 24, height: 24, borderRadius: 12,
    borderWidth: 2, alignItems: 'center', justifyContent: 'center',
  },
  timelineTick: { fontSize: 11, color: Colors.white, fontWeight: '800' },
  timelineLine: {
    width: 2, flex: 1, minHeight: 28,
    backgroundColor: Colors.gray200, marginVertical: 3,
  },
  timelineContent: { flex: 1, paddingBottom: 22 },
  timelineLabel: { fontSize: 14, color: Colors.gray500, fontWeight: '500' },
  timelineTime: { fontSize: 12, color: Colors.gray400, marginTop: 2 },
  timelinePending: { fontSize: 12, color: Colors.gray200, marginTop: 2, fontStyle: 'italic' },
  timelineNote: {
    fontSize: 12, color: Colors.gray500, marginTop: 4,
    backgroundColor: Colors.gray50, borderRadius: 8, padding: 8,
  },

  // Map
  mapPlaceholder: {
    backgroundColor: Colors.navy + '08', borderRadius: 14,
    borderWidth: 1, borderColor: Colors.navy + '20',
    padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14,
  },
  mapEmoji: { fontSize: 32 },
  mapTitle: { fontSize: 14, fontWeight: '600', color: Colors.navy, marginBottom: 3 },
  mapCoords: { fontSize: 11, color: Colors.gray500 },

  // Authority
  authorityCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.white, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: Colors.gray200,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  authorityIconBox: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: Colors.navy + '10', alignItems: 'center', justifyContent: 'center',
  },
  authorityIcon: { fontSize: 24 },
  authorityName: { fontSize: 14, fontWeight: '700', color: Colors.navy },
  authoritySub: { fontSize: 12, color: Colors.gray500, marginTop: 2 },

  // Comments
  commentCard: {
    backgroundColor: Colors.white, borderRadius: 14, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: Colors.gray200,
  },
  commentHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  commentAvatar: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: Colors.orange, alignItems: 'center', justifyContent: 'center',
  },
  commentAvatarText: { fontSize: 14, fontWeight: '800', color: Colors.white },
  commentAuthor: { fontSize: 13, fontWeight: '700', color: Colors.navy },
  commentTime: { fontSize: 11, color: Colors.gray400 },
  commentText: { fontSize: 13, color: Colors.gray800, lineHeight: 20 },

  // Bottom bar
  bottomBar: {
    position: 'absolute', bottom: 100, left: 20, right: 20,
    flexDirection: 'row', gap: 12,
  },
  upvoteBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: Colors.white, borderRadius: 50, paddingVertical: 14,
    borderWidth: 1.5, borderColor: Colors.gray200,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  upvoteBtnActive: { borderColor: Colors.orange, backgroundColor: Colors.orangeLight },
  upvoteBtnIcon: { fontSize: 16 },
  upvoteBtnText: { fontSize: 14, fontWeight: '700', color: Colors.gray800 },
  shareBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: Colors.orange, borderRadius: 50, paddingVertical: 14,
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  shareBtnIcon: { fontSize: 16 },
  shareBtnText: { fontSize: 14, fontWeight: '700', color: Colors.white },
});