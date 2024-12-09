import { motion } from 'framer-motion';
import { useImpact } from '@/hooks/use-impact';
import { formatDate, formatCurrency } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function ImpactHistory() {
  const { history, loading } = useImpact();

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
        <div className="h-6 w-24 bg-gray-200 rounded mb-4" />
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Impact History</h2>

      <div className="space-y-4">
        {history.map((entry, index) => {
          const prevEntry = history[index + 1];
          const growthRate = prevEntry
            ? ((entry.financialGrowth - prevEntry.financialGrowth) /
                prevEntry.financialGrowth) *
              100
            : 0;

          return (
            <motion.div
              key={entry.lastUpdated.toString()}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">
                  {formatDate(entry.lastUpdated)}
                </p>
                <p className="text-sm text-gray-500">
                  {entry.plasticNeutralized}kg plastic neutralized
                </p>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">
                    {formatCurrency(entry.financialGrowth)}
                  </span>
                  {growthRate !== 0 && (
                    <span
                      className={`flex items-center text-sm ${
                        growthRate > 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {growthRate > 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      {Math.abs(growthRate).toFixed(1)}%
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}