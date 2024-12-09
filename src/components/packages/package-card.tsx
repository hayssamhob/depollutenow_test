import { Package } from '@/types/impact';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface PackageCardProps {
  package: Package;
  onSelect: (pkg: Package) => void;
  isSelected?: boolean;
}

export function PackageCard({ package: pkg, onSelect, isSelected }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative bg-white rounded-lg shadow-sm p-6 border-2 ${
        isSelected ? 'border-green-500' : 'border-transparent'
      }`}
    >
      {isSelected && (
        <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full">
          <Check className="h-4 w-4" />
        </div>
      )}

      <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
      <div className="mb-4">
        <span className="text-3xl font-bold text-gray-900">
          {formatCurrency(pkg.price)}
        </span>
        <span className="text-gray-500">/{pkg.duration} months</span>
      </div>

      <p className="text-gray-600 mb-6">{pkg.description}</p>

      <div className="space-y-3 mb-6">
        {pkg.features.map((feature, index) => (
          <div key={index} className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
            <span className="text-gray-600">{feature}</span>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="text-sm text-gray-500">
          <div>Potential impact:</div>
          <ul className="mt-2 space-y-1">
            {pkg.impact.plasticNeutralized && (
              <li>• {pkg.impact.plasticNeutralized}kg plastic neutralized</li>
            )}
            {pkg.impact.treesPlanted && (
              <li>• {pkg.impact.treesPlanted} trees planted</li>
            )}
            {pkg.impact.co2Reduced && (
              <li>• {pkg.impact.co2Reduced}kg CO₂ reduced</li>
            )}
          </ul>
        </div>

        <Button
          onClick={() => onSelect(pkg)}
          className="w-full"
          variant={isSelected ? "outline" : "primary"}
        >
          {isSelected ? 'Selected' : 'Select Package'}
        </Button>

        {pkg.referralBonus > 0 && (
          <p className="text-sm text-center text-gray-500">
            {pkg.referralBonus}% referral bonus
          </p>
        )}
      </div>
    </motion.div>
  );
}