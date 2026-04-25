import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="saved-locations" />
      <Stack.Screen name="language" />
      <Stack.Screen name="how-it-works" />
      <Stack.Screen name="contact" />
      <Stack.Screen name="report-bug" />
      <Stack.Screen name="terms" />
      <Stack.Screen name="privacy" />
    </Stack>
  );
}