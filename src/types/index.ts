export interface Coordinate {
  latitude: number;
  longitude: number;
}

export type SurplusStatus = 'available' | 'claimed' | 'picked_up' | 'delivered';

export interface SurplusItem {
  id: string;
  donorName: string;
  title: string;
  portions: number;
  expiresAt: number; // epoch ms
  coordinate: Coordinate;
  status: SurplusStatus;
  claimedBy?: string;
}

export interface UserSession {
  token: string;
  userId: string;
}
