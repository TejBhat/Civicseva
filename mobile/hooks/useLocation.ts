import { useState, useEffect, useCallback, useRef } from 'react';
import * as Location from 'expo-location';

export interface LocationData {
  latitude:  number;
  longitude: number;
  address:   string;
  ward:      string;
  city:      string;
}

interface UseLocationReturn {
  location:     LocationData | null;
  loading:      boolean;
  error:        string | null;
  hasPermission: boolean;
  requestLocation: () => Promise<void>;
  clearLocation:   () => void;
}

export function useLocation(autoFetch = false): UseLocationReturn {
  const [location,      setLocation]      = useState<LocationData | null>(null);
  const [loading,       setLoading]       = useState(false);
  const [error,         setError]         = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);

  const watchRef = useRef<Location.LocationSubscription | null>(null);

  // ── Check / request permission ───────────────────────────────────────────
  const checkPermission = useCallback(async (): Promise<boolean> => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    const granted = status === 'granted';
    setHasPermission(granted);
    return granted;
  }, []);

  // ── Fetch current location once ──────────────────────────────────────────
  const requestLocation = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const granted = await checkPermission();
      if (!granted) {
        setError('Location permission denied. Please enable it in Settings.');
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      // Reverse geocode — lat/lng → human readable address
      const [geo] = await Location.reverseGeocodeAsync({
        latitude:  pos.coords.latitude,
        longitude: pos.coords.longitude,
      });

      const address = [geo.name, geo.street, geo.district, geo.city]
        .filter(Boolean)
        .join(', ');

      setLocation({
        latitude:  pos.coords.latitude,
        longitude: pos.coords.longitude,
        address:   address || 'Location detected',
        ward:      geo.subregion ?? geo.district ?? 'Your Ward',
        city:      geo.city      ?? geo.region   ?? 'Your City',
      });
    } catch {
      setError('Could not get your location. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [checkPermission]);

  // ── Clear location ───────────────────────────────────────────────────────
  const clearLocation = useCallback(() => {
    setLocation(null);
    setError(null);
  }, []);

  // ── Auto-fetch on mount if requested ────────────────────────────────────
  useEffect(() => {
    if (autoFetch) requestLocation();
  }, [autoFetch]);

  // ── Cleanup watch subscription on unmount ────────────────────────────────
  useEffect(() => {
    return () => {
      watchRef.current?.remove();
    };
  }, []);

  return {
    location,
    loading,
    error,
    hasPermission,
    requestLocation,
    clearLocation,
  };
}