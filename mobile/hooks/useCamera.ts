import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

interface UseCameraReturn {
  imageUri:    string | null;
  loading:     boolean;
  openCamera:  () => Promise<void>;
  openGallery: () => Promise<void>;
  clearImage:  () => void;
}

export function useCamera(): UseCameraReturn {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading,  setLoading]  = useState(false);

  // ── Camera ───────────────────────────────────────────────────────────────
  const openCamera = useCallback(async () => {
    setLoading(true);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Camera Permission Required',
          'Please allow camera access in Settings to take a photo.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes:   ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect:        [4, 3],
        quality:       0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Could not open camera. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Gallery ──────────────────────────────────────────────────────────────
  const openGallery = useCallback(async () => {
    setLoading(true);
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Gallery Permission Required',
          'Please allow photo library access in Settings.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes:   ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect:        [4, 3],
        quality:       0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Could not open gallery. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Clear ────────────────────────────────────────────────────────────────
  const clearImage = useCallback(() => setImageUri(null), []);

  return { imageUri, loading, openCamera, openGallery, clearImage };
}