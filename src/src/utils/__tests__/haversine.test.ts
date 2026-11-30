import { haversineKm, sortByDistance } from '../haversine';

const malang = { latitude: -7.9797, longitude: 112.6304 };
const surabaya = { latitude: -7.2575, longitude: 112.7521 };

describe('haversineKm', () => {
  it('jarak titik yang sama = 0', () => {
    expect(haversineKm(malang, malang)).toBeCloseTo(0, 5);
  });
  it('Malang-Surabaya sekitar 80 km', () => {
    const d = haversineKm(malang, surabaya);
    expect(d).toBeGreaterThan(75);
    expect(d).toBeLessThan(90);
  });
  it('simetris', () => {
    expect(haversineKm(malang, surabaya)).toBeCloseTo(haversineKm(surabaya, malang), 8);
  });
});

describe('sortByDistance', () => {
  it('mengurutkan dari terdekat tanpa memutasi input', () => {
    const items = [{ id: 'far', coordinate: surabaya }, { id: 'near', coordinate: malang }];
    const out = sortByDistance(items, malang);
    expect(out.map((i) => i.id)).toEqual(['near', 'far']);
    expect(items[0].id).toBe('far');
  });
});
