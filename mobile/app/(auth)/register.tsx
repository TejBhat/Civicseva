import { Redirect } from 'expo-router';

// Registration is handled via OTP in login screen
// This file exists only to satisfy Expo Router's file-based routing
export default function RegisterScreen() {
  return <Redirect href="/(auth)/login" />;
}