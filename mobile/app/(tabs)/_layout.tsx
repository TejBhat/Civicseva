import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import Colors from '../../constants/colors';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import Foundation from '@expo/vector-icons/Foundation';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // Let Expo render labels natively — we style them below
        tabBarShowLabel: true,
        tabBarActiveTintColor: Colors.orange,
        tabBarInactiveTintColor: Colors.gray400,

        tabBarLabelStyle: styles.label,

        tabBarStyle: styles.tabBar,

        // This is the key: zero out internal padding so icons sit centered
        tabBarItemStyle: styles.item,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconBox, focused && { backgroundColor: Colors.orange + '18' }]}>
             <FontAwesome name="home" size={26} color="black" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="report"
        options={{
          title: 'Report',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.reportBox, focused && { backgroundColor: Colors.orange + '18' }]}>
              <Entypo name="camera" size={24} color="black" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="my-issues"
        options={{
          title: 'My Issues',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconBox, focused && { backgroundColor: Colors.green + '18' }]}>
              <MaterialIcons name="report" size={26} color="black" />
            </View>
          ),
          tabBarActiveTintColor: Colors.green,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconBox, focused && { backgroundColor: Colors.navy + '18' }]}>
              <Foundation name="torso" size={27} color="black" />
            </View>
          ),
          tabBarActiveTintColor: Colors.navy,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderTopWidth: 0,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 18,

    // Android shadow
    elevation: 14,

    // Remove default Expo padding so items sit flush
    paddingTop: 0,
    paddingBottom: 0,
  },

  // Each tab slot
  item: {
    height: 64,
    paddingTop: 6,
    paddingBottom: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },

  // Label rendered by Expo natively — just size/weight
  label: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
    includeFontPadding: false,
  },

  // Standard icon container
  iconBox: {
    width: 36,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
    lineHeight: 22,
  },

  // Report button — slightly elevated feel
  reportBox: {
    width: 36,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportIcon: {
    fontSize: 20,
    lineHeight: 24,
  },
});