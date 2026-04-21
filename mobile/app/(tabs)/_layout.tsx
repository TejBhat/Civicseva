import React, { useRef, useState } from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import PagerView from 'react-native-pager-view';
import Colors from '../../constants/colors';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import Foundation from '@expo/vector-icons/Foundation';

// Import screens directly so PagerView can render them
import HomeScreen    from './index';
import ReportScreen  from './report';
import MyIssues      from './my-issues';
import ProfileScreen from './profile';

export default function TabsLayout() {
  const pagerRef = useRef<PagerView>(null);
  const [activePage, setActivePage] = useState(0);

  // Called when user swipes — syncs the Tabs navigator to match
  const onPageSelected = (e: any) => {
    setActivePage(e.nativeEvent.position);
  };

  return (
    <View style={styles.root}>
      {/* PagerView fills the whole screen above the tab bar */}
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={onPageSelected}
        scrollEnabled={true}
        overdrag={false}
      >
        <View key="0" style={styles.page}><HomeScreen /></View>
        <View key="1" style={styles.page}><ReportScreen /></View>
        <View key="2" style={styles.page}><MyIssues /></View>
        <View key="3" style={styles.page}><ProfileScreen /></View>
      </PagerView>

      {/* ── Your exact tab bar, unchanged ── */}
      {/* Tapping a tab calls pagerRef.setPage() to swipe programmatically */}
      <View style={styles.tabBar}>

        {/* Home */}
        <View style={styles.item}>
          <View
            style={[styles.iconBox, activePage === 0 && { backgroundColor: Colors.orange + '18' }]}
          >
            <FontAwesome
              name="home"
              size={26}
              color={activePage === 0 ? Colors.orange : Colors.gray800}
              onPress={() => { pagerRef.current?.setPage(0); setActivePage(0); }}
            />
          </View>
          <Text style={[styles.label, { color: activePage === 0 ? Colors.orange : Colors.gray800 }]}>
            Home
          </Text>
        </View>

        {/* Report */}
        <View style={styles.item}>
          <View
            style={[styles.reportBox, activePage === 1 && { backgroundColor: Colors.orange + '18' }]}
          >
            <Entypo
              name="camera"
              size={24}
              color={activePage === 1 ? Colors.orange : Colors.gray800}
              onPress={() => { pagerRef.current?.setPage(1); setActivePage(1); }}
            />
          </View>
          <Text style={[styles.label, { color: activePage === 1 ? Colors.orange : Colors.gray800 }]}>
            Report
          </Text>
        </View>

        {/* My Issues */}
        <View style={styles.item}>
          <View
            style={[styles.iconBox, activePage === 2 && { backgroundColor: Colors.green + '18' }]}
          >
            <MaterialIcons
              name="report"
              size={26}
              color={activePage === 2 ? Colors.green : Colors.gray800}
              onPress={() => { pagerRef.current?.setPage(2); setActivePage(2); }}
            />
          </View>
          <Text style={[styles.label, { color: activePage === 2 ? Colors.green : Colors.gray800 }]}>
            My Issues
          </Text>
        </View>

        {/* Profile */}
        <View style={styles.item}>
          <View
            style={[styles.iconBox, activePage === 3 && { backgroundColor: Colors.navy + '18' }]}
          >
            <Foundation
              name="torso"
              size={27}
              color={activePage === 3 ? Colors.navy : Colors.gray800}
              onPress={() => { pagerRef.current?.setPage(3); setActivePage(3); }}
            />
          </View>
          <Text style={[styles.label, { color: activePage === 3 ? Colors.navy : Colors.gray800 }]}>
            Profile
          </Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },

  pager: {
    flex: 1,
  },

  page: {
    flex: 1,
  },

  // ── Everything below is your exact original styles, unchanged ──

  tabBar: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    flexDirection: 'row',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 18,

    elevation: 14,

    paddingTop: 0,
    paddingBottom: 0,
  },

  item: {
    flex: 1,
    height: 64,
    paddingTop: 6,
    paddingBottom: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },

  label: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
    includeFontPadding: false,
  },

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