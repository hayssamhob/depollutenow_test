import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Recycle, Users } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface Package {
  id: string;
  name: string;
  price: number;
  plasticAmount: number;
  businessVolume: number;
  csr: string;
  peopleEquivalent: number;
}

// Average person generates ~50kg of plastic waste per year
const KG_PER_PERSON_PER_YEAR = 50;

const PACKAGES: Package[] = [
  {
    id: 'pnp-10',
    name: 'PNP-10',
    price: 10,
    plasticAmount: 83,
    businessVolume: 10,
    csr: '833',
    peopleEquivalent: Math.round(83 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-50',
    name: 'PNP-50',
    price: 50,
    plasticAmount: 417,
    businessVolume: 50,
    csr: '4167',
    peopleEquivalent: Math.round(417 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-100',
    name: 'PNP-100',
    price: 100,
    plasticAmount: 833,
    businessVolume: 100,
    csr: '8333',
    peopleEquivalent: Math.round(833 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-200',
    name: 'PNP-200',
    price: 200,
    plasticAmount: 1667,
    businessVolume: 200,
    csr: '16667',
    peopleEquivalent: Math.round(1667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-300',
    name: 'PNP-300',
    price: 300,
    plasticAmount: 2500,
    businessVolume: 300,
    csr: '25000',
    peopleEquivalent: Math.round(2500 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-500',
    name: 'PNP-500',
    price: 500,
    plasticAmount: 4167,
    businessVolume: 500,
    csr: '41667',
    peopleEquivalent: Math.round(4167 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-1000',
    name: 'PNP-1,000',
    price: 1000,
    plasticAmount: 8333,
    businessVolume: 1000,
    csr: '83333',
    peopleEquivalent: Math.round(8333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-2000',
    name: 'PNP-2,000',
    price: 2000,
    plasticAmount: 16667,
    businessVolume: 2000,
    csr: '166667',
    peopleEquivalent: Math.round(16667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-5000',
    name: 'PNP-5,000',
    price: 5000,
    plasticAmount: 41667,
    businessVolume: 5000,
    csr: '416667',
    peopleEquivalent: Math.round(41667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-10000',
    name: 'PNP-10,000',
    price: 10000,
    plasticAmount: 83333,
    businessVolume: 10000,
    csr: '833333',
    peopleEquivalent: Math.round(83333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-50000',
    name: 'PNP-50,000',
    price: 50000,
    plasticAmount: 416667,
    businessVolume: 50000,
    csr: '4166667',
    peopleEquivalent: Math.round(416667 / KG_PER_PERSON_PER_YEAR * 10) / 10
  },
  {
    id: 'pnp-100000',
    name: 'PNP-100,000',
    price: 100000,
    plasticAmount: 833333,
    businessVolume: 100000,
    csr: '8333330',
    peopleEquivalent: Math.round(833333 / KG_PER_PERSON_PER_YEAR * 10) / 10
  }
];

export function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handlePackageSelect = (pkg: Package) => {
    setSelectedPackage(pkg);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Plastic Neutrality Packages
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Choose your impact level and contribute to plastic waste removal
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Based on average plastic consumption of 50kg per person per year
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {PACKAGES.map((pkg) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-lg shadow-lg overflow-hidden border-2 transition-colors ${
              selectedPackage?.id === pkg.id ? 'border-green-500' : 'border-transparent'
            }`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Recycle className="h-6 w-6 text-green-600" />
                </div>
              </div>

              <div className="mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {formatCurrency(pkg.price)}
                </div>
                <p className="text-sm text-gray-500">Business Volume (BV): {pkg.businessVolume}</p>
                <p className="text-sm text-gray-500">CSR: {pkg.csr}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <Recycle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-gray-700">
                    {pkg.plasticAmount.toLocaleString()} kg of plastic waste removal
                  </span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-500 mr-2" />
                  <span className="text-gray-700">
                    Equivalent to {pkg.peopleEquivalent} {pkg.peopleEquivalent === 1 ? 'person\'s' : 'people\'s'} annual plastic footprint
                  </span>
                </div>
              </div>

              <Button
                className="w-full mt-6"
                onClick={() => handlePackageSelect(pkg)}
                variant={selectedPackage?.id === pkg.id ? "outline" : "primary"}
              >
                {selectedPackage?.id === pkg.id ? 'Selected' : 'Select Package'}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {selectedPackage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <Button
            size="lg"
            onClick={() => window.location.href = '/auth?mode=register'}
            className="bg-green-600 hover:bg-green-700"
          >
            Continue with {selectedPackage.name}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}