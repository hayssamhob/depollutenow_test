export interface ImpactMetrics {
  plasticNeutralized: number; // in kg
  treesPlanted: number;
  co2Reduced: number; // in kg
  communityEngagement: number; // number of activities
  financialGrowth: number; // in EUR
}

export interface Package {
  id: string;
  name: string;
  price: number;
  description: string;
  stripePriceIds: {
    standard: string; // Prix avec frais standards (15%)
    reduced: string;  // Prix avec frais réduits (10%)
  };
  features: string[];
  impact: Partial<ImpactMetrics>;
  duration: number; // in months
  referralBonus: number;
  plasticAmount: number;
  businessVolume: number;
  csr: string;
  peopleEquivalent: number;
}

export interface UserImpact extends ImpactMetrics {
  userId: string;
  lastUpdated: Date;
  streak: number; // consecutive days of activity
  level: number;
  points: number;
  badges: string[];
}

export interface ReferralReward {
  id: string;
  userId: string;
  referredUserId: string;
  packageId: string;
  amount: number;
  status: 'pending' | 'paid' | 'failed';
  createdAt: Date;
}