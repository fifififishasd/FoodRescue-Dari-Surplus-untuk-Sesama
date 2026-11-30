import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MapScreen from './src/screens/MapScreen';
import { useSurplusStore } from './src/store/useSurplusStore';

// Data contoh (ganti dengan Supabase/Firebase pada Milestone 3)
const SEED = [
  { id: '1', donorName: 'Resto Sederhana', title: 'Nasi Box', portions: 20, expiresAt: Date.now() + 4 * 3600_000, coordinate: { latitude: -7.9666, longitude: 112.6326 }, status: 'available' as const },
  { id: '2', donorName: 'Toko Roti Kita', title: 'Roti Tawar', portions: 12, expiresAt: Date.now() + 6 * 3600_000, coordinate: { latitude: -7.9839, longitude: 112.6214 }, status: 'available' as const },
  { id: '3', donorName: 'Hotel Santika', title: 'Buffet Surplus', portions: 40, expiresAt: Date.now() + 2 * 3600_000, coordinate: { latitude: -7.9775, longitude: 112.6340 }, status: 'available' as const },
];

export default function App() {
  const addItem = useSurplusStore((s) => s.addItem);
  useEffect(() => {
    if (useSurplusStore.getState().items.length === 0) SEED.forEach(addItem);
  }, [addItem]);
  return (
    <SafeAreaProvider>
      <MapScreen />
    </SafeAreaProvider>
  );
}
