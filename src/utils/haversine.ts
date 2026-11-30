import type { Coordinate } from '../types';

const EARTH_RADIUS_KM = 6371;
const toRad = (deg: number): number => (deg * Math.PI) / 180;

/** Jarak garis lurus (km) antara dua koordinat memakai Formulasi Haversine. */
export function haversineKm(a: Coordinate, b: Coordinate): number {
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Urutkan item dari yang terdekat ke `origin` (tidak memutasi array asli). */
export function sortByDistance<T extends { coordinate: Coordinate }>(
  items: readonly T[],
  origin: Coordinate,
): (T & { distanceKm: number })[] {
  return items
    .map((it) => ({ ...it, distanceKm: haversineKm(origin, it.coordinate) }))
    .sort((x, y) => x.distanceKm - y.distanceKm);
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}
