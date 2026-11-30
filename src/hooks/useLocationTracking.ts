import { useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import type { Coordinate } from '../types';

type Status = 'idle' | 'granted' | 'denied' | 'error';

// distanceInterval adaptif: bergerak cepat -> update lebih jarang (hemat baterai).
const intervalForSpeed = (speedMs: number | null | undefined): number => {
  const s = speedMs ?? 0;
  if (s > 8) return 100; // kendaraan
  if (s > 2) return 30;  // jalan cepat / sepeda
  return 10;             // diam / jalan pelan
};

export function useLocationTracking() {
  const [location, setLocation] = useState<Coordinate | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const subRef = useRef<Location.LocationSubscription | null>(null);
  const currentInterval = useRef<number>(10);

  useEffect(() => {
    let cancelled = false;

    const start = async (distanceInterval: number) => {
      subRef.current?.remove();
      const sub = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, distanceInterval },
        (loc) => {
          if (cancelled) return;
          setLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
          const next = intervalForSpeed(loc.coords.speed);
          if (next !== currentInterval.current) {
            currentInterval.current = next;
            void start(next); // restart dengan interval baru
          }
        },
      );
      if (cancelled) sub.remove(); else subRef.current = sub;
    };

    (async () => {
      try {
        // Just-In-Time permission: diminta saat fitur dipakai
        const { status: perm } = await Location.requestForegroundPermissionsAsync();
        if (cancelled) return;
        if (perm !== 'granted') return setStatus('denied');
        setStatus('granted');
        await start(currentInterval.current);
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      subRef.current?.remove(); // Zero memory leak
      subRef.current = null;
    };
  }, []);

  return { location, status };
}
