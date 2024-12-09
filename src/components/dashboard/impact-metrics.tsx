import { motion } from 'framer-motion';
import { useImpact } from '@/hooks/use-impact';
import { formatCurrency } from '@/lib/utils';
import { Leaf, Droplets, TreePine, Users } from 'lucide-react';

export function ImpactMetrics() {
  const { impact, loading } = useImpact();

  if (loading || !impact) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-sm p-6 animate-pulse"
          >
            <div className="h-8 w-8 bg-gray-200 rounded-full mb-4" />
            <div className="h-6 w-24 bg-gray-200 rounded mb-2" />
            <div className="h-4 w-16 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const metrics = [
    {
      icon: Droplets,
      label: 'Plastic Neutralized',
      value: `${impact.plasticNeutralized.toLocaleString()}kg`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: TreePine,
      label: 'Trees Planted',
      value: impact.treesPlanted.toLocaleString(),
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Leaf,
      label: 'CO₂ Reduced',
      value: `${impact.co2Reduced.toLocaleString()}kg`,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      icon: Users,
      label: 'Community Impact',
      value: formatCurrency(impact.financialGrowth),
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-lg shadow-sm p-6"
        >
          <div className={`p-2 ${metric.bgColor} rounded-lg w-fit mb-4`}>
            <metric.icon className={`h-6 w-6 ${metric.color}`} />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">
            {metric.value}
          </p>
          <p className="text-sm text-gray-500">{metric.label}</p>
        </motion.div>
      ))}
    </div>
  );
}