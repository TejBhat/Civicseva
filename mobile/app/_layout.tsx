import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="issue/[id]" />
        <Stack.Screen name="profile/edit-profile" />
        <Stack.Screen name="profile/saved-locations" />
        <Stack.Screen name="profile/language" />
        <Stack.Screen name="profile/how-it-works" />
        <Stack.Screen name="profile/contact" />
        <Stack.Screen name="profile/report-bug" />
        <Stack.Screen name="profile/terms" />
        <Stack.Screen name="profile/privacy" />
      </Stack>
    </>
  );
}