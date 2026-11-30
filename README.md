# Zero-Waste Food Redistribution Network (SDG 12)

## Setup
```bash
npx create-expo-app@latest foodrescue --template blank-typescript
cd foodrescue
npx expo install react-native-maps expo-location expo-secure-store expo-file-system react-native-reanimated react-native-safe-area-context
npm i zustand rxjs
npm i -D jest jest-expo @types/jest @testing-library/react-native
```
Salin `App.tsx` dan folder `src/` dari paket ini ke proyek, lalu tambahkan di `package.json`:
`"scripts": { "test": "jest" }, "jest": { "preset": "jest-expo" }`

Jalankan: `npx expo start` (react-native-maps butuh development build / EAS, bukan Expo Go penuh di Android).

## Arsitektur
- `types/` tipe domain · `store/` Zustand UDF + precision selectors
- `hooks/` logika (lokasi, pencarian RxJS) · `screens/` UI · `services/` secure storage
- `utils/haversine.ts` komputasi spasial (unit-tested)

## Roadmap
P9 LBS+Haversine (siap) · P10 SecureStore+FileSystem+izin JIT · P11 RxJS+realtime (Supabase) ·
P12 Reanimated+Skeleton · P13 Audit 16ms/leak · P14 Test+EAS APK · P15 Laporan AIK & demo
"# FoodRescue-Dari-Surplus-untuk-Sesama" 
"# FoodRescue-Dari-Surplus-untuk-Sesama" 
"# FoodRescue-Dari-Surplus-untuk-Sesama" 
