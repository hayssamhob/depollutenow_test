import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Recycle, Users } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { Package } from '@/types/impact';
import { PackageCard } from '@/components/packages/package-card';

// Average person generates ~50kg of plastic waste per year
const KG_PER_PERSON_PER_YEAR = 50;

export const PACKAGES: Package[] = [
  {
    id: 'pnp-10',
    name: 'PNP-10',
    price: 10,
    stripePriceIds: {
      standard: 'price_1QXuILIuMYhxCTHKLeKKigxU',
      reduced: 'price_1QXuILIuMYhxCTHKcCY4skx2'
    },
    description: 'Our entry-level package for individual impact',
    features: [
      'Neutralize 83kg of plastic',
      'Business volume: 10',
      'CSR rating: 833',
      'Impact equivalent to 1.7 people'
    ],
    impact: {
      plasticNeutralized: 83,
      treesPlanted: 2,
      co2Reduced: 166,
      communityEngagement: 1,
      financialGrowth: 10
    },
    duration: 12,
    referralBonus: 5,
    plasticAmount: 83,
    businessVolume: 10,
    csr: '833',
    peopleEquivalent: Math.round(83 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-50',
    name: 'PNP-50',
    price: 50,
    stripePriceIds: {
      standard: 'price_1QXuIMIuMYhxCTHKyM1clWeF',
      reduced: 'price_1QXuIMIuMYhxCTHK4ocRmmJJ'
    },
    description: 'Our mid-tier package for growing businesses',
    features: [
      'Neutralize 417kg of plastic',
      'Business volume: 50',
      'CSR rating: 4167',
      'Impact equivalent to 8.3 people'
    ],
    impact: {
      plasticNeutralized: 417,
      treesPlanted: 10,
      co2Reduced: 833,
      communityEngagement: 5,
      financialGrowth: 50
    },
    duration: 12,
    referralBonus: 10,
    plasticAmount: 417,
    businessVolume: 50,
    csr: '4167',
    peopleEquivalent: Math.round(417 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-100',
    name: 'PNP-100',
    price: 100,
    stripePriceIds: {
      standard: 'price_1QXuIMIuMYhxCTHK1lC3kA8A',
      reduced: 'price_1QXuINIuMYhxCTHKBLh6legj'
    },
    description: 'Our premium package for established businesses',
    features: [
      'Neutralize 833kg of plastic',
      'Business volume: 100',
      'CSR rating: 8333',
      'Impact equivalent to 16.7 people'
    ],
    impact: {
      plasticNeutralized: 833,
      treesPlanted: 20,
      co2Reduced: 1667,
      communityEngagement: 10,
      financialGrowth: 100
    },
    duration: 12,
    referralBonus: 20,
    plasticAmount: 833,
    businessVolume: 100,
    csr: '8333',
    peopleEquivalent: Math.round(833 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-200',
    name: 'PNP-200',
    price: 200,
    stripePriceIds: {
      standard: 'price_1QXuIOIuMYhxCTHKiOdJXOEW',
      reduced: 'price_1QXuIOIuMYhxCTHKRvxMca1R'
    },
    description: 'Our elite package for large corporations',
    features: [
      'Neutralize 1667kg of plastic',
      'Business volume: 200',
      'CSR rating: 16667',
      'Impact equivalent to 33.3 people'
    ],
    impact: {
      plasticNeutralized: 1667,
      treesPlanted: 40,
      co2Reduced: 3333,
      communityEngagement: 20,
      financialGrowth: 200
    },
    duration: 12,
    referralBonus: 40,
    plasticAmount: 1667,
    businessVolume: 200,
    csr: '16667',
    peopleEquivalent: Math.round(1667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-300',
    name: 'PNP-300',
    price: 300,
    stripePriceIds: {
      standard: 'price_1QXuIPIuMYhxCTHKs92j0iVR',
      reduced: 'price_1QXuIPIuMYhxCTHKPlYXqi4t'
    },
    description: 'Our ultimate package for industry leaders',
    features: [
      'Neutralize 2500kg of plastic',
      'Business volume: 300',
      'CSR rating: 25000',
      'Impact equivalent to 50 people'
    ],
    impact: {
      plasticNeutralized: 2500,
      treesPlanted: 60,
      co2Reduced: 5000,
      communityEngagement: 30,
      financialGrowth: 300
    },
    duration: 12,
    referralBonus: 60,
    plasticAmount: 2500,
    businessVolume: 300,
    csr: '25000',
    peopleEquivalent: Math.round(2500 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-500',
    name: 'PNP-500',
    price: 500,
    stripePriceIds: {
      standard: 'price_1QXuIPIuMYhxCTHKkEDRfAag',
      reduced: 'price_1QXuIQIuMYhxCTHKhZ1ABcs1'
    },
    description: 'Our champion package for environmental champions',
    features: [
      'Neutralize 4167kg of plastic',
      'Business volume: 500',
      'CSR rating: 41667',
      'Impact equivalent to 83.3 people'
    ],
    impact: {
      plasticNeutralized: 4167,
      treesPlanted: 100,
      co2Reduced: 8333,
      communityEngagement: 50,
      financialGrowth: 500
    },
    duration: 12,
    referralBonus: 100,
    plasticAmount: 4167,
    businessVolume: 500,
    csr: '41667',
    peopleEquivalent: Math.round(4167 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-1000',
    name: 'PNP-1,000',
    price: 1000,
    stripePriceIds: {
      standard: 'price_1QXuIQIuMYhxCTHKXlJU6ycp',
      reduced: 'price_1QXuIRIuMYhxCTHKGDCFShlf'
    },
    description: 'Our legend package for environmental legends',
    features: [
      'Neutralize 8333kg of plastic',
      'Business volume: 1000',
      'CSR rating: 83333',
      'Impact equivalent to 166.7 people'
    ],
    impact: {
      plasticNeutralized: 8333,
      treesPlanted: 200,
      co2Reduced: 16667,
      communityEngagement: 100,
      financialGrowth: 1000
    },
    duration: 12,
    referralBonus: 200,
    plasticAmount: 8333,
    businessVolume: 1000,
    csr: '83333',
    peopleEquivalent: Math.round(8333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-2000',
    name: 'PNP-2,000',
    price: 2000,
    stripePriceIds: {
      standard: 'price_1QXuIRIuMYhxCTHKmIJXR7PT',
      reduced: 'price_1QXuISIuMYhxCTHKB84V1yO8'
    },
    description: 'Our hero package for environmental heroes',
    features: [
      'Neutralize 16667kg of plastic',
      'Business volume: 2000',
      'CSR rating: 166667',
      'Impact equivalent to 333.3 people'
    ],
    impact: {
      plasticNeutralized: 16667,
      treesPlanted: 400,
      co2Reduced: 33333,
      communityEngagement: 200,
      financialGrowth: 2000
    },
    duration: 12,
    referralBonus: 400,
    plasticAmount: 16667,
    businessVolume: 2000,
    csr: '166667',
    peopleEquivalent: Math.round(16667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-5000',
    name: 'PNP-5,000',
    price: 5000,
    stripePriceIds: {
      standard: 'price_1QXuISIuMYhxCTHKB172k5Ab',
      reduced: 'price_1QXuISIuMYhxCTHKXDVtjNxO'
    },
    description: 'Our titan package for environmental titans',
    features: [
      'Neutralize 41667kg of plastic',
      'Business volume: 5000',
      'CSR rating: 416667',
      'Impact equivalent to 833.3 people'
    ],
    impact: {
      plasticNeutralized: 41667,
      treesPlanted: 1000,
      co2Reduced: 83333,
      communityEngagement: 500,
      financialGrowth: 5000
    },
    duration: 12,
    referralBonus: 1000,
    plasticAmount: 41667,
    businessVolume: 5000,
    csr: '416667',
    peopleEquivalent: Math.round(41667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-10000',
    name: 'PNP-10,000',
    price: 10000,
    stripePriceIds: {
      standard: 'price_1QXuITIuMYhxCTHKPEVVTDkk',
      reduced: 'price_1QXuITIuMYhxCTHK4JWoGcxZ'
    },
    description: 'Our legend package for environmental legends',
    features: [
      'Neutralize 83333kg of plastic',
      'Business volume: 10000',
      'CSR rating: 833333',
      'Impact equivalent to 1666.7 people'
    ],
    impact: {
      plasticNeutralized: 83333,
      treesPlanted: 2000,
      co2Reduced: 166667,
      communityEngagement: 1000,
      financialGrowth: 10000
    },
    duration: 12,
    referralBonus: 2000,
    plasticAmount: 83333,
    businessVolume: 10000,
    csr: '833333',
    peopleEquivalent: Math.round(83333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-50000',
    name: 'PNP-50,000',
    price: 50000,
    stripePriceIds: {
      standard: 'price_1QXuIUIuMYhxCTHKXqE3Eqhg',
      reduced: 'price_1QXuIUIuMYhxCTHKEERCuKgc'
    },
    description: 'Our legend package for environmental legends',
    features: [
      'Neutralize 416667kg of plastic',
      'Business volume: 50000',
      'CSR rating: 4166667',
      'Impact equivalent to 8333.3 people'
    ],
    impact: {
      plasticNeutralized: 416667,
      treesPlanted: 10000,
      co2Reduced: 833333,
      communityEngagement: 5000,
      financialGrowth: 50000
    },
    duration: 12,
    referralBonus: 10000,
    plasticAmount: 416667,
    businessVolume: 50000,
    csr: '4166667',
    peopleEquivalent: Math.round(416667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-100000',
    name: 'PNP-100,000',
    price: 100000,
    stripePriceIds: {
      standard: 'price_1QXuIVIuMYhxCTHKDak4FB5T',
      reduced: 'price_1QXuIVIuMYhxCTHKmgsLMFgU'
    },
    description: 'Our legend package for environmental legends',
    features: [
      'Neutralize 833333kg of plastic',
      'Business volume: 100000',
      'CSR rating: 8333333',
      'Impact equivalent to 16666.7 people'
    ],
    impact: {
      plasticNeutralized: 833333,
      treesPlanted: 20000,
      co2Reduced: 1666667,
      communityEngagement: 10000,
      financialGrowth: 100000
    },
    duration: 12,
    referralBonus: 20000,
    plasticAmount: 833333,
    businessVolume: 100000,
    csr: '8333333',
    peopleEquivalent: Math.round(833333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  }
];

export function PackagesPage() {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handlePackageSelect = (pkg: Package) => {
    setSelectedPackage(pkg);
    navigate(`/payment/checkout?package=${pkg.id}`);
  };

  const formatPlasticAmount = (kg: number) => {
    return kg >= 1000 ? `${(kg / 1000).toFixed(1)}T` : `${kg}kg`;
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-white to-gray-50 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Plastic Neutrality Packages
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              Take responsibility for your plastic footprint and make a real impact on the environment.
              Each package helps you offset your plastic consumption while contributing to a cleaner future.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Based on an average annual plastic consumption of 50kg per person
            </p>

            {/* Bonus Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
              <div className="flex items-center justify-center mb-4">
                <img 
                  src="/Logo-CSR-Plastic-Credit.png" 
                  alt="CSR Plastic Credit" 
                  className="h-16 object-contain mr-3"
                />
                <h2 className="text-2xl font-bold text-blue-900">Special CSR Bonus Countdown</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Get up to 300% bonus CSR credits! Act fast - bonus decreases daily.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Current Week Bonus</h3>
                  <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white rounded-lg p-3">
                    <div className="text-xl font-bold">Today's Bonus: 230%</div>
                    <div className="text-sm mt-1">Tomorrow: 225%</div>
                    <p className="text-xs opacity-90 mt-2">Week 4 Range: 235-210%</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">How it Works</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Standard rate: 1.3€ per CSR credit</li>
                    <li>• Bonus decreases daily until Dec 31, 2024</li>
                    <li>• Daily cutoff: 23:59 GMT</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="text-sm text-center text-gray-500">
                  Next week's bonus: 205-200% (Dec 28-31, 2024)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-green-100 rounded-full w-10 h-10 flex items-center justify-center text-green-700 font-semibold mr-4">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Measure Impact</h3>
                  <p className="text-gray-600">
                    Calculate your plastic footprint and choose a package that matches your consumption level
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-green-100 rounded-full w-10 h-10 flex items-center justify-center text-green-700 font-semibold mr-4">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Offset & Neutralize</h3>
                  <p className="text-gray-600">
                    Your contribution funds plastic collection and recycling initiatives
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-green-100 rounded-full w-10 h-10 flex items-center justify-center text-green-700 font-semibold mr-4">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Track Progress</h3>
                  <p className="text-gray-600">
                    Monitor your impact and share your achievements with your community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <PackageCard
                key={pkg.id}
                package={{
                  ...pkg,
                  impact: {
                    ...pkg.impact,
                    plasticNeutralized: pkg.impact.plasticNeutralized,
                  },
                  peopleEquivalent: Math.round(pkg.impact.plasticNeutralized / 50)
                }}
                onSelect={() => handlePackageSelect(pkg)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}