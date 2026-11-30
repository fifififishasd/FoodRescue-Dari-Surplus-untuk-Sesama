import React, { useCallback, useEffect, useMemo } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useLocationTracking } from '../hooks/useLocationTracking';
import { useSurplusSearch } from '../hooks/useSurplusSearch';
import { selectItems, selectUserLocation, useSurplusStore } from '../store/useSurplusStore';
import { sortByDistance } from '../utils/haversine';
import { SurplusRow } from '../components/SurplusRow';

const FALLBACK = { latitude: -7.9797, longitude: 112.6304 }; // Malang

export default function MapScreen() {
  const { location, status } = useLocationTracking();
  const items = useSurplusStore(selectItems);
  const userLocation = useSurplusStore(selectUserLocation);
  const setUserLocation = useSurplusStore((s) => s.setUserLocation);
  const claimItem = useSurplusStore((s) => s.claimItem);
  const { query, onChange, results } = useSurplusSearch(items);

  useEffect(() => {
    if (location) setUserLocation(location);
  }, [location, setUserLocation]);

  const origin = userLocation ?? FALLBACK;
  const sorted = useMemo(() => sortByDistance(results, origin), [results, origin]);
  const onClaim = useCallback((id: string) => claimItem(id, 'me'), [claimItem]);

  return (
    <SafeAreaView style={styles.flex}>
      <MapView
        style={styles.map}
        showsUserLocation={status === 'granted'}
        initialRegion={{ ...origin, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
      >
        {sorted.map((i) => (
          <Marker key={i.id} coordinate={i.coordinate} title={i.title} description={i.donorName} />
        ))}
      </MapView>
      {status === 'denied' && <Text style={styles.warn}>Izin lokasi ditolak. Menampilkan area default.</Text>}
      <TextInput style={styles.search} placeholder="Cari makanan / donatur" value={query} onChangeText={onChange} />
      <View style={styles.flex}>
        <FlatList
          data={sorted}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <SurplusRow item={item} onClaim={onClaim} />}
          ListEmptyComponent={<Text style={styles.empty}>Belum ada surplus makanan.</Text>}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  map: { height: '40%' },
  search: { margin: 10, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  warn: { backgroundColor: '#fff3cd', padding: 8, textAlign: 'center' },
  empty: { textAlign: 'center', marginTop: 24, color: '#888' },
});
