import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Animated,
  Alert,
  Dimensions,
  Image,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import Colors from '../../constants/colors';

const { width } = Dimensions.get('window');

const ISSUE_TYPES = [
  { id: 'pothole',   emoji: '🕳️', label: 'Pothole',     color: Colors.orange },
  { id: 'garbage',  emoji: '🗑️', label: 'Garbage',     color: Colors.green  },
  { id: 'water',    emoji: '💧', label: 'Water Leak',  color: '#2196F3'     },
  { id: 'light',    emoji: '💡', label: 'Streetlight', color: '#F0A500'     },
  { id: 'road',     emoji: '🚧', label: 'Road Damage', color: Colors.orange },
  { id: 'drainage', emoji: '🌊', label: 'Drainage',    color: '#2196F3'     },
];

const STEPS = ['Type', 'Photo', 'Details', 'Review'];

type LocationData = {
  coords: { latitude: number; longitude: number };
  address: string;
  ward: string;
} | null;

export default function ReportScreen() {
  const [step, setStep]               = useState(0);
  const [issueType, setIssueType]     = useState('');
  const [photoUri, setPhotoUri]       = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [landmark, setLandmark]       = useState('');
  const [location, setLocation]       = useState<LocationData>(null);
  const [locLoading, setLocLoading]   = useState(false);
  const [submitted, setSubmitted]     = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0)).current;

  // Auto-fetch GPS when user reaches Details step
  useEffect(() => {
    if (step === 2 && !location) fetchLocation();
  }, [step]);

  // ── GPS ──────────────────────────────────────────────
  const fetchLocation = async () => {
    setLocLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location access is needed to pin the issue.');
        setLocLoading(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      // Reverse geocode to get human-readable address
      const [geo] = await Location.reverseGeocodeAsync({
        latitude:  pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      const address = [geo.name, geo.street, geo.district, geo.city]
        .filter(Boolean).join(', ');
      setLocation({
        coords: { latitude: pos.coords.latitude, longitude: pos.coords.longitude },
        address: address || 'Location detected',
        ward: geo.subregion ?? geo.district ?? 'Your Ward',
      });
    } catch {
      Alert.alert('Could not get location', 'Please try again or enter manually.');
    } finally {
      setLocLoading(false);
    }
  };

  // ── Camera ───────────────────────────────────────────
  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Camera access is needed to take a photo.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  // ── Gallery ──────────────────────────────────────────
  const openGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Gallery access is needed to pick a photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  // ── Navigation ───────────────────────────────────────
  const animateProgress = (toStep: number) => {
    Animated.timing(progressAnim, {
      toValue: (toStep / (STEPS.length - 1)) * (width - 48),
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const goNext = () => {
    if (step === 0 && !issueType) {
      Alert.alert('Pick an issue type to continue');
      return;
    }
    const next = step + 1;
    setStep(next);
    animateProgress(next);
  };

  const goBack = () => {
    const prev = step - 1;
    setStep(prev);
    animateProgress(prev);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    Animated.spring(successScale, {
      toValue: 1, friction: 4, tension: 50, useNativeDriver: true,
    }).start();
  };

  const selectedType = ISSUE_TYPES.find(t => t.id === issueType);

  // ── Success screen ────────────────────────────────────
  if (submitted) {
    return (
      <View style={styles.successScreen}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.green} />
        <Animated.View style={[styles.successCard, { transform: [{ scale: successScale }] }]}>
          <View style={styles.successIconWrap}>
            <Text style={styles.successEmoji}>✅</Text>
          </View>
          <Text style={styles.successTitle}>Report Submitted!</Text>
          <Text style={styles.successSub}>
            Your issue has been sent to the municipal authority. You'll get updates as it progresses.
          </Text>
          <View style={styles.successMeta}>
            <Text style={styles.successMetaText}>📋 Issue ID: #CS-{Math.floor(Math.random() * 9000) + 1000}</Text>
            <Text style={styles.successMetaText}>⏱ Avg response: 24–48 hours</Text>
            {location && (
              <Text style={styles.successMetaText}>📍 {location.address}</Text>
            )}
          </View>
          <TouchableOpacity
            style={styles.successBtn}
            onPress={() => {
              setSubmitted(false); setStep(0); setIssueType('');
              setPhotoUri(null); setDescription(''); setLandmark('');
              setLocation(null); animateProgress(0);
            }}
          >
            <Text style={styles.successBtnText}>Report Another Issue</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  }

  // ── Main screen ───────────────────────────────────────
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerDecor} />
        <View style={styles.headerTop}>
          {step > 0 ? (
            <TouchableOpacity style={styles.backBtn} onPress={goBack}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.backBtn} />
          )}
          <Text style={styles.headerTitle}>Report Issue</Text>
          <View style={styles.stepPill}>
            <Text style={styles.stepPillText}>{step + 1}/{STEPS.length}</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressAnim }]} />
        </View>
        <View style={styles.stepLabels}>
          {STEPS.map((s, i) => (
            <Text key={i} style={[styles.stepLabel, i <= step && styles.stepLabelActive]}>{s}</Text>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ── STEP 0: Issue Type ── */}
        {step === 0 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>What's the issue?</Text>
            <Text style={styles.stepSub}>Select the category that best describes the problem.</Text>
            <View style={styles.typeGrid}>
              {ISSUE_TYPES.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[styles.typeCard, issueType === type.id && { borderColor: type.color, backgroundColor: type.color + '10' }]}
                  onPress={() => setIssueType(type.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.typeEmoji}>{type.emoji}</Text>
                  <Text style={[styles.typeLabel, issueType === type.id && { color: type.color, fontWeight: '700' }]}>
                    {type.label}
                  </Text>
                  {issueType === type.id && (
                    <View style={[styles.typeCheck, { backgroundColor: type.color }]}>
                      <Text style={styles.typeCheckText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* ── STEP 1: Photo ── */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>Add a photo</Text>
            <Text style={styles.stepSub}>A clear photo helps authorities identify the issue faster.</Text>

            {/* Show captured image or camera button */}
            {photoUri ? (
              <View style={styles.photoPreviewWrap}>
                <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                <TouchableOpacity
                  style={styles.retakeBtn}
                  onPress={() => setPhotoUri(null)}
                >
                  <Text style={styles.retakeBtnText}>✕ Retake</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <TouchableOpacity style={styles.photoBox} onPress={openCamera} activeOpacity={0.8}>
                  <View style={styles.photoInner}>
                    <View style={styles.cameraIconWrap}>
                      <Text style={styles.cameraIcon}>📷</Text>
                    </View>
                    <Text style={styles.photoTitle}>Take a Photo</Text>
                    <Text style={styles.photoSub}>Tap to open camera</Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.orRow}>
                  <View style={styles.orLine} />
                  <Text style={styles.orText}>or</Text>
                  <View style={styles.orLine} />
                </View>

                <TouchableOpacity style={styles.galleryBtn} onPress={openGallery} activeOpacity={0.8}>
                  <Text style={styles.galleryBtnIcon}>🖼️</Text>
                  <Text style={styles.galleryBtnText}>Choose from Gallery</Text>
                </TouchableOpacity>
              </>
            )}

            <View style={styles.photoTipCard}>
              <Text style={styles.photoTipIcon}>💡</Text>
              <Text style={styles.photoTipText}>Make sure the issue is clearly visible. Avoid blurry or dark photos.</Text>
            </View>

            <Text style={styles.skipPhoto} onPress={goNext}>Skip for now →</Text>
          </View>
        )}

        {/* ── STEP 2: Details ── */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>Add details</Text>
            <Text style={styles.stepSub}>Help authorities understand the exact problem.</Text>

            {selectedType && (
              <View style={[styles.selectedTypePill, { backgroundColor: selectedType.color + '15', borderColor: selectedType.color }]}>
                <Text>{selectedType.emoji}</Text>
                <Text style={[styles.selectedTypeText, { color: selectedType.color }]}>{selectedType.label}</Text>
              </View>
            )}

            {/* GPS Location */}
            <View style={styles.fieldLabel}>
              <Text style={styles.fieldLabelText}>📍 Location</Text>
            </View>

            {locLoading ? (
              <View style={styles.locationLoading}>
                <ActivityIndicator color={Colors.orange} size="small" />
                <Text style={styles.locationLoadingText}>Detecting your location...</Text>
              </View>
            ) : location ? (
              <View style={styles.locationCard}>
                <View style={styles.locationLeft}>
                  <Text style={styles.locationPrimary}>{location.address}</Text>
                  <Text style={styles.locationSub}>
                    📌 {location.coords.latitude.toFixed(5)}, {location.coords.longitude.toFixed(5)}
                    {'  ·  '}{location.ward}
                  </Text>
                </View>
                <TouchableOpacity style={styles.locationEditBtn} onPress={fetchLocation}>
                  <Text style={styles.locationEditText}>Refresh</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.locationFetchBtn} onPress={fetchLocation}>
                <Text style={styles.locationFetchIcon}>📍</Text>
                <Text style={styles.locationFetchText}>Tap to detect location</Text>
              </TouchableOpacity>
            )}

            {/* Landmark */}
            <View style={styles.fieldLabel}>
              <Text style={styles.fieldLabelText}>🏠 Nearest Landmark</Text>
              <Text style={styles.fieldOptional}>optional</Text>
            </View>
            <TextInput
              style={styles.textField}
              placeholder="e.g. Opposite KFC, near bus stop"
              placeholderTextColor={Colors.gray400}
              value={landmark}
              onChangeText={setLandmark}
            />

            {/* Description */}
            <View style={styles.fieldLabel}>
              <Text style={styles.fieldLabelText}>📝 Description</Text>
            </View>
            <TextInput
              style={[styles.textField, styles.textArea]}
              placeholder="Describe the issue — size, severity, how long it's been there..."
              placeholderTextColor={Colors.gray400}
              value={description}
              onChangeText={(t) => setDescription(t.slice(0, 200))}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            <Text style={styles.charCount}>{description.length}/200</Text>
          </View>
        )}

        {/* ── STEP 3: Review ── */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepHeading}>Review & Submit</Text>
            <Text style={styles.stepSub}>Check everything before sending to the authority.</Text>

            <View style={styles.reviewCard}>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Issue Type</Text>
                <View style={styles.reviewVal}>
                  {selectedType && <><Text>{selectedType.emoji}</Text><Text style={styles.reviewValText}>{selectedType.label}</Text></>}
                </View>
              </View>
              <View style={styles.reviewDivider} />

              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Location</Text>
                <Text style={[styles.reviewValText, { flexShrink: 1, textAlign: 'right' }]}>
                  {location ? location.address : 'Not set'}
                  {landmark ? `\nNear: ${landmark}` : ''}
                </Text>
              </View>
              <View style={styles.reviewDivider} />

              <View style={styles.reviewRow}>
                <Text style={styles.reviewKey}>Photo</Text>
                {photoUri ? (
                  <Image source={{ uri: photoUri }} style={styles.reviewPhoto} />
                ) : (
                  <View style={styles.photoPlaceholderSmall}>
                    <Text style={styles.photoPlaceholderText}>📷 No photo</Text>
                  </View>
                )}
              </View>
              <View style={styles.reviewDivider} />

              <View style={[styles.reviewRow, { alignItems: 'flex-start' }]}>
                <Text style={styles.reviewKey}>Description</Text>
                <Text style={[styles.reviewValText, { flexShrink: 1, textAlign: 'right' }]}>
                  {description || 'None'}
                </Text>
              </View>
            </View>

            <View style={styles.authorityCard}>
              <Text style={styles.authorityIcon}>🏛️</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.authorityTitle}>Sent to: BBMP Ward 8</Text>
                <Text style={styles.authoritySub}>Bruhat Bengaluru Mahanagara Palike</Text>
              </View>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: step === 3 ? Colors.green : Colors.orange }]}
          onPress={step === 3 ? handleSubmit : goNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextBtnText}>
            {step === 3 ? '🚀 Submit Report' : 'Continue →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.offWhite },

  header: {
    backgroundColor: Colors.white,
    paddingTop: 54, paddingBottom: 16, paddingHorizontal: 24,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
    overflow: 'hidden', marginBottom: 20,
  },
  headerDecor: {
    position: 'absolute', top: -40, right: -40,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.orange, opacity: 0.06,
  },
  headerTop: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 16,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: Colors.gray50, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.gray200,
  },
  backArrow: { fontSize: 18, color: Colors.gray800 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: Colors.navy },
  stepPill: {
    backgroundColor: Colors.orangeLight, borderRadius: 20,
    paddingVertical: 4, paddingHorizontal: 12,
    borderWidth: 1, borderColor: Colors.orangeMid,
  },
  stepPillText: { fontSize: 12, fontWeight: '700', color: Colors.orange },
  progressTrack: {
    height: 4, backgroundColor: Colors.gray200, borderRadius: 10,
    overflow: 'hidden', marginBottom: 10,
  },
  progressFill: { height: '100%', backgroundColor: Colors.orange, borderRadius: 10 },
  stepLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  stepLabel: { fontSize: 11, color: Colors.gray400, fontWeight: '500' },
  stepLabelActive: { color: Colors.orange, fontWeight: '700' },

  scroll: { paddingHorizontal: 20, paddingBottom: 140 },
  stepContent: {},
  stepHeading: { fontSize: 24, fontWeight: '800', color: Colors.navy, marginBottom: 6 },
  stepSub: { fontSize: 14, color: Colors.gray500, lineHeight: 21, marginBottom: 24 },

  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  typeCard: {
    width: (width - 64) / 2, backgroundColor: Colors.white,
    borderRadius: 16, borderWidth: 1.5, borderColor: Colors.gray200,
    padding: 18, alignItems: 'center', gap: 8, position: 'relative',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  typeEmoji: { fontSize: 32 },
  typeLabel: { fontSize: 13, fontWeight: '600', color: Colors.gray800 },
  typeCheck: {
    position: 'absolute', top: 8, right: 8,
    width: 20, height: 20, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  typeCheckText: { fontSize: 11, color: Colors.white, fontWeight: '700' },

  // Photo step
  photoPreviewWrap: { borderRadius: 20, overflow: 'hidden', marginBottom: 16, position: 'relative' },
  photoPreview: { width: '100%', height: 220, borderRadius: 20 },
  retakeBtn: {
    position: 'absolute', top: 10, right: 10,
    backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 20,
    paddingVertical: 6, paddingHorizontal: 14,
  },
  retakeBtnText: { color: Colors.white, fontSize: 12, fontWeight: '700' },

  photoBox: {
    backgroundColor: Colors.white, borderRadius: 20,
    borderWidth: 2, borderColor: Colors.gray200,
    borderStyle: 'dashed', height: 180,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  photoInner: { alignItems: 'center', gap: 10 },
  cameraIconWrap: {
    width: 60, height: 60, borderRadius: 18,
    backgroundColor: Colors.orangeLight, alignItems: 'center', justifyContent: 'center',
  },
  cameraIcon: { fontSize: 26 },
  photoTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy },
  photoSub: { fontSize: 13, color: Colors.gray500 },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  orLine: { flex: 1, height: 1, backgroundColor: Colors.gray200 },
  orText: { fontSize: 12, color: Colors.gray400, fontWeight: '500' },
  galleryBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: Colors.white, borderRadius: 14,
    borderWidth: 1.5, borderColor: Colors.gray200, paddingVertical: 14, marginBottom: 20,
  },
  galleryBtnIcon: { fontSize: 18 },
  galleryBtnText: { fontSize: 14, fontWeight: '600', color: Colors.gray800 },
  photoTipCard: {
    flexDirection: 'row', gap: 10, alignItems: 'flex-start',
    backgroundColor: Colors.greenLight, borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: Colors.greenMid, marginBottom: 16,
  },
  photoTipIcon: { fontSize: 16 },
  photoTipText: { flex: 1, fontSize: 12, color: Colors.green, lineHeight: 18 },
  skipPhoto: { textAlign: 'center', fontSize: 13, color: Colors.gray400, fontWeight: '600' },

  // Details step — location
  selectedTypePill: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    alignSelf: 'flex-start', borderRadius: 20,
    paddingVertical: 6, paddingHorizontal: 14, borderWidth: 1, marginBottom: 20,
  },
  selectedTypeText: { fontSize: 13, fontWeight: '700' },
  fieldLabel: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 8,
  },
  fieldLabelText: { fontSize: 13, fontWeight: '600', color: Colors.navy },
  fieldOptional: { fontSize: 11, color: Colors.gray400 },

  locationLoading: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1.5,
    borderColor: Colors.orange, padding: 16, marginBottom: 18,
  },
  locationLoadingText: { fontSize: 13, color: Colors.orange, fontWeight: '500' },

  locationCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: 14, borderWidth: 1.5, borderColor: Colors.green,
    padding: 14, marginBottom: 18, gap: 12,
  },
  locationLeft: { flex: 1 },
  locationPrimary: { fontSize: 14, fontWeight: '600', color: Colors.navy },
  locationSub: { fontSize: 11, color: Colors.gray500, marginTop: 3 },
  locationEditBtn: {
    backgroundColor: Colors.greenLight, borderRadius: 20,
    paddingVertical: 4, paddingHorizontal: 12,
  },
  locationEditText: { fontSize: 12, fontWeight: '700', color: Colors.green },

  locationFetchBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1.5,
    borderColor: Colors.gray200, padding: 16, marginBottom: 18,
  },
  locationFetchIcon: { fontSize: 20 },
  locationFetchText: { fontSize: 14, fontWeight: '600', color: Colors.gray800 },

  textField: {
    backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1.5,
    borderColor: Colors.gray200, paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 14, color: Colors.gray800, marginBottom: 18,
  },
  textArea: { height: 110, marginBottom: 4 },
  charCount: { fontSize: 11, color: Colors.gray400, textAlign: 'right', marginBottom: 4 },

  // Review step
  reviewCard: {
    backgroundColor: Colors.white, borderRadius: 18,
    borderWidth: 1.5, borderColor: Colors.gray200,
    padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  reviewRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 10, gap: 12,
  },
  reviewKey: { fontSize: 13, color: Colors.gray500, fontWeight: '500', width: 90 },
  reviewVal: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  reviewValText: { fontSize: 13, fontWeight: '600', color: Colors.navy },
  reviewDivider: { height: 1, backgroundColor: Colors.gray200 },
  reviewPhoto: { width: 72, height: 54, borderRadius: 10 },
  photoPlaceholderSmall: {
    backgroundColor: Colors.gray50, borderRadius: 10,
    paddingVertical: 6, paddingHorizontal: 12,
    borderWidth: 1, borderColor: Colors.gray200,
  },
  photoPlaceholderText: { fontSize: 12, color: Colors.gray500 },
  authorityCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.navy + '08', borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: Colors.navy + '20',
  },
  authorityIcon: { fontSize: 28 },
  authorityTitle: { fontSize: 14, fontWeight: '700', color: Colors.navy },
  authoritySub: { fontSize: 12, color: Colors.gray500, marginTop: 2 },

  bottomBar: { position: 'absolute', bottom: 100, left: 20, right: 20 },
  nextBtn: {
    paddingVertical: 17, borderRadius: 50, alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 8,
  },
  nextBtnText: { fontSize: 16, fontWeight: '700', color: Colors.white, letterSpacing: 0.3 },

  successScreen: {
    flex: 1, backgroundColor: Colors.green, alignItems: 'center', justifyContent: 'center', padding: 24,
  },
  successCard: {
    backgroundColor: Colors.white, borderRadius: 28, padding: 32, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15, shadowRadius: 40, elevation: 16, width: '100%',
  },
  successIconWrap: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.greenLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  successEmoji: { fontSize: 40 },
  successTitle: { fontSize: 24, fontWeight: '800', color: Colors.navy, marginBottom: 10 },
  successSub: { fontSize: 14, color: Colors.gray500, textAlign: 'center', lineHeight: 21, marginBottom: 20 },
  successMeta: {
    backgroundColor: Colors.gray50, borderRadius: 14,
    padding: 16, width: '100%', gap: 8, marginBottom: 24,
  },
  successMetaText: { fontSize: 13, color: Colors.gray800, fontWeight: '500' },
  successBtn: {
    backgroundColor: Colors.orange, borderRadius: 50,
    paddingVertical: 14, paddingHorizontal: 32,
    shadowColor: Colors.orange, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  successBtnText: { fontSize: 15, fontWeight: '700', color: Colors.white },
});