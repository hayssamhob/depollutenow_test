import { Package } from '@/types/impact';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Recycle, Trees, Users, Leaf } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface PackageCardProps {
  package: Package;
  onSelect?: () => void;
}

export function PackageCard({ package: pkg, onSelect }: PackageCardProps) {
  const navigate = useNavigate();

  const handleBuyPackage = () => {
    if (onSelect) {
      onSelect();
    } else {
      navigate(`/payment/checkout?package=${pkg.id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 hover:border-green-100 transition-colors"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{pkg.name}</h3>
        <span className="text-xl font-bold text-gray-900">{formatCurrency(pkg.price)}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-green-50/50 rounded p-2">
          <div className="text-xs text-gray-500">Business Volume</div>
          <div className="text-sm font-semibold text-green-700">{pkg.businessVolume} BV</div>
        </div>
        <div className="bg-blue-50/50 rounded p-2">
          <div className="text-xs text-gray-500">CSR Score</div>
          <div className="text-sm font-semibold text-blue-700">{pkg.csr}</div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-red-50 to-purple-50 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-2">
          <img 
            src="/Logo-CSR-Plastic-Credit.png" 
            alt="CSR Plastic Credit" 
            className="h-8 object-contain"
          />
          <div>
            <div className="text-xs text-gray-600 mb-1">Limited Time Offer - Week 4</div>
            <div className="text-sm font-semibold text-purple-900">
              Today's CSR Bonus: 230%
              <span className="text-xs ml-1 text-gray-600">Tomorrow: 225%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 mb-6">
        <div className="flex items-center text-sm text-gray-600">
          <Recycle className="h-4 w-4 text-green-500 mr-2" />
          <span>{pkg.impact.plasticNeutralized >= 1000 
            ? `${(pkg.impact.plasticNeutralized / 1000).toFixed(1)}T` 
            : `${pkg.impact.plasticNeutralized}kg`} plastic neutralized</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Users className="h-4 w-4 text-purple-500 mr-2" />
          <span>Equivalent to {pkg.peopleEquivalent} people's annual plastic footprint</span>
        </div>
      </div>

      <Button
        onClick={handleBuyPackage}
        className="w-full"
      >
        Buy Package
      </Button>
    </motion.div>
  );
}