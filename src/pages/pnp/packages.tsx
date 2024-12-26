import { PackageCard } from '@/components/packages/package-card';
import { BonusTooltip } from '@/components/shared/bonus-tooltip';
import { getCurrentAndNextBonus } from '@/lib/bonus';
import { Package } from '@/types/impact';
import { Link } from 'react-router-dom';

// Average person generates ~50kg of plastic waste per year
const KG_PER_PERSON_PER_YEAR = 50;

// Pricing parameters
const AMPLIVO_PRICE_PER_KG = 0.13; // € per kg of plastic
const MARKET_CSR_PRICE_PER_KG = 0.20; // € per kg of plastic

// Calculate savings percentage
const SAVINGS_PERCENTAGE = Math.round((1 - AMPLIVO_PRICE_PER_KG / MARKET_CSR_PRICE_PER_KG) * 100);

export const PACKAGES: Package[] = [
  {
    id: 'pnp-10',
    name: 'PNP-10',
    price: 10,
    description: 'Plastic Neutrality Package €10',
    stripePriceIds: {
      standard: 'price_pnp10_standard',
      reduced: 'price_pnp10_reduced'
    },
    features: ['Basic Plastic Neutrality', 'Impact Dashboard', 'Monthly Report'],
    impact: {
      plasticNeutralized: 76.92, // 10€ / 0.13€ per kg
      treesPlanted: 1,
      co2Reduced: 230.76 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.1,
    plasticAmount: 76.92,
    businessVolume: 10,
    csr: '10',
    peopleEquivalent: Math.round(76.92 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-50',
    name: 'PNP-50',
    price: 50,
    description: 'Plastic Neutrality Package €50',
    stripePriceIds: {
      standard: 'price_pnp50_standard',
      reduced: 'price_pnp50_reduced'
    },
    features: ['Enhanced Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support'],
    impact: {
      plasticNeutralized: 384.62, // 50€ / 0.13€ per kg
      treesPlanted: 5,
      co2Reduced: 1153.86 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.15,
    plasticAmount: 384.62,
    businessVolume: 50,
    csr: '50',
    peopleEquivalent: Math.round(384.62 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-100',
    name: 'PNP-100',
    price: 100,
    description: 'Plastic Neutrality Package €100',
    stripePriceIds: {
      standard: 'price_pnp100_standard',
      reduced: 'price_pnp100_reduced'
    },
    features: ['Premium Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report'],
    impact: {
      plasticNeutralized: 769.23, // 100€ / 0.13€ per kg
      treesPlanted: 10,
      co2Reduced: 2307.69 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.2,
    plasticAmount: 769.23,
    businessVolume: 100,
    csr: '100',
    peopleEquivalent: Math.round(769.23 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-200',
    name: 'PNP-200',
    price: 200,
    description: 'Plastic Neutrality Package €200',
    stripePriceIds: {
      standard: 'price_pnp200_standard',
      reduced: 'price_pnp200_reduced'
    },
    features: ['Elite Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Quarterly Strategy Session'],
    impact: {
      plasticNeutralized: 1538.46, // 200€ / 0.13€ per kg
      treesPlanted: 20,
      co2Reduced: 4615.38 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.25,
    plasticAmount: 1538.46,
    businessVolume: 200,
    csr: '200',
    peopleEquivalent: Math.round(1538.46 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-300',
    name: 'PNP-300',
    price: 300,
    description: 'Plastic Neutrality Package €300',
    stripePriceIds: {
      standard: 'price_pnp300_standard',
      reduced: 'price_pnp300_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 2307.69, // 300€ / 0.13€ per kg
      treesPlanted: 30,
      co2Reduced: 6923.07 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.3,
    plasticAmount: 2307.69,
    businessVolume: 300,
    csr: '300',
    peopleEquivalent: Math.round(2307.69 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-400',
    name: 'PNP-400',
    price: 400,
    description: 'Plastic Neutrality Package €400',
    stripePriceIds: {
      standard: 'price_pnp400_standard',
      reduced: 'price_pnp400_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 3076.92, // 400€ / 0.13€ per kg
      treesPlanted: 40,
      co2Reduced: 9230.76 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.35,
    plasticAmount: 3076.92,
    businessVolume: 400,
    csr: '400',
    peopleEquivalent: Math.round(3076.92 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-500',
    name: 'PNP-500',
    price: 500,
    description: 'Plastic Neutrality Package €500',
    stripePriceIds: {
      standard: 'price_pnp500_standard',
      reduced: 'price_pnp500_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 3846.15, // 500€ / 0.13€ per kg
      treesPlanted: 50,
      co2Reduced: 11538.45 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.4,
    plasticAmount: 3846.15,
    businessVolume: 500,
    csr: '500',
    peopleEquivalent: Math.round(3846.15 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-600',
    name: 'PNP-600',
    price: 600,
    description: 'Plastic Neutrality Package €600',
    stripePriceIds: {
      standard: 'price_pnp600_standard',
      reduced: 'price_pnp600_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 4615.38, // 600€ / 0.13€ per kg
      treesPlanted: 60,
      co2Reduced: 13846.14 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.45,
    plasticAmount: 4615.38,
    businessVolume: 600,
    csr: '600',
    peopleEquivalent: Math.round(4615.38 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-700',
    name: 'PNP-700',
    price: 700,
    description: 'Plastic Neutrality Package €700',
    stripePriceIds: {
      standard: 'price_pnp700_standard',
      reduced: 'price_pnp700_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 5384.62, // 700€ / 0.13€ per kg
      treesPlanted: 70,
      co2Reduced: 16153.86 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.5,
    plasticAmount: 5384.62,
    businessVolume: 700,
    csr: '700',
    peopleEquivalent: Math.round(5384.62 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-800',
    name: 'PNP-800',
    price: 800,
    description: 'Plastic Neutrality Package €800',
    stripePriceIds: {
      standard: 'price_pnp800_standard',
      reduced: 'price_pnp800_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 6153.85, // 800€ / 0.13€ per kg
      treesPlanted: 80,
      co2Reduced: 18461.55 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.55,
    plasticAmount: 6153.85,
    businessVolume: 800,
    csr: '800',
    peopleEquivalent: Math.round(6153.85 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-900',
    name: 'PNP-900',
    price: 900,
    description: 'Plastic Neutrality Package €900',
    stripePriceIds: {
      standard: 'price_pnp900_standard',
      reduced: 'price_pnp900_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 6923.08, // 900€ / 0.13€ per kg
      treesPlanted: 90,
      co2Reduced: 20769.24 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.6,
    plasticAmount: 6923.08,
    businessVolume: 900,
    csr: '900',
    peopleEquivalent: Math.round(6923.08 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-1000',
    name: 'PNP-1000',
    price: 1000,
    description: 'Plastic Neutrality Package €1,000',
    stripePriceIds: {
      standard: 'price_pnp1000_standard',
      reduced: 'price_pnp1000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 7692.31, // 1000€ / 0.13€ per kg
      treesPlanted: 100,
      co2Reduced: 23076.93 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.65,
    plasticAmount: 7692.31,
    businessVolume: 1000,
    csr: '1000',
    peopleEquivalent: Math.round(7692.31 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-2000',
    name: 'PNP-2000',
    price: 2000,
    description: 'Plastic Neutrality Package €2,000',
    stripePriceIds: {
      standard: 'price_pnp2000_standard',
      reduced: 'price_pnp2000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 15384.62, // 2000€ / 0.13€ per kg
      treesPlanted: 200,
      co2Reduced: 46153.86 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.7,
    plasticAmount: 15384.62,
    businessVolume: 2000,
    csr: '2000',
    peopleEquivalent: Math.round(15384.62 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-3000',
    name: 'PNP-3000',
    price: 3000,
    description: 'Plastic Neutrality Package €3,000',
    stripePriceIds: {
      standard: 'price_pnp3000_standard',
      reduced: 'price_pnp3000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 23076.92, // 3000€ / 0.13€ per kg
      treesPlanted: 300,
      co2Reduced: 69230.76 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.75,
    plasticAmount: 23076.92,
    businessVolume: 3000,
    csr: '3000',
    peopleEquivalent: Math.round(23076.92 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-4000',
    name: 'PNP-4000',
    price: 4000,
    description: 'Plastic Neutrality Package €4,000',
    stripePriceIds: {
      standard: 'price_pnp4000_standard',
      reduced: 'price_pnp4000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 30769.23, // 4000€ / 0.13€ per kg
      treesPlanted: 400,
      co2Reduced: 92307.69 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.8,
    plasticAmount: 30769.23,
    businessVolume: 4000,
    csr: '4000',
    peopleEquivalent: Math.round(30769.23 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-5000',
    name: 'PNP-5000',
    price: 5000,
    description: 'Plastic Neutrality Package €5,000',
    stripePriceIds: {
      standard: 'price_pnp5000_standard',
      reduced: 'price_pnp5000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 38461.54, // 5000€ / 0.13€ per kg
      treesPlanted: 500,
      co2Reduced: 115384.62 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.85,
    plasticAmount: 38461.54,
    businessVolume: 5000,
    csr: '5000',
    peopleEquivalent: Math.round(38461.54 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-10000',
    name: 'PNP-10000',
    price: 10000,
    description: 'Plastic Neutrality Package €10,000',
    stripePriceIds: {
      standard: 'price_pnp10000_standard',
      reduced: 'price_pnp10000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 76923.08, // 10000€ / 0.13€ per kg
      treesPlanted: 1000,
      co2Reduced: 230769.24 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.9,
    plasticAmount: 76923.08,
    businessVolume: 10000,
    csr: '10000',
    peopleEquivalent: Math.round(76923.08 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-20000',
    name: 'PNP-20000',
    price: 20000,
    description: 'Plastic Neutrality Package €20,000',
    stripePriceIds: {
      standard: 'price_pnp20000_standard',
      reduced: 'price_pnp20000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 153846.15, // 20000€ / 0.13€ per kg
      treesPlanted: 2000,
      co2Reduced: 461538.46 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.95,
    plasticAmount: 153846.15,
    businessVolume: 20000,
    csr: '20000',
    peopleEquivalent: Math.round(153846.15 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-50000',
    name: 'PNP-50000',
    price: 50000,
    description: 'Plastic Neutrality Package €50,000',
    stripePriceIds: {
      standard: 'price_pnp50000_standard',
      reduced: 'price_pnp50000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 384615.38, // 50000€ / 0.13€ per kg
      treesPlanted: 5000,
      co2Reduced: 1153846.15 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 0.99,
    plasticAmount: 384615.38,
    businessVolume: 50000,
    csr: '50000',
    peopleEquivalent: Math.round(384615.38 / KG_PER_PERSON_PER_YEAR)
  },
  {
    id: 'pnp-100000',
    name: 'PNP-100000',
    price: 100000,
    description: 'Plastic Neutrality Package €100,000',
    stripePriceIds: {
      standard: 'price_pnp100000_standard',
      reduced: 'price_pnp100000_reduced'
    },
    features: ['Ultimate Plastic Neutrality', 'Impact Dashboard', 'Monthly Report', 'Priority Support', 'Custom Impact Report', 'Monthly Strategy Session', 'PR Support'],
    impact: {
      plasticNeutralized: 769230.77, // 100000€ / 0.13€ per kg
      treesPlanted: 10000,
      co2Reduced: 2307692.31 // 3kg CO2 per kg of plastic
    },
    duration: 12,
    referralBonus: 1,
    plasticAmount: 769230.77,
    businessVolume: 100000,
    csr: '100000',
    peopleEquivalent: Math.round(769230.77 / KG_PER_PERSON_PER_YEAR)
  }
];

export const PackagesPage = () => {
  const { currentBonus } = getCurrentAndNextBonus();

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 relative">
          <div className="absolute bottom-0 left-0 right-0 w-full" style={{ transform: 'rotate(180deg)', opacity: 0.05 }}>
            <img 
              src="/images/Logo-CSR-Plastic-Credit.png" 
              alt="CSR Plastic Credit" 
              className="w-full object-contain"
              style={{
                filter: `
                  brightness(1) 
                  contrast(1.2)
                  drop-shadow(0 0 10px rgba(202,78,162,0.3))
                  drop-shadow(0 0 20px rgba(0,0,255,0.3))
                  drop-shadow(0 0 30px rgba(202,78,162,0.2))
                `,
                animation: 'glowEdges 4s ease-in-out infinite'
              }}
            />
            <style>
              {`
                @keyframes glowEdges {
                  0% {
                    filter: 
                      brightness(1) 
                      contrast(1.2)
                      drop-shadow(0 0 10px rgba(202,78,162,0.3))
                      drop-shadow(0 0 20px rgba(0,0,255,0.3))
                      drop-shadow(0 0 30px rgba(202,78,162,0.2));
                  }
                  50% {
                    filter: 
                      brightness(1.1) 
                      contrast(1.2)
                      drop-shadow(0 0 15px rgba(202,78,162,0.4))
                      drop-shadow(0 0 25px rgba(0,0,255,0.4))
                      drop-shadow(0 0 35px rgba(202,78,162,0.3));
                  }
                  100% {
                    filter: 
                      brightness(1) 
                      contrast(1.2)
                      drop-shadow(0 0 10px rgba(202,78,162,0.3))
                      drop-shadow(0 0 20px rgba(0,0,255,0.3))
                      drop-shadow(0 0 30px rgba(202,78,162,0.2));
                  }
                }
              `}
            </style>
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-3xl large-low-res:text-large-low-res-3xl font-bold text-gray-900">
                CSR Plastic Credits <span className="text-blue-600">are revolutionizing the way we are depolluting the world</span>
              </h2>
            </div>
            
            <h1 className="text-4xl large-low-res:text-large-low-res-4xl font-bold text-gray-900 mb-6">
              Choose your Plastic Neutrality Package today and start making a difference by becoming Plastic Neutral.
            </h1>

            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => {
                  document.getElementById('why-choose-us')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 text-blue-600 bg-white border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                Learn More
              </button>
              <button
                onClick={() => {
                  document.getElementById('packages-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-6 py-3 text-white bg-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Purchase PNP
              </button>
            </div>

            {/* Full-width image strip with parallax and wave */}
            <div className="relative w-screen left-1/2 right-1/2 -mx-[50vw] h-64 mb-12 overflow-hidden">
              <div 
                className="absolute inset-0 bg-fixed"
                style={{
                  backgroundImage: 'url("/images/pollution/plasticwaste-1.png")',
                  backgroundPosition: 'center',
                  backgroundSize: 'cover',
                  transform: 'translateZ(0)',
                  willChange: 'transform'
                }}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <p className="text-white text-xl large-low-res:text-large-low-res-xl font-medium max-w-2xl text-center px-4">
                  Every minute, a truckload of plastic enters our oceans. Together, we can make a difference.
                </p>
              </div>
              {/* Top wave */}
              <div className="absolute top-0 left-0 w-full">
                <svg viewBox="0 0 1440 120" className="w-full h-12 fill-white preserve-3d">
                  <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
                </svg>
              </div>
              {/* Bottom wave */}
              <div className="absolute bottom-0 left-0 w-full">
                <svg viewBox="0 0 1440 120" className="w-full h-12 fill-white preserve-3d">
                  <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
                </svg>
              </div>
            </div>

            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="mb-6">
                Companies and individuals throughout the world are waking up to the importance of reducing plastic footprint. 
                Join a growing movement of forward-thinking organizations and environmentally conscious individuals who are:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-8">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Taking responsibility for their environmental impact</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Meeting ESG goals and sustainability targets</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Building trust with environmentally conscious customers</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Supporting innovative plastic waste removal solutions</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Investing in verifiable environmental impact</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Leading by example in environmental stewardship</span>
                  </li>
                </ul>
              </div>
              <p className="text-lg font-medium text-gray-800">
                Don't miss out on our limited-time bonus offer - Start your journey to plastic neutrality today.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bonus Section */}
      <div className="bg-gradient-to-b from-white to-gray-50 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Link to="/about/csr-credits" className="flex items-center">
                <img 
                  src="/images/Logo-CSR-Plastic-Credit.png" 
                  alt="CSR Plastic Credit" 
                  className="h-16 object-contain mr-3"
                />
                <h2 className="text-2xl large-low-res:text-large-low-res-2xl font-bold text-blue-900">Special CSR Bonus Countdown</h2>
              </Link>
            </div>
            <p className="text-gray-600 mb-4">
              Get up to 300% bonus CSR credits! Act fast - bonus decreases daily.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Current Week Bonus</h3>
                <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white rounded-lg p-3">
                  <div className="text-xl font-bold flex items-center gap-2">
                    Today's Bonus: {currentBonus}% <BonusTooltip className="mt-0.5" />
                  </div>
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

            {/* Bonus History */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Bonus History & Forecast</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 opacity-50">
                  <div className="text-sm text-gray-600">Week 1</div>
                  <div className="font-bold text-gray-900">300-275%</div>
                  <div className="text-xs text-gray-500">Dec 1-7</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 opacity-60">
                  <div className="text-sm text-gray-600">Week 2</div>
                  <div className="font-bold text-gray-900">275-250%</div>
                  <div className="text-xs text-gray-500">Dec 8-14</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 opacity-75">
                  <div className="text-sm text-gray-600">Week 3</div>
                  <div className="font-bold text-gray-900">250-225%</div>
                  <div className="text-xs text-gray-500">Dec 15-21</div>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white rounded-lg p-4">
                  <div className="text-sm">Week 4 (Current)</div>
                  <div className="font-bold">225-200%</div>
                  <div className="text-xs opacity-75">Dec 22-31</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bonus Banner */}
      <div className="sticky top-[72px] z-40 py-2 bg-gradient-to-r from-purple-100 via-red-100 to-orange-100">
        <div className="container mx-auto">
          <div className="flex items-center justify-center px-4">
            <div className="text-2xl large-low-res:text-large-low-res-2xl font-bold text-purple-900 animate-pulse">
              Today's CSR Bonus: {currentBonus}%
            </div>
          </div>
        </div>
      </div>

      {/* Annual Plastic Impact */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">50kg</div>
                      <div className="text-xs text-gray-500">per person</div>
                    </div>
                  </div>
                </div>
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Did you know?</h3>
                  <p className="text-gray-600">
                    The average person generates about <span className="font-medium">50 kilograms of plastic waste annually</span>. 
                    By choosing a package that matches this amount, you can effectively neutralize your personal plastic footprint for an entire year.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div id="why-choose-us" className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Choose your package and start making a difference today by becoming plastic neutral
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Transparent Impact</h3>
                <p className="text-gray-600 text-sm">
                  Track your contribution with blockchain-verified CSR credits and see your real environmental impact.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Growing Value</h3>
                <p className="text-gray-600 text-sm">
                  Your CSR credits have real market value and can appreciate over time as demand increases.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Limited Time Bonus</h3>
                <p className="text-gray-600 text-sm">
                  Act now to get up to 300% bonus CSR credits with our special launch offer.
                </p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="border-t pt-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Blockchain Verified</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Impact Tracking</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">300%</div>
                  <div className="text-sm text-gray-600">Max Bonus Credits</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">Real</div>
                  <div className="text-sm text-gray-600">Market Value</div>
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
      <div className="bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6" id="packages-list">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} package={pkg} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackagesPage;