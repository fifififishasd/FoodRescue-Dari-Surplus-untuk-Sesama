import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDistance } from '../utils/haversine';
import type { SurplusItem } from '../types';

interface Props {
  item: SurplusItem & { distanceKm: number };
  onClaim: (id: string) => void;
}

export const SurplusRow = React.memo(function SurplusRow({ item, onClaim }: Props) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>
          {item.donorName} • {item.portions} porsi • {formatDistance(item.distanceKm)}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Klaim ${item.title}`}
        disabled={item.status !== 'available'}
        onPress={() => onClaim(item.id)}
        style={[styles.btn, item.status !== 'available' && styles.btnOff]}
      >
        <Text style={styles.btnText}>{item.status === 'available' ? 'Klaim' : 'Diklaim'}</Text>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#ccc' },
  title: { fontSize: 16, fontWeight: '600' },
  sub: { fontSize: 12, color: '#666', marginTop: 2 },
  btn: { backgroundColor: '#2e7d32', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  btnOff: { backgroundColor: '#9e9e9e' },
  btnText: { color: '#fff', fontWeight: '600' },
});
