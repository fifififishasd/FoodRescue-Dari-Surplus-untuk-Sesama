import { useSurplusStore } from '../useSurplusStore';
import type { SurplusItem } from '../../types';

const sample: SurplusItem = {
  id: '1', donorName: 'Resto A', title: 'Nasi Box', portions: 10,
  expiresAt: Date.now() + 3600_000,
  coordinate: { latitude: -7.98, longitude: 112.63 }, status: 'available',
};

beforeEach(() => useSurplusStore.setState({ items: [], userLocation: null }));

describe('useSurplusStore', () => {
  it('addItem menambah item', () => {
    useSurplusStore.getState().addItem(sample);
    expect(useSurplusStore.getState().items).toHaveLength(1);
  });
  it('claimItem hanya berlaku untuk item available', () => {
    const { addItem, claimItem } = useSurplusStore.getState();
    addItem(sample);
    claimItem('1', 'panti-1');
    claimItem('1', 'panti-2'); // diabaikan
    const it = useSurplusStore.getState().items[0];
    expect(it.status).toBe('claimed');
    expect(it.claimedBy).toBe('panti-1');
  });
  it('update tidak memutasi array lama', () => {
    useSurplusStore.getState().addItem(sample);
    const before = useSurplusStore.getState().items;
    useSurplusStore.getState().updateStatus('1', 'picked_up');
    expect(before[0].status).toBe('available');
  });
});
