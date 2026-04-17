import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

function TabIcon({
  emoji,
  label,
  focused,
  accent = Colors.orange,
}: {
  emoji: string;
  label: string;
  focused: boolean;
  accent?: string;
}) {
  return (
    <View style={[styles.tabItem, focused && { }]}>
      <View style={[styles.iconWrap, focused && { backgroundColor: accent + '18' }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={[styles.tabLabel, { color: focused ? accent : Colors.gray400 }]}>
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" label="Home" focused={focused} accent={Colors.orange} />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.reportBtnWrap}>
              <View style={styles.reportBtn}>
                <Text style={styles.reportBtnText}>📸</Text>
              </View>
              <Text style={[styles.tabLabel, { color: focused ? Colors.orange : Colors.gray400 }]}>
                Report
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="my-issues"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="📋" label="My Issues" focused={focused} accent={Colors.green} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👤" label="Profile" focused={focused} accent={Colors.navy} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 72,
    borderRadius: 24,
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 16,
    paddingBottom: 0,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingTop: 4,
  },
  iconWrap: {
    width: 40,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  // Center report button
  reportBtnWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    marginTop: -20,
  },
  reportBtn: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: Colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  reportBtnText: {
    fontSize: 24,
  },
});