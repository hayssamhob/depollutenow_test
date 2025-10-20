import { ReferralStatsCard } from '@/components/dashboard/referral-stats';
import { ReferralLinkCard } from '@/components/dashboard/referral-link';

export function ReferralsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Referral Program</h1>
      
      <div className="space-y-6">
        <ReferralStatsCard />
        <ReferralLinkCard />
      </div>
    </div>
  );
}