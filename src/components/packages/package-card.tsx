import { Package } from '@/types/impact';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Recycle, Trees, Leaf } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface PackageCardProps {
  package: Package;
}

export function PackageCard({ package: pkg }: PackageCardProps) {
  const navigate = useNavigate();

  const handleBuyPackage = () => {
    navigate(`/payment/checkout?package=${pkg.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 hover:border-green-100 transition-colors"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{pkg.name}</h3>
        <span className="text-2xl font-bold text-gray-900">{formatCurrency(pkg.price)}</span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-sm text-gray-700 border-b pb-2">
          <span className="font-medium">Business Volume (BV):</span>
          <span>{pkg.businessVolume} BV</span>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-700 border-b pb-2">
          <span className="font-medium">CSR:</span>
          <span>{pkg.csr}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-700 border-b pb-2">
          <span className="font-medium">Equivalent to:</span>
          <span>{pkg.peopleEquivalent} people's annual plastic footprint</span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {pkg.impact.plasticNeutralized && (
          <div className="flex items-center text-sm text-gray-600">
            <Recycle className="h-5 w-5 text-green-500 mr-2" />
            <span>{pkg.impact.plasticNeutralized}kg plastic neutralized</span>
          </div>
        )}
        {pkg.impact.treesPlanted && (
          <div className="flex items-center text-sm text-gray-600">
            <Trees className="h-5 w-5 text-green-500 mr-2" />
            <span>{pkg.impact.treesPlanted} trees planted</span>
          </div>
        )}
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