import { create } from 'zustand';
import type { Coordinate, SurplusItem } from '../types';

interface SurplusState {
  items: SurplusItem[];
  userLocation: Coordinate | null;
}

interface SurplusActions {
  addItem: (item: SurplusItem) => void;
  claimItem: (id: string, claimerId: string) => void;
  updateStatus: (id: string, status: SurplusItem['status']) => void;
  removeItem: (id: string) => void;
  setUserLocation: (c: Coordinate) => void;
}

/**
 * Unidirectional Data Flow: UI -> action -> set() -> store -> UI.
 * Semua update immutable (tanpa direct state mutation).
 */
export const useSurplusStore = create<SurplusState & SurplusActions>((set) => ({
  items: [],
  userLocation: null,

  addItem: (item) => set((s) => ({ items: [...s.items, item] })),

  claimItem: (id, claimerId) =>
    set((s) => ({
      items: s.items.map((it) =>
        it.id === id && it.status === 'available'
          ? { ...it, status: 'claimed', claimedBy: claimerId }
          : it,
      ),
    })),

  updateStatus: (id, status) =>
    set((s) => ({ items: s.items.map((it) => (it.id === id ? { ...it, status } : it)) })),

  removeItem: (id) => set((s) => ({ items: s.items.filter((it) => it.id !== id) })),

  setUserLocation: (c) => set({ userLocation: c }),
}));

// Precision selectors: komponen hanya re-render untuk slice yang dipakainya.
export const selectItems = (s: SurplusState) => s.items;
export const selectUserLocation = (s: SurplusState) => s.userLocation;
export const selectItemById = (id: string) => (s: SurplusState) =>
  s.items.find((i) => i.id === id);
