import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StatusBar,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Colors from '../../constants/colors';

const OTP_LENGTH = 6;
const RESEND_TIMER = 30;
const FAKE_OTP = '123456';

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();

  // Single string value — no array, no per-box state
  const [value, setValue] = useState('');
  const [timer, setTimer] = useState(RESEND_TIMER);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // One ref for the single hidden input
  const inputRef = useRef<TextInput>(null);

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const successScale = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    startTimer();

    // Focus the hidden input after animation
    const t = setTimeout(() => inputRef.current?.focus(), 600);
    return () => {
      clearTimeout(t);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startTimer = () => {
    setTimer(RESEND_TIMER);
    setCanResend(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8,   duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,   duration: 60, useNativeDriver: true }),
    ]).start();
  };

  // Called every keystroke on the hidden input
  const handleChange = (text: string) => {
    // Only digits, max OTP_LENGTH
    const digits = text.replace(/\D/g, '').slice(0, OTP_LENGTH);
    setValue(digits);
    setError('');

    // Auto-verify once all 6 filled
    if (digits.length === OTP_LENGTH) {
      verify(digits);
    }
  };

  const verify = (code: string) => {
    if (code.length < OTP_LENGTH) {
      setError('Please enter all 6 digits');
      shake();
      return;
    }

    if (code !== FAKE_OTP) {
      setError('Wrong OTP. Use 123456 for now 😅');
      shake();
      // Clear so user can retype easily
      setValue('');
      setTimeout(() => inputRef.current?.focus(), 50);
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setSuccess(true);
      Animated.spring(successScale, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }).start();
      setTimeout(() => router.replace('/(tabs)'), 1200);
    }, 1000);
  };

  const handleResend = () => {
    if (!canResend) return;
    setValue('');
    setError('');
    startTimer();
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const maskedPhone = phone
    ? `+91 ${phone.slice(0, 2)}****${phone.slice(-4)}`
    : '+91 ****';

  // ── Success screen ──
  if (success) {
    return (
      <View style={styles.successScreen}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.green} />
        <Animated.View style={[styles.successCard, { transform: [{ scale: successScale }] }]}>
          <View style={styles.successIcon}>
            <Text style={styles.successEmoji}>✅</Text>
          </View>
          <Text style={styles.successTitle}>Verified!</Text>
          <Text style={styles.successSub}>Welcome to CivicSeva 🎉</Text>
        </Animated.View>
      </View>
    );
  }

  // ── Main screen ──
  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Hidden single TextInput — captures all typing */}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        maxLength={OTP_LENGTH}
        style={styles.hiddenInput}
        caretHidden
        autoFocus={false}
      />

      {/* Top decoration */}
      <View style={styles.topDecor}>
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.decorIcon}>
          <Text style={styles.decorIconText}>📨</Text>
        </View>
      </View>

      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.headline}>Check your SMS</Text>
        <Text style={styles.subheadline}>
          We sent a 6-digit OTP to{' '}
          <Text style={styles.phoneHighlight}>{maskedPhone}</Text>
        </Text>

        {/* OTP display boxes — tap anywhere to focus the hidden input */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => inputRef.current?.focus()}
        >
          <Animated.View
            style={[styles.otpRow, { transform: [{ translateX: shakeAnim }] }]}
          >
            {Array(OTP_LENGTH).fill(0).map((_, i) => {
              const char = value[i];
              const isActive = value.length === i; // cursor position
              const isFilled = !!char;

              return (
                <View
                  key={i}
                  style={[
                    styles.otpBox,
                    isActive && styles.otpBoxActive,
                    isFilled && styles.otpBoxFilled,
                    !!error && styles.otpBoxError,
                  ]}
                >
                  <Text style={styles.otpChar}>{char ?? ''}</Text>
                  {isActive && !isFilled && <View style={styles.cursor} />}
                </View>
              );
            })}
          </Animated.View>
        </TouchableOpacity>

        {/* Error / hint */}
        {error ? (
          <Text style={styles.errorText}>⚠ {error}</Text>
        ) : (
          <View style={styles.hintRow}>
            <Text style={styles.hintText}>
              💡 Tap the boxes and type — use{' '}
              <Text style={{ fontWeight: '700', color: Colors.navy }}>123456</Text> for now
            </Text>
          </View>
        )}

        {/* Verify button */}
        <TouchableOpacity
          style={[
            styles.verifyBtn,
            (value.length < OTP_LENGTH || isVerifying) && styles.verifyBtnDisabled,
          ]}
          onPress={() => verify(value)}
          activeOpacity={0.85}
          disabled={isVerifying || value.length < OTP_LENGTH}
        >
          {isVerifying ? (
            <Text style={styles.verifyBtnText}>Verifying...</Text>
          ) : (
            <>
              <Text style={styles.verifyBtnText}>Verify OTP</Text>
              <Text style={styles.verifyIcon}>🔐</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Resend */}
        <View style={styles.resendRow}>
          <Text style={styles.resendLabel}>Didn't receive the OTP? </Text>
          {canResend ? (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.timerPill}>
              <Text style={styles.timerText}>Resend in {timer}s</Text>
            </View>
          )}
        </View>

        {/* Change number */}
        <TouchableOpacity style={styles.changeNumBtn} onPress={() => router.back()}>
          <Text style={styles.changeNumText}>✏️ Change mobile number</Text>
        </TouchableOpacity>

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            OTP expires in 10 minutes. For help, contact{' '}
            <Text style={{ color: Colors.orange, fontWeight: '600' }}>support@civicseva.in</Text>
          </Text>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  // The real input — invisible, sits off-screen
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
    top: -999,
    left: -999,
  },

  topDecor: {
    height: 180,
    backgroundColor: Colors.offWhite,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
    marginBottom: 36,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 24,
  },
  decorCircle1: {
    position: 'absolute',
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: Colors.orange, opacity: 0.08,
    top: -70, right: -50,
  },
  decorCircle2: {
    position: 'absolute',
    width: 150, height: 150, borderRadius: 75,
    backgroundColor: Colors.green, opacity: 0.07,
    bottom: -30, left: -30,
  },
  backBtn: {
    position: 'absolute',
    top: 54, left: 20,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  backArrow: { fontSize: 20, color: Colors.gray800 },
  decorIcon: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: Colors.orange,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35, shadowRadius: 16, elevation: 8,
  },
  decorIconText: { fontSize: 32 },

  content: { paddingHorizontal: 24 },

  headline: {
    fontSize: 28, fontWeight: '800',
    color: Colors.navy, marginBottom: 8, letterSpacing: 0.2,
  },
  subheadline: {
    fontSize: 14, color: Colors.gray500,
    lineHeight: 21, marginBottom: 36,
  },
  phoneHighlight: { color: Colors.navy, fontWeight: '700' },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 16,
  },
  otpBox: {
    flex: 1,
    height: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.gray200,
    backgroundColor: Colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: Colors.orange,
    backgroundColor: Colors.orangeLight,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 10, elevation: 4,
  },
  otpBoxFilled: {
    borderColor: Colors.green,
    backgroundColor: Colors.greenLight,
  },
  otpBoxError: {
    borderColor: '#E85555',
    backgroundColor: '#FFF0F0',
  },
  otpChar: {
    fontSize: 22, fontWeight: '800', color: Colors.navy,
  },
  cursor: {
    position: 'absolute',
    width: 2, height: 24,
    backgroundColor: Colors.orange, borderRadius: 1,
  },

  hintRow: { marginBottom: 4 },
  hintText: { fontSize: 12, color: Colors.gray400, textAlign: 'center' },

  errorText: {
    color: '#E85555', fontSize: 12,
    marginBottom: 4, fontWeight: '500', textAlign: 'center',
  },

  verifyBtn: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 10,
    backgroundColor: Colors.orange,
    paddingVertical: 17, borderRadius: 50, marginTop: 20,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 16, elevation: 8,
  },
  verifyBtnDisabled: {
    backgroundColor: Colors.gray200, shadowOpacity: 0, elevation: 0,
  },
  verifyBtnText: { color: Colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  verifyIcon: { fontSize: 16 },

  resendRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', marginTop: 20,
  },
  resendLabel: { fontSize: 13, color: Colors.gray500 },
  resendLink: { fontSize: 13, fontWeight: '700', color: Colors.orange },
  timerPill: {
    backgroundColor: Colors.gray50,
    paddingVertical: 3, paddingHorizontal: 10,
    borderRadius: 20, borderWidth: 1, borderColor: Colors.gray200,
  },
  timerText: { fontSize: 12, fontWeight: '600', color: Colors.gray500 },

  changeNumBtn: { alignItems: 'center', marginTop: 14 },
  changeNumText: { fontSize: 13, color: Colors.gray400, fontWeight: '500' },

  infoCard: {
    flexDirection: 'row', gap: 10, alignItems: 'flex-start',
    backgroundColor: Colors.orangeLight,
    borderRadius: 14, padding: 14, marginTop: 28,
    borderWidth: 1, borderColor: Colors.orangeMid,
  },
  infoIcon: { fontSize: 16 },
  infoText: { flex: 1, fontSize: 12, color: Colors.orange, lineHeight: 18, fontWeight: '500' },

  // Success screen
  successScreen: {
    flex: 1, backgroundColor: Colors.green,
    alignItems: 'center', justifyContent: 'center',
  },
  successCard: {
    backgroundColor: Colors.white, borderRadius: 28,
    padding: 48, alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15, shadowRadius: 40, elevation: 16,
  },
  successIcon: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.greenLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  successEmoji: { fontSize: 40 },
  successTitle: { fontSize: 28, fontWeight: '800', color: Colors.navy, marginBottom: 6 },
  successSub: { fontSize: 15, color: Colors.gray500 },
});