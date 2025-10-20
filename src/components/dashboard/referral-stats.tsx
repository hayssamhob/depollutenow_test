'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, DollarSign } from 'lucide-react';
import { getReferralStats } from '@/lib/firebase/referral';
import { ReferralStats } from '@/types/referral';
import { useAuth } from '@/components/auth/auth-provider';
import { formatCurrency } from '@/lib/utils';

export function ReferralStatsCard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<ReferralStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      if (!user) return;
      const referralStats = await getReferralStats(user.uid);
      setStats(referralStats);
    }

    loadStats();
  }, [user]);

  if (!stats) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Referral Performance
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500">Total Referrals</p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.totalReferrals}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500">Conversion Rate</p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.conversionRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500">Total Earnings</p>
              <p className="text-2xl font-semibold text-gray-900">
                {formatCurrency(stats.totalEarnings)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {stats.pendingEarnings > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Pending earnings:{' '}
            <span className="font-semibold text-gray-900">
              {formatCurrency(stats.pendingEarnings)}
            </span>
          </p>
        </div>
      )}
    </motion.div>
  );
}