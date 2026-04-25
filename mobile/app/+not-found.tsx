import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import Colors from '../constants/colors';

export default function NotFoundScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.emoji}>🏚️</Text>
      <Text style={styles.title}>Page Not Found</Text>
      <Text style={styles.sub}>The screen you're looking for doesn't exist.</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.btnText}>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1, backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center', padding: 32,
  },
  emoji: { fontSize: 64, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '800', color: Colors.navy, marginBottom: 10 },
  sub: { fontSize: 14, color: Colors.gray500, textAlign: 'center', lineHeight: 21, marginBottom: 32 },
  btn: {
    backgroundColor: Colors.orange, borderRadius: 50,
    paddingVertical: 14, paddingHorizontal: 36,
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  btnText: { fontSize: 15, fontWeight: '700', color: Colors.white },
});