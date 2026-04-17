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
import Ionicons from '@expo/vector-icons/Ionicons';

const OTP_LENGTH = 6;
const RESEND_TIMER = 30;

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [activeIndex, setActiveIndex] = useState(0);
  const [timer, setTimer] = useState(RESEND_TIMER);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const inputRefs = useRef<(TextInput | null)[]>(Array(OTP_LENGTH).fill(null));
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const successScale = useRef(new Animated.Value(0)).current;
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    startTimer();
    setTimeout(() => inputRefs.current[0]?.focus(), 600);

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, []);

  const startTimer = () => {
    setTimer(RESEND_TIMER);
    setCanResend(false);
    if (timerInterval.current) clearInterval(timerInterval.current);

    timerInterval.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (timerInterval.current) clearInterval(timerInterval.current);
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

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    setError('');

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }

    // Auto verify when all filled
    if (digit && index === OTP_LENGTH - 1) {
      const fullOtp = [...newOtp.slice(0, OTP_LENGTH - 1), digit].join('');
      if (fullOtp.length === OTP_LENGTH) {
        handleVerify(fullOtp);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newOtp = [...otp];
      if (otp[index]) {
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
        setActiveIndex(index - 1);
      }
    }
  };

  const handleVerify = (fullOtp?: string) => {
    const code = fullOtp ?? otp.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter all 6 digits');
      shake();
      return;
    }

    setIsVerifying(true);

    // Placeholder: replace with real API call
    setTimeout(() => {
      setIsVerifying(false);
      // Simulate success
      setSuccess(true);
      Animated.spring(successScale, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }).start();
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 1200);
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setError('');
    inputRefs.current[0]?.focus();
    setActiveIndex(0);
    startTimer();
  };

  const maskedPhone = phone
    ? `+91 ${phone.slice(0, 2)}****${phone.slice(-4)}`
    : '+91 ****';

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

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Top decoration */}
      <View style={styles.topDecor}>
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={24} color="black" />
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

        {/* OTP Boxes */}
        <Animated.View
          style={[
            styles.otpRow,
            { transform: [{ translateX: shakeAnim }] },
          ]}
        >
          {Array(OTP_LENGTH).fill(0).map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                inputRefs.current[i]?.focus();
                setActiveIndex(i);
              }}
              activeOpacity={1}
            >
              <View
                style={[
                  styles.otpBox,
                  activeIndex === i && styles.otpBoxActive,
                  otp[i] && styles.otpBoxFilled,
                  error && styles.otpBoxError,
                ]}
              >
                <TextInput
                  ref={(ref) => { inputRefs.current[i] = ref; }}
                  style={styles.otpInput}
                  value={otp[i]}
                  onChangeText={(text) => handleChange(text, i)}
                  onKeyPress={(e) => handleKeyPress(e, i)}
                  onFocus={() => setActiveIndex(i)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                  caretHidden
                />
                {/* Cursor blink when active and empty */}
                {activeIndex === i && !otp[i] && (
                  <View style={styles.cursor} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Error or progress */}
        {error ? (
          <Text style={styles.errorText}>⚠ {error}</Text>
        ) : (
          <View style={styles.progressDots}>
            {otp.map((d, i) => (
              <View
                key={i}
                style={[
                  styles.progressDot,
                  d && { backgroundColor: Colors.orange },
                ]}
              />
            ))}
          </View>
        )}

        {/* Verify button */}
        <TouchableOpacity
          style={[
            styles.verifyBtn,
            (otp.join('').length < OTP_LENGTH || isVerifying) && styles.verifyBtnDisabled,
          ]}
          onPress={() => handleVerify()}
          activeOpacity={0.85}
          disabled={isVerifying}
        >
          {isVerifying ? (
            <View style={styles.loadingRow}>
              <Text style={styles.verifyBtnText}>Verifying</Text>
              <Text style={styles.loadingDots}>...</Text>
            </View>
          ) : (
            <>
              <Text style={styles.verifyBtnText}>Verify OTP</Text>
              <Text style={styles.verifyIcon}>🔐</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Resend section */}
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
        <TouchableOpacity
          style={styles.changeNumBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.changeNumText}>✏️ Change mobile number</Text>
        </TouchableOpacity>

        {/* Info */}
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
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.orange,
    opacity: 0.08,
    top: -70,
    right: -50,
  },
  decorCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: Colors.green,
    opacity: 0.07,
    bottom: -30,
    left: -30,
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
  backArrow: { fontSize: 20, color: Colors.gray800 },
  decorIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: Colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  decorIconText: { fontSize: 32 },

  content: {
    paddingHorizontal: 24,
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
    marginBottom: 36,
  },
  phoneHighlight: {
    color: Colors.navy,
    fontWeight: '700',
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  otpBox: {
    width: 48,
    height: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.gray200,
    backgroundColor: Colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  otpBoxActive: {
    borderColor: Colors.orange,
    backgroundColor: Colors.orangeLight,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  otpBoxFilled: {
    borderColor: Colors.green,
    backgroundColor: Colors.greenLight,
  },
  otpBoxError: {
    borderColor: '#E85555',
    backgroundColor: '#FFF0F0',
  },
  otpInput: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.navy,
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },
  cursor: {
    position: 'absolute',
    width: 2,
    height: 24,
    backgroundColor: Colors.orange,
    borderRadius: 1,
  },

  progressDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 4,
  },
  progressDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gray200,
  },

  errorText: {
    color: '#E85555',
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
    textAlign: 'center',
  },

  verifyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.orange,
    paddingVertical: 17,
    borderRadius: 50,
    marginTop: 20,
    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  verifyBtnDisabled: {
    backgroundColor: Colors.gray200,
    shadowOpacity: 0,
    elevation: 0,
  },
  verifyBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  verifyIcon: { fontSize: 16 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  loadingDots: { color: Colors.white, fontSize: 16, fontWeight: '700' },

  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  resendLabel: { fontSize: 13, color: Colors.gray500 },
  resendLink: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.orange,
  },
  timerPill: {
    backgroundColor: Colors.gray50,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  timerText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.gray500,
  },

  changeNumBtn: {
    alignItems: 'center',
    marginTop: 14,
  },
  changeNumText: {
    fontSize: 13,
    color: Colors.gray400,
    fontWeight: '500',
  },

  infoCard: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: Colors.orangeLight,
    borderRadius: 14,
    padding: 14,
    marginTop: 28,
    borderWidth: 1,
    borderColor: Colors.orangeMid,
  },
  infoIcon: { fontSize: 16 },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.orange,
    lineHeight: 18,
    fontWeight: '500',
  },

  // Success screen
  successScreen: {
    flex: 1,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCard: {
    backgroundColor: Colors.white,
    borderRadius: 28,
    padding: 48,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 16,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  successEmoji: { fontSize: 40 },
  successTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.navy,
    marginBottom: 6,
  },
  successSub: {
    fontSize: 15,
    color: Colors.gray500,
  },
});