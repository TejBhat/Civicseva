import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import Colors from '../../constants/colors';
import Ionicons from '@expo/vector-icons/Ionicons';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState('');

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8,   duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,   duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleSendOtp = () => {
    const cleaned = phone.replace(/\s/g, '');
    if (cleaned.length !== 10 || !/^\d+$/.test(cleaned)) {
      setError('Please enter a valid 10-digit mobile number');
      shake();
      return;
    }
    setError('');
    // Navigate to OTP screen, pass phone number
    router.push({ pathname: '/(auth)/otp', params: { phone: cleaned } });
  };

  const formatPhone = (text: string) => {
    // Keep only digits, max 10
    const digits = text.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    if (error) setError('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Top decoration */}
        <View style={styles.topDecor}>
          <View style={styles.decorCircleOrange} />
          <View style={styles.decorCircleGreen} />

          {/* Back button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back-outline" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* Brand mark */}
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Text style={styles.brandEmoji}>🏛️</Text>
            </View>
            <Text style={styles.brandName}>
              Civic<Text style={{ color: Colors.orange }}>Seva</Text>
            </Text>
          </View>

          {/* Headline */}
          <Text style={styles.headline}>Welcome back 👋</Text>
          <Text style={styles.subheadline}>
            Enter your mobile number to log in or create an account.
          </Text>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>continue with phone</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Phone input card */}
          <Animated.View
            style={[
              styles.inputCard,
              focused && styles.inputCardFocused,
              error ? styles.inputCardError : null,
              { transform: [{ translateX: shakeAnim }] },
            ]}
          >
            <View style={styles.prefixBox}>
              <Text style={styles.flag}>🇮🇳</Text>
              <Text style={styles.prefix}>+91</Text>
            </View>
            <View style={styles.inputDivider} />
            <TextInput
              style={styles.input}
              placeholder=""
              placeholderTextColor={Colors.gray400}
              keyboardType="number-pad"
              value={phone}
              onChangeText={formatPhone}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              maxLength={10}
              returnKeyType="done"
              onSubmitEditing={handleSendOtp}
            />
            {phone.length === 10 && (
              <View style={styles.checkMark}>
                <Text style={styles.checkText}>✓</Text>
              </View>
            )}
          </Animated.View>

          {/* Error */}
          {error ? (
            <Text style={styles.errorText}>⚠ {error}</Text>
          ) : (
            <Text style={styles.helperText}>
              We'll send a 6-digit OTP to verify your number
            </Text>
          )}

          {/* CTA */}
          <TouchableOpacity
            style={[
              styles.otpBtn,
              phone.length !== 10 && styles.otpBtnDisabled,
            ]}
            onPress={handleSendOtp}
            activeOpacity={0.85}
          >
            <Text style={styles.otpBtnText}>Send OTP</Text>
            <Text style={styles.otpBtnIcon}></Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text style={styles.terms}>
            By continuing, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>

          {/* Info card */}
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🛡️</Text>
            <Text style={styles.infoText}>
              Your number is only used for authentication. We never share it with third parties.
            </Text>
          </View>
        </Animated.View>

        {/* Bottom issue strip */}
        <View style={styles.issueStrip}>
          {['🕳️ Potholes', '🗑️ Garbage', '💡 Lights', '💧 Leaks'].map((item, i) => (
            <View key={i} style={styles.issuePill}>
              <Text style={styles.issuePillText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scroll: {
    flexGrow: 1,
  },

  topDecor: {
    height: 180,
    backgroundColor: Colors.offWhite,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
    marginBottom: 32,
  },
  decorCircleOrange: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.orange,
    opacity: 0.08,
    top: -60,
    right: -40,
  },
  decorCircleGreen: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.green,
    opacity: 0.07,
    bottom: -40,
    left: -20,
  },

  backBtn: {
    position: 'absolute',
    top: 54,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  
  content: {
    paddingHorizontal: 24,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  brandIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandEmoji: { fontSize: 20 },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.navy,
  },

  headline: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.navy,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  subheadline: {
    fontSize: 14,
    color: Colors.gray500,
    lineHeight: 21,
    marginBottom: 28,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray200,
  },
  dividerText: {
    fontSize: 11,
    color: Colors.gray400,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.gray200,
    borderRadius: 16,
    backgroundColor: Colors.white,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  inputCardFocused: {
    borderColor: Colors.orange,
    shadowColor: Colors.orange,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  inputCardError: {
    borderColor: '#E85555',
  },

  prefixBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 18,
    backgroundColor: Colors.gray50,
  },
  flag: { fontSize: 18 },
  prefix: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.gray800,
  },

  inputDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.gray200,
  },

  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.gray800,
    paddingHorizontal: 14,
    paddingVertical: 18,
    letterSpacing: 1,
  },

  checkMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkText: {
    color: Colors.green,
    fontSize: 14,
    fontWeight: '700',
  },

  errorText: {
    color: '#E85555',
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
    fontWeight: '500',
  },
  helperText: {
    color: Colors.gray400,
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
  },

  otpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.orange,
    paddingVertical: 17,
    borderRadius: 50,
    marginTop: 24,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  otpBtnDisabled: {
    backgroundColor: Colors.gray200,
    shadowOpacity: 0,
    elevation: 0,
  },
  otpBtnText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  otpBtnIcon: { fontSize: 16 },

  terms: {
    fontSize: 11,
    color: Colors.gray400,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 17,
  },
  termsLink: {
    color: Colors.orange,
    fontWeight: '600',
  },

  infoCard: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: Colors.greenLight,
    borderRadius: 14,
    padding: 14,
    marginTop: 24,
    borderWidth: 1,
    borderColor: Colors.greenMid,
  },
  infoIcon: { fontSize: 18 },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.green,
    lineHeight: 18,
    fontWeight: '500',
  },

  issueStrip: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 28,
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  issuePill: {
    backgroundColor: Colors.gray50,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  issuePillText: {
    fontSize: 12,
    color: Colors.gray500,
    fontWeight: '500',
  },
});