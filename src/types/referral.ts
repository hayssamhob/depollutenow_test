import { User } from 'firebase/auth';

export interface ReferralLink {
  id: string;
  userId: string;
  username: string;
  url: string;
  createdAt: Date;
  clicks: number;
  conversions: number;
}

export interface ReferralStats {
  totalReferrals: number;
  activeReferrals: number;
  totalEarnings: number;
  pendingEarnings: number;
  conversionRate: number;
}

export interface ReferralEvent {
  id: string;
  referrerId: string;
  referredId: string;
  status: 'pending' | 'converted' | 'completed';
  packageId?: string;
  commission?: number;
  createdAt: Date;
  convertedAt?: Date;
}