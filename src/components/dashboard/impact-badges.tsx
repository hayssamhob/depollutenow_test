import { motion } from 'framer-motion';
import { useImpact } from '@/hooks/use-impact';
import { Award } from 'lucide-react';

const BADGE_DETAILS = {
  'plastic-warrior': {
    name: 'Plastic Warrior',
    description: 'Neutralized 100kg of plastic',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  'tree-guardian': {
    name: 'Tree Guardian',
    description: 'Planted 10 trees',
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  'climate-champion': {
    name: 'Climate Champion',
    description: 'Reduced 1000kg of CO₂',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100'
  },
  'community-leader': {
    name: 'Community Leader',
    description: '50+ community engagements',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }
};

export function ImpactBadges() {
  const { impact, loading } = useImpact();

  if (loading || !impact) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
        <div className="h-6 w-24 bg-gray-200 rounded mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded" />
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
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Badges</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(BADGE_DETAILS).map(([id, badge], index) => {
          const isEarned = impact.badges.includes(id);

          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg text-center ${
                isEarned ? badge.bgColor : 'bg-gray-100'
              }`}
            >
              <Award
                className={`h-8 w-8 mx-auto mb-2 ${
                  isEarned ? badge.color : 'text-gray-400'
                }`}
              />
              <p
                className={`font-medium mb-1 ${
                  isEarned ? 'text-gray-900' : 'text-gray-500'
                }`}
              >
                {badge.name}
              </p>
              <p className="text-xs text-gray-500">{badge.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}