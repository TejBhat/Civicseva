import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

export default function ReportScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>📸 Report Screen{'\n'}Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18, fontWeight: '700', color: Colors.gray500, textAlign: 'center', lineHeight: 28 },
});