import { Package } from '../../types/impact';
import { Button } from '../ui/button';
import { motion } from 'framer-motion';
import { Recycle, Trees, Users, Leaf, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentAndNextBonus, calculatePackageValue } from '../../lib/bonus';
import { useState, useEffect } from 'react';
import { BonusTooltip } from '../shared/bonus-tooltip';

interface PackageCardProps {
  package: Package;
  onSelect?: () => void;
}

export function PackageCard({ package: pkg, onSelect }: PackageCardProps) {
  const navigate = useNavigate();
  const { currentBonus } = getCurrentAndNextBonus();
  const [packageValue, setPackageValue] = useState<PackageValue>({
    basePlasticAmount: 0,
    totalPlasticAmount: 0,
    csrCredits: 0,
    marketValue: 0
  });
  const [csrPrice, setCsrPrice] = useState<number | null>(null);
  const [csrPriceError, setCsrPriceError] = useState<boolean>(false);

  useEffect(() => {
    calculatePackageValue(pkg.price, currentBonus).then(value => {
      setPackageValue(value);
    });
    
    const fetchCSRPrice = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=csr&vs_currencies=usd', {
          mode: 'cors',
          headers: {
            'Accept': 'application/json',
          },
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`Failed to fetch CSR price: ${response.statusText}`);
        }

        const data = await response.json();
        if (data.csr?.usd) {
          setCsrPrice(data.csr.usd);
          setCsrPriceError(false);
        } else {
          throw new Error('Invalid response format');
        }
      } catch (error) {
        console.error('Error fetching CSR price:', error);
        setCsrPriceError(true);
        setCsrPrice(null);
      }
    };

    fetchCSRPrice();

    // Cleanup function
    return () => {
      setCsrPrice(null);
      setCsrPriceError(false);
    };
  }, [pkg.price, currentBonus]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-EU', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatAmount = (kg: number) => {
    if (kg >= 1000000) {
      return `${(kg / 1000000).toFixed(1)}MT`;
    }
    if (kg >= 1000) {
      return `${(kg / 1000).toFixed(1)}T`;
    }
    return `${kg.toLocaleString()}kg`;
  };

  const getUnitLabel = (kg: number) => {
    return kg >= 1000 ? 'tonnes' : 'kg';
  };

  const calculatePeopleEquivalent = (kg: number) => {
    const annualConsumptionPerPerson = 50; // kg
    return Math.round(kg / annualConsumptionPerPerson);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 p-6"
    >
      {/* Package Name */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">
          PNP-{pkg.price}
        </h3>
      </div>

      {/* Plastic Amount */}
      <div className="space-y-1 text-center">
        <div className="mb-4">
          <div className="text-3xl font-bold mb-1 flex items-center gap-2">
            {formatAmount(packageValue.totalPlasticAmount)}
            <BonusTooltip className="mt-1" />
          </div>
          <div className="text-gray-600">Recycled</div>
        </div>
      </div>

      {/* CSR Credits */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <div className="text-center">
          <div className="text-sm text-blue-900 mb-1">CSR Credits</div>
          <div className="text-2xl font-bold text-blue-900 mb-1">
            {packageValue.csrCredits.toLocaleString()}
          </div>
          <div className="text-sm text-blue-700 flex items-center justify-center gap-1 group relative">
            = {calculatePeopleEquivalent(packageValue.totalPlasticAmount)} people
            <button className="inline-flex items-center justify-center rounded-full w-4 h-4 bg-blue-100 hover:bg-blue-200 transition-colors">
              <Info className="h-3 w-3 text-blue-600" />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                Based on 50kg annual plastic consumption per person
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Market Value */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-600 mb-1">Estimated Market Value</p>
        <div className="relative group inline-flex items-center gap-2">
          <span className="text-2xl font-bold text-green-600">
            {formatCurrency(packageValue.marketValue)}
          </span>
          <button className="inline-flex items-center justify-center rounded-full w-4 h-4 bg-green-100 hover:bg-green-200 transition-colors">
            <Info className="h-3 w-3 text-green-600" />
            <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
              {csrPriceError ? (
                "Market price temporarily unavailable"
              ) : (
                `Based on current CSR market price of ${csrPrice !== null ? `$${csrPrice.toFixed(4)}` : 'loading...'} (Source: CoinGecko)`
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Action Button */}
      <Button
        onClick={handleBuyPackage}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium text-xl py-3"
      >
        €{pkg.price}
      </Button>
    </motion.div>
  );

  function handleBuyPackage() {
    if (onSelect) {
      onSelect();
    } else {
      navigate(`/payment/checkout?package=${pkg.id}`);
    }
  }
}