import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';

const INITIAL_LOCATIONS = [
  { id: '1', label: 'Home',   address: '12, 3rd Cross, Rajajinagar, Bengaluru', emoji: '🏠', pinned: true  },
  { id: '2', label: 'Work',   address: 'Manyata Tech Park, Hebbal, Bengaluru',  emoji: '🏢', pinned: true  },
  { id: '3', label: 'Market', address: 'KR Market, Chamrajpet, Bengaluru',      emoji: '🛒', pinned: false },
];

export default function SavedLocationsScreen() {
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);

  const handleDelete = (id: string) => {
    Alert.alert('Remove Location', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setLocations(l => l.filter(x => x.id !== id)) },
    ]);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Locations</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>

        <Text style={styles.hint}>
          Saved locations make it faster to report issues near your frequent spots.
        </Text>

        {locations.map((loc) => (
          <View key={loc.id} style={styles.locationCard}>
            <View style={styles.locationIcon}>
              <Text style={styles.locationEmoji}>{loc.emoji}</Text>
            </View>
            <View style={styles.locationInfo}>
              <View style={styles.locationLabelRow}>
                <Text style={styles.locationLabel}>{loc.label}</Text>
                {loc.pinned && (
                  <View style={styles.pinnedBadge}>
                    <Text style={styles.pinnedText}>📌 Pinned</Text>
                  </View>
                )}
              </View>
              <Text style={styles.locationAddress}>{loc.address}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(loc.id)} style={styles.deleteBtn}>
              <Text style={styles.deleteIcon}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Add new */}
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
          <Text style={styles.addBtnIcon}>➕</Text>
          <Text style={styles.addBtnText}>Add New Location</Text>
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
  hint: { fontSize: 13, color: Colors.gray500, lineHeight: 20, marginBottom: 20 },

  locationCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.white, borderRadius: 16, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  locationIcon: {
    width: 46, height: 46, borderRadius: 14,
    backgroundColor: Colors.orangeLight, alignItems: 'center', justifyContent: 'center',
  },
  locationEmoji: { fontSize: 22 },
  locationInfo: { flex: 1 },
  locationLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  locationLabel: { fontSize: 14, fontWeight: '700', color: Colors.navy },
  pinnedBadge: {
    backgroundColor: Colors.greenLight, borderRadius: 20,
    paddingVertical: 2, paddingHorizontal: 8,
  },
  pinnedText: { fontSize: 10, fontWeight: '600', color: Colors.green },
  locationAddress: { fontSize: 12, color: Colors.gray500, lineHeight: 17 },
  deleteBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FFF0F0', alignItems: 'center', justifyContent: 'center',
  },
  deleteIcon: { fontSize: 12, color: '#E85555', fontWeight: '700' },

  addBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: Colors.white, borderRadius: 16, paddingVertical: 16,
    borderWidth: 1.5, borderColor: Colors.orange, borderStyle: 'dashed', marginTop: 4,
  },
  addBtnIcon: { fontSize: 16 },
  addBtnText: { fontSize: 14, fontWeight: '700', color: Colors.orange },
});