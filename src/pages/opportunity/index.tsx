import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '../../components/layout';
import {
  ArrowRight,
  Globe2,
  LineChart,
  Clock,
  DollarSign,
  ExternalLink,
  Lock,
  Recycle,
  Network,
  Shield,
  Timer,
  TrendingUp,
  Users,
  PlusCircle,
  Building2,
  ArrowDown,
  FileText,
  Megaphone,
  Sparkles,
  Heart
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useState } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const sources = {
  unep: "https://www.unep.org/plastic-pollution",
  worldBank: "https://www.worldbank.org/en/news/feature/2019/03/06/convening-for-action-making-the-case-for-zero-plastic-waste",
  science: "https://www.science.org/doi/10.1126/science.1252114",
  wef: "https://www3.weforum.org/docs/WEF_The_New_Plastics_Economy.pdf"
};

const keyframes = `
  @keyframes heartbeat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(1.1);
    }
    40% {
      transform: scale(1);
    }
    60% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`;

const projectedGrowthData = [
  { year: '2024', revenue: 10, plants: 2 },
  { year: '2025', revenue: 25, plants: 4 },
  { year: '2026', revenue: 45, plants: 7 },
  { year: '2027', revenue: 80, plants: 12 },
  { year: '2028', revenue: 120, plants: 18 },
  { year: '2029', revenue: 180, plants: 25 },
  { year: '2030', revenue: 250, plants: 35 }
];

const marketShareData = [
  { year: '2024', marketShare: 0.5 },
  { year: '2025', marketShare: 1.2 },
  { year: '2026', marketShare: 2.5 },
  { year: '2027', marketShare: 4.0 },
  { year: '2028', marketShare: 6.0 },
  { year: '2029', marketShare: 8.5 },
  { year: '2030', marketShare: 12.0 }
];

const carbonCreditData = [
  { 
    year: '2005', 
    price: 7,
    event: 'Launch of EU ETS with initial price of €7/ton'
  },
  { 
    year: '2006', 
    price: 15,
    event: 'Market development phase with prices reaching €15/ton'
  },
  { 
    year: '2007', 
    price: 5,
    event: 'Price drop due to excessive quota allocation'
  },
  { 
    year: '2008', 
    price: 15,
    event: 'Second phase begins with price stabilization despite financial crisis'
  },
  { 
    year: '2010', 
    price: 12,
    event: 'Market adaptation to global economic conditions'
  },
  { 
    year: '2013', 
    price: 8,
    event: 'Third phase begins with continued price pressure'
  },
  { 
    year: '2015', 
    price: 7,
    event: 'Persistent quota surplus affects market prices'
  },
  { 
    year: '2018', 
    price: 25,
    event: 'Introduction of Market Stability Reserve (MSR)'
  },
  { 
    year: '2020', 
    price: 30,
    event: 'Growing market confidence and stricter policies'
  },
  { 
    year: '2021', 
    price: 50,
    event: 'Significant price surge due to increased climate ambitions'
  },
  { 
    year: '2022', 
    price: 90,
    event: 'Historic high reflecting strong market demand'
  },
  { 
    year: '2023', 
    price: 90,
    event: 'Market stabilization at peak levels'
  },
  { 
    year: '2024', 
    price: 70,
    event: 'Current market price reflecting mature market dynamics'
  }
];

const plasticMarketGrowth = [
  { year: '2024', value: 200 },
  { year: '2025', value: 216 },
  { year: '2026', value: 234 },
  { year: '2027', value: 253 },
  { year: '2028', value: 273 },
  { year: '2029', value: 295 }
];

const plasticMarketProjections = [
  { 
    year: '2024', 
    moderate: 45, 
    aggressive: 75,
    volume: 1.0, 
    pricePerTon: 40 
  },
  { 
    year: '2025', 
    moderate: 150,
    aggressive: 225,
    volume: 2.5,
    pricePerTon: 45
  },
  { 
    year: '2026', 
    moderate: 300,
    aggressive: 500,
    volume: 4.0,
    pricePerTon: 48
  },
  { 
    year: '2027', 
    moderate: 500,
    aggressive: 1000,
    volume: 6.0,
    pricePerTon: 50
  },
  { 
    year: '2028', 
    moderate: 800,
    aggressive: 2000,
    volume: 8.5,
    pricePerTon: 52
  },
  { 
    year: '2029', 
    moderate: 1200,
    aggressive: 3500,
    volume: 12.0,
    pricePerTon: 55
  },
  { 
    year: '2030', 
    moderate: 1500, 
    aggressive: 5000, 
    volume: 15.0,
    pricePerTon: 60
  }
];

const keyPlayers = [
  { name: 'Ecoex', region: 'Global', focus: 'Platform' },
  { name: 'rePurpose Global', region: 'Global', focus: 'Certification' },
  { name: 'PCX', region: 'Asia', focus: 'Trading' },
  { name: 'Empower', region: 'Europe', focus: 'Technology' },
  { name: 'TONTOTON', region: 'Asia', focus: 'Collection' },
  { name: 'Waste4Change', region: 'Asia', focus: 'Recycling' },
  { name: 'Ampliphi', region: 'Global', focus: 'Analytics' },
  { name: 'GemCorp', region: 'Americas', focus: 'Infrastructure' },
  { name: 'Verra', region: 'Global', focus: 'Standards' },
  { name: 'OceanWorks', region: 'Global', focus: 'Ocean Plastic' }
];

const marketComparisonData = [
  { 
    year: '2005', 
    carbonPrice: 7,
    plasticPrice: null,
    event: 'Launch of EU ETS'
  },
  { 
    year: '2010', 
    carbonPrice: 12,
    plasticPrice: null,
    event: 'Market adaptation phase'
  },
  { 
    year: '2015', 
    carbonPrice: 7,
    plasticPrice: null,
    event: 'Quota surplus period'
  },
  { 
    year: '2020', 
    carbonPrice: 30,
    plasticPrice: 25,
    event: 'Initial plastic credit pilots'
  },
  { 
    year: '2021', 
    carbonPrice: 50,
    plasticPrice: 28,
    event: 'Growing market confidence'
  },
  { 
    year: '2022', 
    carbonPrice: 90,
    plasticPrice: 32,
    event: 'Historic carbon price high'
  },
  { 
    year: '2023', 
    carbonPrice: 90,
    plasticPrice: 35,
    event: 'Market stabilization'
  },
  { 
    year: '2024', 
    carbonPrice: 70,
    plasticPrice: 40,
    event: 'Current market prices'
  }
];

export default function OpportunityPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tooltipFormatter = (props: any) => {
    if (!props || !props.payload || props.payload.length === 0) return null;

    const carbonValue = props.payload.find((p: any) => p.dataKey === "carbonPrice")?.value;
    const plasticValue = props.payload.find((p: any) => p.dataKey === "plasticPrice")?.value;
    const year = props.payload[0].payload.year;

    const milestones: { [key: string]: { title: string; description: string } } = {
      "2005-2007": {
        title: "Market Launch",
        description: "Launch of the EU Emissions Trading System (EU ETS). Prices started at €7/ton, fluctuating between €0-30 due to excessive quota allocation."
      },
      "2008-2012": {
        title: "Market Stabilization",
        description: "Second phase of EU ETS saw prices stabilize between €10-20/ton, despite global financial crisis impact."
      },
      "2013-2017": {
        title: "Price Depression",
        description: "Third phase experienced price decline below €10/ton due to persistent quota surplus."
      },
      "2018-2020": {
        title: "Market Reform",
        description: "Introduction of Market Stability Reserve (MSR). Prices rose to €20-30/ton, showing increased market confidence."
      },
      "2021-2023": {
        title: "Historic Highs",
        description: "Prices surged past €50/ton in 2021, reaching €90/ton in 2022-2023, driven by stricter environmental policies."
      },
      "2024": {
        title: "Current Market",
        description: "Prices stabilizing around €70/ton, reflecting mature market dynamics and continued environmental focus."
      }
    };

    const milestone = milestones[year];

    return (
      <div className="bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg border border-gray-200 max-w-[300px]">
        <p className="font-bold text-gray-900 mb-2">{year}</p>
        {milestone && (
          <>
            <p className="font-bold text-gray-900 mb-2">{milestone.title}</p>
            <p className="text-sm text-gray-700 mb-3">{milestone.description}</p>
          </>
        )}
        <div className="space-y-2">
          <p className="text-sm">
            <span className="text-green-600 font-semibold">Carbon Credits:</span> {carbonValue ? `€${carbonValue}/ton` : 'N/A'}
          </p>
          <p className="text-sm">
            <span className="text-blue-600 font-semibold">Plastic Credits:</span> {plasticValue ? `€${plasticValue}/ton` : 'N/A'}
          </p>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <style>{keyframes}</style>
      {/* Hero Section */}
      <div id="hero" className="relative isolate overflow-hidden bg-gradient-to-b from-green-900 to-green-800 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.green.100),theme(colors.green.900))] opacity-20" />
        <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white/10 shadow-xl shadow-green-600/10 ring-1 ring-white/10" />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Text Content - 1/2 width */}
            <div className="md:col-span-1 flex flex-col justify-start pt-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="mt-0"
              >
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                  The Opportunity of the Century
                </h1>
                <div className="text-lg leading-8 text-gray-300">
                  <div>Everything is about to change for the better in the world of plastic waste management.CSR Plastic Credits are transforming environmental challenges into sustainable profitable opportunities.</div>
                  <b>Join the revolution!</b>
                </div>
                <div className="mt-10 flex items-center gap-x-6">
                  <div className="flex items-center gap-x-12">
                    <Button
                      size="lg"
                      className="bg-white text-green-800 hover:bg-gray-100"
                      onClick={() => {}}
                    >
                      Get Started TODAY
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <div className="flex flex-col items-center -mt-4 relative">
                      <motion.a 
                        href="#learn-more" 
                        className="group relative"
                        initial="initial"
                        whileHover="hover"
                      >
                        <motion.div
                          className="relative"
                          variants={{
                            hover: {
                              y: -2,
                              transition: {
                                duration: 0.3,
                                ease: "easeOut"
                              }
                            }
                          }}
                        >
                          <span className="text-sm font-bold text-white tracking-wider uppercase flex gap-2">
                            <span>Learn More</span>
                          </span>
                          <motion.div 
                            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-green-400"
                            variants={{
                              initial: { width: "0%" },
                              hover: { 
                                width: "100%",
                                transition: {
                                  duration: 0.3,
                                  ease: "easeOut"
                                }
                              }
                            }}
                          />
                        </motion.div>

                        <motion.div
                          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
                          variants={{
                            initial: { 
                              y: 0,
                              opacity: 0.5
                            },
                            hover: { 
                              y: [0, 8, 0],
                              opacity: 1,
                              transition: {
                                y: {
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                },
                                opacity: {
                                  duration: 0.2
                                }
                              }
                            }
                          }}
                        >
                          <div className="relative">
                            <ArrowDown className="h-5 w-5 text-green-400" />
                            <motion.div
                              className="absolute top-0 left-0 w-full h-full"
                              variants={{
                                hover: {
                                  scale: [1, 1.5, 1],
                                  opacity: [0.5, 0, 0.5],
                                  transition: {
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                  }
                                }
                              }}
                            >
                              <ArrowDown className="h-5 w-5 text-green-400" />
                            </motion.div>
                          </div>
                        </motion.div>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Trinity Logo Layout */}
            <div className="md:col-span-1 flex justify-center items-center overflow-visible">
              <motion.div
                initial={{ opacity: 0, scale: 1.4 }}
                animate={{ opacity: 1, scale: 1.5 }}
                transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
                className="w-full relative py-8 origin-center"
              >
                <img
                  src="/images/Corsair-Amplivo-Depollute_Now-Trinity.png"
                  alt="Corsair, Amplivo, and Depollute Now Trinity"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
 {/* Revolution */}
 <div id="revolution" className="relative pt-24 overflow-hidden bg-gradient-to-br from-green-900 to-green-800">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >

              
              {/* Logos Container */}
              <div className="flex items-center justify-center space-x-6 mb-16">
                <div className="relative h-20 w-50O transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="/images/Logo-Corsair-Group-International.png"
                    alt="Corsair Group International"
                    className="object-contain w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                  />
                </div>
                <span className="text-6xl font-light text-white/70">×</span>
                <div className="relative h-20 w-500 transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="/images/amplivo_logo.png"
                    alt="Amplivo Logo"
                    className="object-contain w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                  />
                </div>
              </div>

              {/* Two Columns Revolution Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {/* Plastic Waste Management */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Recycle className="h-8 w-8 text-green-400" />
                  </div>
                  <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-sm font-medium text-green-400 ring-1 ring-inset ring-green-400/20 mb-4">
                    Industry
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl mb-4">
                    Revolutionizing Plastic Waste Management
                  </h2>
                  <div className="text-lg text-gray-300">
                    Through <b>advanced pyrolysis technology</b>, Corsair transforms plastic waste into high-quality oil,
                    creating a <b>true circular economy solution</b> recognized by global industry leaders.
                  </div>
                </motion.div>

                {/* Doing Business */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Network className="h-8 w-8 text-green-400" />
                  </div>
                  <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-sm font-medium text-green-400 ring-1 ring-inset ring-green-400/20 mb-4">
                    Service
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl mb-4">
                    Revolutionizing Doing Business
                  </h2>
                  <div className="text-lg text-gray-300">
                    As a dedicated subsidiary of Corsair Group International, <b>Amplivo</b> powers a network of independent associates,
                    including <b>Depollute Now</b>, to amplify Corsair's mission and impact globally.
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Strategic Partnership Value */}
            <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-sm rounded-xl p-8 mt-12">
                <div className="text-center mb-8">
                  <div className="w-32 h-32 mx-auto mb-6 relative">
                    {/* Outer orbital ring */}
                    <div className="absolute inset-0 rounded-full border-4 border-green-400/30 animate-[spin_4s_linear_infinite]">
                      {/* Orbital particles */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                      <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                      <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                    </div>
                    
                    {/* Middle orbital ring */}
                    <div className="absolute inset-4 rounded-full border-4 border-green-400/40 animate-[spin_3s_linear_infinite_reverse]">
                      {/* Orbital particles */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.6)]"></div>
                    </div>

                    {/* Inner glow */}
                    <div className="absolute inset-8 rounded-full bg-gradient-to-r from-green-400/30 to-green-300/30 animate-pulse"></div>
                    
                    {/* Center heart */}
                    <div className="absolute inset-0 flex items-center justify-center animate-[heartbeat_1.5s_ease-in-out_infinite]">
                      <Heart className="h-12 w-12 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.6)]" />
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-sm font-medium text-green-400 ring-1 ring-inset ring-green-400/20 mb-4">
                    Humanity
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
                    Amplifying Worldwide Change
                  </h2>
                  <div className="text-lg text-green-400/80 italic">
                    "Together, we're not just changing an industry - we're transforming the world"
                  </div>
                </div>
                <div className="space-y-4 text-gray-300">
                  <div>
                    Through its innovative subsidiary <span className="text-white font-semibold">Multi-Level Marketing (MLM) structure</span>, Corsair has created a <span className="text-white font-semibold">powerful distribution network</span> that enables 
                    rapid global expansion while maintaining <span className="text-white font-semibold">complete operational control and independence</span>.
                  </div>
                  <div>
                    The network of independent associates, each operating under the Amplivo umbrella, creates a 
                    <span className="text-white font-semibold"> dynamic ecosystem</span> where entrepreneurial spirit meets environmental impact.
                    Each associate, like Depollute Now, contributes to the distribution of Plastic Neutrality Packages (PNPs).
                  </div>
                  <div>
                    This revolutionary business model allows Corsair to <span className="text-white font-semibold">scale organically without external funding</span>, 
                    while creating opportunities for individuals and organizations to participate in the future of sustainable waste management.
                  </div>
                </div>
              </div>

            {/* Key Features Grid */}
            <div className="mt-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {/* Circular Economy */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Recycle className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Circular Economy</h3>
                  <div className="text-gray-300">
                    Plastic waste gets transformed into valuable resources through advanced pyrolysis technology, creating a sustainable loop.
                  </div>
                </motion.div>

                {/* CSR Credits */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <DollarSign className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">CSR Credits</h3>
                  <div className="text-gray-300">
                    A valuable asset class backed by real-world industrial operations and global environmental impact.
                  </div>
                </motion.div>

                {/* Global Impact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Globe2 className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Global Impact</h3>
                  <div className="text-gray-300">
                    Global business movement to reduce plastic pollution and create positive environmental change.
                  </div>
                </motion.div>
              </div>

              {/* Second Row */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mt-8">
                {/* Industrial Backing */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Building2 className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Industrial Backing</h3>
                  <div className="text-gray-300">
                    Supported by Corsair's established industrial operations and partnerships with major corporations around the world.
                  </div>
                </motion.div>

                {/* Secure Saving */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Shield className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Secure Savings</h3>
                  <div className="text-gray-300">
                    CSR credits are digital proofs or the recycling of industrial recycling of plastic waste, protected by robust security measures and <a href="https://www.iscc-system.org/certification/iscc-certification-schemes/iscc-plus/" target="_blank" rel="noopener noreferrer" className="text-green-400 underline">ISCC Plus certification</a>.
                  </div>
                </motion.div>

                {/* Community Driven */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white text-center"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Users className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
                  <div className="text-gray-300">
                  A growing international community of environmental advocates and savvy entrepreneurs and investors making real change in the world.
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corsair News Section */}
      <div id="corsair-news" className="relative py-24 overflow-hidden bg-gradient-to-br from-green-900 to-green-800">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-16">
                {/* First Article */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative p-4">
                      <a 
                        href="https://corsairgroup.com/mynews/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block transform transition-all duration-300 hover:scale-[1.02]"
                      >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                          <img
                            src="/images/articles/Corsair-to-Supply-Shell-with-Plastic-Pyrolysis-Oil-from-Finland.webp"
                            alt="Corsair's Finland Facility"
                            className="w-full"
                          />
                        </div>
                      </a>
                    </div>
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Pioneering Partnership with Shell
                      </h3>
                      <div className="text-gray-600 mb-6">
                        "We are excited to announce our agreement to supply Shell with pyrolysis oil produced from plastic waste. 
                        This marks a significant milestone in our mission to create a circular economy for plastics."
                      </div>
                      <a 
                        href="https://corsairgroup.com/mynews/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                      >
                        Read the announcement
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Second Article */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="md:order-2 relative p-4">
                      <a 
                        href="https://corsairgroup.com/mynews/corsair-signs-deal-to-supply-shell-with-pyrolysis-oil/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block transform transition-all duration-300 hover:scale-[1.02]"
                      >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300">
                          <img
                            src="/images/articles/Corsair-_-Shell-agreement-2.jpeg"
                            alt="Corsair and Shell Partnership"
                            className="w-full"
                          />
                        </div>
                      </a>
                    </div>
                    <div className="md:order-1 bg-white rounded-2xl p-8 shadow-xl">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Global Impact Through Innovation
                      </h3>
                      <div className="text-gray-600 mb-6">
                        "This partnership with Shell represents a major step forward in our mission to create a circular economy 
                        for plastics and demonstrates the commercial viability of our technology."
                      </div>
                      <a 
                        href="https://corsairgroup.com/mynews/corsair-signs-deal-to-supply-shell-with-pyrolysis-oil/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                      >
                        Learn more about the partnership
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Shell Recognition */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                  <div className="p-8">
                    <div className="flex justify-center items-center gap-8 mb-6">
                      <div className="relative h-12 w-32">
                        <img
                          src="/images/articles/shell-logo.png"
                          alt="Shell"
                          className="object-contain w-full h-full"
                        />
                      </div>
                      <span className="text-6xl font-light text-white/70">×</span>
                      <div className="relative h-12 w-32">
                        <img
                          src="/images/Logo-Corsair-Group-International.png"
                          alt="Corsair Group International"
                          className="object-contain w-full h-full"
                        />
                      </div>
                    </div>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-gray-900">
                        Featured on Shell.com
                      </h3>
                      <div className="text-gray-600 mt-2">
                        Shell recognizes Corsair Group as a key partner in their chemical recycling initiative
                      </div>
                    </div>
                    <a 
                      href="https://www.shell.com/business-customers/chemicals/chemical-recycling-tackling-plastic-waste.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transform transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className="relative rounded-xl overflow-hidden">
                        {/* Browser-like frame */}
                        <div className="bg-gray-100 border border-gray-200 rounded-xl shadow-2xl">
                          {/* Browser toolbar */}
                          <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-3 h-3 rounded-full bg-red-400"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                              <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="flex-1 ml-4">
                              <div className="bg-gray-100 rounded-md py-1 px-3 text-sm text-gray-600 flex items-center justify-center">
                                <div className="w-4 h-4 mr-2">🔒</div>
                                shell.com
                              </div>
                            </div>
                          </div>
                          {/* Browser content */}
                          <div className="p-4">
                            <img
                              src="/images/articles/Shell-mentions-Corsair-Website.png"
                              alt="Shell's Recognition of Corsair"
                              className="w-full rounded-md"
                            />
                          </div>
                        </div>
                      </div>
                    </a>
                    <div className="mt-6 text-center">
                      <a 
                        href="https://www.shell.com/business-customers/chemicals/chemical-recycling-tackling-plastic-waste.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                      >
                        Visit Shell's Chemical Recycling Page
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

          {/* Plastic Credit Market Section */}
          <div id="plastic-credit-market" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Plastic Credits: The Next Big Market Opportunity
            
            </h2>
            <div className="text-xl text-gray-600">
              Following the Proven Path of Carbon Markets            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Market Growth Chart */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h4 className="text-xl font-semibold mb-6 text-gray-800">Plastic Credit Market Projections</h4>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={plasticMarketProjections}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorModerate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAggressive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                    <XAxis 
                      dataKey="year" 
                      stroke="#374151"
                    />
                    <YAxis 
                      stroke="#374151"
                      label={{ 
                        value: 'Market Size (Million $)', 
                        angle: -90, 
                        position: 'insideLeft',
                        fill: '#374151'
                      }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255,255,255,0.95)', 
                        border: 'none',
                        borderRadius: '4px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                      labelStyle={{
                        fontWeight: 'bold',
                        marginBottom: '4px'
                      }}
                      formatter={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white p-4 rounded-lg shadow-lg">
                              <div className="font-semibold text-gray-900 mb-2">
                                {label}
                              </div>
                              {payload.map((entry, index) => (
                                <div key={index} className="text-sm">
                                  <span style={{ color: entry.color }}>
                                    {entry.name}: {entry.value} {entry.name === 'Carbon Credits' ? '€' : '$'}/ton
                                  </span>
                                  {entry.payload.event && (
                                    <div className="text-gray-600 mt-1">
                                      {entry.payload.event}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="moderate"
                      stroke="#22c55e"
                      fillOpacity={1}
                      fill="url(#colorModerate)"
                      name="Moderate Growth"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="aggressive"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorAggressive)"
                      name="Aggressive Growth"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <h5 className="font-semibold text-green-800 mb-2">Moderate Scenario</h5>
                    <div className="text-sm text-gray-600">15-20% CAGR reaching $1.5B by 2030</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h5 className="font-semibold text-blue-800 mb-2">Aggressive Scenario</h5>
                    <div className="text-sm text-gray-600">More than 20% CAGR reaching up to $5B by 2030</div>
                  </div>
                </div>
                <div className="text-gray-500 text-sm text-center italic">
                  Based on current market indicators and industry analysis
                </div>
                {/* Source Citation */}
        <div className="text-center text-gray-500 text-sm">
          Source: <a href="https://www.globalmarketestimates.com/market-report/plastic-credit-market-4476" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">Global Market Estimates Report, 2024</a>
        
        </div>
              </div>
            </div>
            

            {/* Market Overview */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-xl p-8 shadow-lg">
                <h4 className="text-xl font-bold text-green-900 mb-6">Market Drivers</h4>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Increasing emphasis on sustainability and environmental responsibility</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Rising awareness of plastic pollution</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Implementation of corporate sustainability programs</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Integration of blockchain and digital technology</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-8 shadow-lg">
                <h4 className="text-xl font-bold text-blue-900 mb-6">Market Characteristics</h4>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">Growing dedication to achieving plastic neutrality</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">Alignment with circular economy principles</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">Enhanced traceability and transparency</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">Strong ecosystem member confidence</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Market Evolution Comparison */}
          </div>
        </div>
        
        {/* Full-width Market Evolution Comparison */}
        <div id="market-comparison" className="w-full bg-gradient-to-br from-green-900 via-green-800 to-green-900 py-12 mb-6">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h3 className="text-xl font-bold text-white mb-8 text-center">
              Comparison to the Historic Market Evolution of Carbon Credits
            </h3>
            <h4 className="text-l font-bold text-white mb-8 text-center">
              Similar Evolution Expected for Plastic Credits          
            </h4>
            <div className="relative h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={marketComparisonData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPlastic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="year" 
                    stroke="#fff"
                  />
                  <YAxis 
                    yAxisId="carbon"
                    stroke="#fff"
                    label={{ 
                      value: 'Carbon Credit Price (€/ton)', 
                      angle: -90, 
                      position: 'insideLeft',
                      fill: '#fff'
                    }}
                  />
                  <YAxis 
                    yAxisId="plastic"
                    orientation="right"
                    stroke="#fff"
                    label={{ 
                      value: 'Plastic Credit Price ($/ton)', 
                      angle: 90, 
                      position: 'insideRight',
                      fill: '#fff'
                    }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: 'none',
                      borderRadius: '4px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                    labelStyle={{
                      fontWeight: 'bold',
                      marginBottom: '4px'
                    }}
                    formatter={tooltipFormatter}
                  />
                  <Legend />
                  <Area
                    yAxisId="carbon"
                    type="monotone"
                    dataKey="carbonPrice"
                    stroke="#22c55e"
                    fillOpacity={1}
                    fill="url(#colorCarbon)"
                    name="Carbon Credits"
                  />
                  <Area
                    yAxisId="plastic"
                    type="monotone"
                    dataKey="plasticPrice"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorPlastic)"
                    name="Plastic Credits"
                  />
                </AreaChart>
              </ResponsiveContainer>
              
              {/* Value Increase Arrow Annotation */}
              <div className="absolute top-1/4 right-1/4 transform rotate-45">
                <div className="flex items-center">
                  <div className="h-32 w-1 bg-green-400 relative">
                    <div className="absolute -top-4 -left-[6px] w-0 h-0 
                      border-l-[7px] border-l-transparent
                      border-b-[15px] border-b-green-400
                      border-r-[7px] border-r-transparent">
                    </div>
                  </div>
                  <div className="ml-4 bg-green-400/90 text-white px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap">
                    500% Growth in 5 years
                  </div>
                </div>
              </div>
            </div>

            {/* Market Comparison Stats */}
            <div className="grid md:grid-cols-2 gap-8 mt-8 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h5 className="text-lg font-semibold mb-2">Carbon Market Today</h5>
                <div className="text-sm opacity-90">
                  €881 billion market value (2023)<br/>
                  18+ years of market development<br/>
                  Strong regulatory framework
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h5 className="text-lg font-semibold mb-2">Plastic Credits: Early Stage</h5>
                <div className="text-sm opacity-90">
                  Current: $45M-75M (2024)<br/>
                  Projected: $1.5B-$5B by 2030<br/>
                  Following carbon market's path
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>

      {/* Market Potential Section */}
      <div id="market-potential" className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Beyond Bitcoin: The Future Value of CSR Credits
              </h2>
              <div className="text-xl text-gray-600">
                With increasing international regulations on plastic waste and a robust buyback program, 
                CSR Credits are positioned to potentially surpass Bitcoin's growth trajectory.
              </div>
              
              {/* CoinGecko Widget */}
              <div className="max-w-2xl mx-auto mt-8">
                <div className="bg-white shadow-lg rounded-lg p-4">
                  <div className="space-y-2">
                    <coingecko-coin-price-marquee-widget 
                      coin-ids="csr" 
                      currency="usd" 
                      background-color="#ffffff" 
                      locale="en">
                    </coingecko-coin-price-marquee-widget>
                    <coingecko-coin-price-chart-widget 
                      coin-id="csr" 
                      currency="usd" 
                      height="200" 
                      locale="en">
                    </coingecko-coin-price-chart-widget>
                  </div>
                </div>
                <div className="mt-4 text-lg font-semibold text-red-600 text-center">
                  Current CSR price is undervalued by 20-50x its actual value - This opportunity won't last long
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Unlimited Growth Potential</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-green-600">
                    <CheckCircleIcon className="h-6 w-6" />
                  </span>
                  <span className="ml-3">
                    <b>International Regulations:</b> Growing global pressure for plastic waste management
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-green-600">
                    <CheckCircleIcon className="h-6 w-6" />
                  </span>
                  <span className="ml-3">
                    <b>Industrial Backing:</b> Value tied to Corsair Group's industrial growth
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-green-600">
                    <CheckCircleIcon className="h-6 w-6" />
                  </span>
                  <span className="ml-3">
                    <b>Limited Supply:</b> Original CSR program ends December 2024
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Buyback Program Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-green-600 flex items-center justify-center transform rotate-12">
                <span className="text-white text-sm font-bold text-center px-2">
                  Projected<br/>2025
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Corsair Buyback Program</h3>
              <div className="space-y-4">
                <div className="font-medium text-lg text-green-700">
                  Starting from January 2025, 10% of Corsair's pyrolysis oil sales will be funneled towards a CSR buyback program.
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-xl font-semibold text-green-800">
                    $250,000 - $500,000
                  </div>
                  <div className="text-sm text-green-700">Monthly buyback projection by end of 2025</div>
                </div>
                <div className="italic">
                  This will create a continuous buying pressure that will keep for increasing for decades to come,
                  as Corsair's plastic waste recycling capabilities expand globally and plastic producing companies need to offset their plastic footprint, year after year.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
         {/* Time-Sensitive Message */}
         <motion.div 
            id="time-sensitive"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-16"
          >
            <div className="bg-red-50 border border-red-200 rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <Clock className="h-8 w-8 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-red-600 mb-2">Time-Sensitive Opportunity</h3>
                  <div className="text-lg text-gray-700">
                    <span className="font-semibold">Original CSR credits</span> will only be available until <span className="font-semibold">December 31, 2024</span>. Act now to secure your position 
                    in this groundbreaking initiative before the transition to <span className="font-semibold">CSR 2025</span>.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
      </div>

      {/* Video Section */}
      <div className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Inside the Corsair Bangkok Factory
              </h2>
              <div className="mt-4 text-lg leading-8 text-gray-600">
                Watch Corsair Group CEO showcase the group's state-of-the-art plastic recycling facility in Bangkok, 
                where plastic waste gets transformed into advanced biofuel.
              </div>
            </motion.div>
          </div>
          
          <div className="mx-auto max-w-4xl">
            <div className="relative pb-[56.25%] h-0">
              <iframe
                src="https://www.youtube.com/embed/bFaTn8uUg5s"
                title="Corsair Group CEO showcases Bangkok factory"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Financial Targets */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Corsair Group Targets & Projections</h3>
                <div className="text-blue-100 text-lg">Financial Information</div>
              </div>
              
              <div className="p-8 space-y-8">
                {/* Revenue & Plants Growth Chart */}
                <div>
                  <h4 className="text-xl font-semibold mb-4 text-gray-800">Projected Revenue & Plants Growth</h4>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={projectedGrowthData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorPlants" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Area
                          yAxisId="left"
                          type="monotone"
                          dataKey="revenue"
                          stroke="#22c55e"
                          fillOpacity={1}
                          fill="url(#colorRevenue)"
                          name="Revenue (M$)"
                        />
                        <Area
                          yAxisId="right"
                          type="monotone"
                          dataKey="plants"
                          stroke="#3b82f6"
                          fillOpacity={1}
                          fill="url(#colorPlants)"
                          name="Operating Plants"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Market Share Growth Chart */}
                <div>
                  <h4 className="text-xl font-semibold mb-4 text-gray-800">Projected Market Share Growth</h4>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={marketShareData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="marketShare"
                          fill="#22c55e"
                          name="Market Share (%)"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Raw Numbers Table */}
                <div className="mt-12">
                  <h4 className="text-xl font-semibold mb-4 text-gray-800">Detailed Projections</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Year
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Revenue (M$)
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Operating Plants
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Market Share (%)
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Processed Waste (KT)
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Oil Production (ML)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">10</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">0.5</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">50</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">37</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2025</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">25</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1.2</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">125</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">93</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2026</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">45</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">7</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2.5</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">225</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">168</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2027</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">80</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">12</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4.0</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">400</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">300</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2028</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">120</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">6.0</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">600</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">450</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2029</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">180</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">25</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8.5</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">850</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">637</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">2030</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">250</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">35</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">12.0</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">1200</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">900</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="text-sm text-gray-500">
                      KT = Kilotons of plastic waste processed
                    </div>
                    <div className="text-sm text-gray-500">
                      ML = Million liters of pyrolysis oil produced
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="text-sm text-gray-500">
                    * Projections based on current market analysis and growth plans
                  </div>
                  <div className="text-sm text-gray-500">
                    * Market share calculated against global plastic waste management market
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Carbon Credit Market Analysis */}
      <div className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Carbon Credit Market Evolution
            </h2>
            <div className="text-xl text-gray-600">
              Two decades of market development and value growth
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-xl p-8 mb-12 shadow-xl">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={carbonCreditData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="year" 
                    stroke="#fff"
                  />
                  <YAxis 
                    stroke="#fff"
                    label={{ 
                      value: 'Price (€/ton)', 
                      angle: -90, 
                      position: 'insideLeft',
                      fill: '#fff'
                    }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: 'none',
                      borderRadius: '4px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                    labelStyle={{
                      fontWeight: 'bold',
                      marginBottom: '4px'
                    }}
                    formatter={tooltipFormatter}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="#60a5fa"
                    fillOpacity={1}
                    fill="url(#colorPrice)"
                    name="Carbon Credit Price"
                  />
                </AreaChart>
              </ResponsiveContainer>
              
              {/* Value Increase Arrow Annotation */}
              <div className="absolute top-1/4 right-1/4 transform rotate-45">
                <div className="flex items-center">
                  <div className="h-32 w-1 bg-green-400 relative">
                    <div className="absolute -top-4 -left-[6px] w-0 h-0 
                      border-l-[7px] border-l-transparent
                      border-b-[15px] border-b-green-400
                      border-r-[7px] border-r-transparent">
                    </div>
                  </div>
                  <div className="ml-4 bg-green-400/90 text-white px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap">
                    +500% Growth
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-white/90 space-y-4 px-4">
              <div className="text-lg font-semibold">
                LONDON (Reuters) - The global carbon dioxide (CO2) emission permit markets reached a record value of €881 billion ($948.75 billion) in 2023.
              </div>
            </div>
          </div>

          {/* Historical Timeline */}
          <div className="max-w-4xl mx-auto space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Key Market Milestones
            </h3>
            <div className="grid gap-6">
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2005-2007: Market Launch</h6>
                <div className="text-gray-700 leading-relaxed">Launch of the EU Emissions Trading System (EU ETS). Prices started at €7/ton, fluctuating between €0-30 due to excessive quota allocation.</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2008-2012: Market Stabilization</h6>
                <div className="text-gray-700 leading-relaxed">Second phase of EU ETS saw prices stabilize between €10-20/ton, despite global financial crisis impact.</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2013-2017: Price Depression</h6>
                <div className="text-gray-700 leading-relaxed">Third phase experienced price decline below €10/ton due to persistent quota surplus.</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2018-2020: Market Reform</h6>
                <div className="text-gray-700 leading-relaxed">Introduction of Market Stability Reserve (MSR). Prices rose to €20-30/ton, showing increased market confidence.</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2021-2023: Historic Highs</h6>
                <div className="text-gray-700 leading-relaxed">Prices surged past €50/ton in 2021, reaching €90/ton in 2022-2023, driven by stricter environmental policies.</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-8 shadow-md">
                <h6 className="font-semibold text-blue-900 text-lg mb-3">2024: Current Market</h6>
                <div className="text-gray-700 leading-relaxed">Prices stabilizing around €70/ton, reflecting mature market dynamics and continued environmental focus.</div>
              </div>
            </div>
          </div>

          {/* Market Growth Comparison */}
          <div className="mt-16 bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-xl p-12 shadow-xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Plastic Credit Market Potential</h3>
              <div className="text-xl text-white/90">Projected Growth Comparison</div>
            </div>
            <div className="flex items-center justify-center gap-16">
              <div className="text-center">
                <div className="text-7xl font-bold text-white mb-3">40X</div>
                <div className="text-2xl text-white/80">Projected Growth</div>
              </div>
              <div className="text-center">
                <div className="text-7xl font-bold text-white mb-3">5</div>
                <div className="text-2xl text-white/80">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
            <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900">
              Frequently Asked Questions
            </h2>
            <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
              {[
                {
                  question: "What is a CSR credit?",
                  answer: "A CSR credit is a digital proof of recycling 100g of plastic. It's placed on the Ethereum blockchain (ERC20) and serves as evidence that plastic waste has been collected from the environment and converted into advanced biofuel."
                },
                {
                  question: "What is a PNP (Plastic Neutrality Pack)?",
                  answer: "A PNP is a service that contributes to plastic neutrality by funding the collection and recycling of plastic waste. When you purchase a PNP, you're advancing the money needed to collect plastic from the environment and convert it into advanced biofuel."
                },
                {
                  question: "What's the difference between a PNP and CSR?",
                  answer: "A PNP is the service you purchase to fund plastic recycling, while CSR credits are the digital proofs you receive once the recycling has been completed and verified. Each PNP generates CSR credits as evidence of the recycling process."
                },
                {
                  question: "What is the current bonus offered on PNPs?",
                  answer: "Currently, until December 31, 2024, there is a 270% bonus on CSR credits for each PNP purchased. This means you receive 3.7 times more CSR credits than the base amount."
                },
                {
                  question: "Why buy PNPs before the end of 2024?",
                  answer: "December 31, 2024 marks the end of original CSR credit creation. After this date, new types of credits (CSR25, CSR26) will be issued. Original CSR credits are special because they're backed by Corsair's buyback program, where 10% of their monthly revenue will be used to purchase these credits from the market."
                },
                {
                  question: "What is Corsair's buyback program?",
                  answer: "Starting January 2024, Corsair will dedicate 10% of their pyrolysis oil revenue to buying back original CSR credits from the market. This program will continue as long as Corsair exists, creating constant demand for original CSR credits."
                },
                {
                  question: "Why do companies buy CSR credits?",
                  answer: "Companies buy CSR credits to demonstrate their plastic neutrality, similar to carbon credits. While some do it voluntarily for image reasons, upcoming UN regulations may require companies to offset their plastic footprint, creating increasing demand for these credits."
                },
                {
                  question: "What's the difference between original CSR credits and future credits (CSR25, CSR26)?",
                  answer: "Original CSR credits (created before December 31, 2024) are unique because they're backed by Corsair's buyback program. Future credits (CSR25, CSR26) will be different tokens without this specific buyback guarantee, making original CSR credits potentially more valuable."
                },
                {
                  question: "How long does it take to create CSR credits after purchasing PNPs?",
                  answer: "It takes approximately 10 months from PNP purchase to CSR credit creation. This timeline reflects the real-world process of collecting, recycling plastic, and getting verification from ISCC Plus, an international certification body."
                },
                {
                  question: "Can I buy CSR credits directly without going through PNPs?",
                  answer: "Yes, you can buy CSR credits directly on the market. However, purchasing PNPs is often more advantageous as you receive bonus credits and contribute directly to plastic waste recycling."
                },
                {
                  question: "How is this different from traditional cryptocurrencies?",
                  answer: "Unlike speculative cryptocurrencies, CSR credits represent real-world plastic recycling activities. Each credit is backed by verified plastic recycling processes and has practical utility for companies needing to demonstrate plastic neutrality."
                },
                {
                  question: "What is Corsair's long-term vision with CSR credits?",
                  answer: "Corsair aims to create a virtuous cycle where financial success drives environmental cleanup. They plan to go public within 3 years, with CSR credit value directly tied to their industrial growth. The more facilities they open, the more plastic they can recycle, and the more value they can generate for credit holders."
                }
              ].map((faq, index) => (
                <div key={index} className="pt-6">
                  <dt>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between text-left text-gray-900"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="text-base font-semibold leading-7">{faq.question}</span>
                      <span className="ml-6 flex h-7 items-center">
                        <motion.div
                          animate={{ rotate: openFaq === index ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <PlusCircle className="h-6 w-6" />
                        </motion.div>
                      </span>
                    </button>
                  </dt>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.dd
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 pr-12">
                          <div className="text-base leading-7 text-gray-600">{faq.answer}</div>
                        </div>
                      </motion.dd>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Sources Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Verified Sources</h2>
            <div className="text-gray-600">Learn more from these authoritative sources</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(sources).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-medium text-gray-900">
                  {key.toUpperCase()}
                </span>
                <ExternalLink className="h-4 w-4 text-gray-400" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative isolate overflow-hidden bg-green-600 px-6 py-24 text-center shadow-2xl rounded-3xl">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Join the Future of Plastic Neutrality
            </h2>
            <div className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Don't miss out on this pioneering opportunity. Secure your position before December 31, 2024.
            </div>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button
                size="lg"
                className="bg-white text-green-600 hover:bg-gray-100"
              >
                Start Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-green-600"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Market Comparison Section */}
      <div className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Carbon vs Plastic Credits: Market Analysis
            </h2>
            <h3 className="text-2xl font-semibold text-gray-600 mb-12">
              COMPARAISON AU MARCHÉ DU CRÉDIT CARBONE
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Carbon Credits Column */}
            <div className="bg-blue-50 rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-blue-900 mb-6">Carbon Credit Market</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-blue-800 mb-2">Market Maturity</h5>
                  <div className="text-gray-700">Established for over two decades with robust regulatory frameworks and international agreements support.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-blue-800 mb-2">Market Size</h5>
                  <div className="text-gray-700">Valued at €881 billion in 2023, with well-documented trading systems and price histories.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-blue-800 mb-2">Standards</h5>
                  <div className="text-gray-700">Well-established standards (Verra, Gold Standard, CDM) with robust third-party certification.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-blue-800 mb-2">Measurement</h5>
                  <div className="text-gray-700">Metric tons of CO₂ or CO₂ equivalent reduced/avoided.</div>
                </div>
              </div>
            </div>

            {/* Plastic Credits Column */}
            <div className="bg-green-50 rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-green-900 mb-6">Plastic Credit Market</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-green-800 mb-2">Market Maturity</h5>
                  <div className="text-gray-700">Emerged in the past decade, with significant acceleration post-2018. Mostly voluntary market structure.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-green-800 mb-2">Market Size</h5>
                  <div className="text-gray-700">Projected to reach $200M-$1B by 2024, with credits ranging from $50-$100 per ton.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-green-800 mb-2">Standards</h5>
                  <div className="text-gray-700">Emerging standards like Verra's Plastic Waste Reduction Standard and GPAP, with growing certification practices.</div>
                </div>
                <div>
                  <h5 className="font-semibold text-green-800 mb-2">Measurement</h5>
                  <div className="text-gray-700">Metric tons of plastic collected, recycled, or avoided.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Market Growth Drivers */}
          <div className="mt-12 bg-white rounded-xl p-8 shadow-lg border border-gray-100">
            <h4 className="text-xl font-bold text-gray-900 mb-6">Market Growth Drivers</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-semibold text-blue-800 mb-3">Carbon Credits</h5>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Global greenhouse gas reduction targets</li>
                  <li>Regulatory compliance requirements</li>
                  <li>Corporate social responsibility initiatives</li>
                  <li>International climate agreements</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-green-800 mb-3">Plastic Credits</h5>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Rising awareness of ocean pollution</li>
                  <li>Corporate plastic neutrality commitments</li>
                  <li>Consumer demand for sustainability</li>
                  <li>Investment in circular economy</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Future Outlook */}
          <div className="mt-12 bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-xl p-8 text-white">
            <h4 className="text-xl font-bold mb-6">Plastic Credit Market: Future Outlook</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-semibold mb-3">Scaling Opportunities</h5>
                <ul className="list-disc list-inside space-y-2 opacity-90">
                  <li>Growing demand across consumer goods sector</li>
                  <li>Increased recycling infrastructure investment</li>
                  <li>Integration with ESG frameworks</li>
                  <li>Potential regulatory market development</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-3">Key Advantages</h5>
                <ul className="list-disc list-inside space-y-2 opacity-90">
                  <li>Early market entry opportunity</li>
                  <li>Higher potential growth rate</li>
                  <li>Strong corporate backing</li>
                  <li>Synergy with carbon markets</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="market-comparison">
        <div className="w-full bg-gradient-to-br from-green-900 via-green-800 to-green-900 py-12 mb-6">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h3 className="text-xl font-bold text-white mb-8 text-center">
              Comparison to the Historic Market Evolution of Carbon Credits
            </h3>
            <h4 className="text-l font-bold text-white mb-8 text-center">
              Similar Evolution Expected for Plastic Credits          
            </h4>
            <div className="relative h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={marketComparisonData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPlastic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="year" 
                    stroke="#fff"
                  />
                  <YAxis 
                    yAxisId="carbon"
                    stroke="#fff"
                    label={{ 
                      value: 'Carbon Credit Price (€/ton)', 
                      angle: -90, 
                      position: 'insideLeft',
                      fill: '#fff'
                    }}
                  />
                  <YAxis 
                    yAxisId="plastic"
                    orientation="right"
                    stroke="#fff"
                    label={{ 
                      value: 'Plastic Credit Price ($/ton)', 
                      angle: 90, 
                      position: 'insideRight',
                      fill: '#fff'
                    }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: 'none',
                      borderRadius: '4px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                    labelStyle={{
                      fontWeight: 'bold',
                      marginBottom: '4px'
                    }}
                    formatter={tooltipFormatter}
                  />
                  <Legend />
                  <Area
                    yAxisId="carbon"
                    type="monotone"
                    dataKey="carbonPrice"
                    stroke="#22c55e"
                    fillOpacity={1}
                    fill="url(#colorCarbon)"
                    name="Carbon Credits"
                  />
                  <Area
                    yAxisId="plastic"
                    type="monotone"
                    dataKey="plasticPrice"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorPlastic)"
                    name="Plastic Credits"
                  />
                </AreaChart>
              </ResponsiveContainer>
              
              {/* Value Increase Arrow Annotation */}
              <div className="absolute top-1/4 right-1/4 transform rotate-45">
                <div className="flex items-center">
                  <div className="h-32 w-1 bg-green-400 relative">
                    <div className="absolute -top-4 -left-[6px] w-0 h-0 
                      border-l-[7px] border-l-transparent
                      border-b-[15px] border-b-green-400
                      border-r-[7px] border-r-transparent">
                    </div>
                  </div>
                  <div className="ml-4 bg-green-400/90 text-white px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap">
                    500% Growth in 5 years
                  </div>
                </div>
              </div>
            </div>

            {/* Market Comparison Stats */}
            <div className="grid md:grid-cols-2 gap-8 mt-8 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h5 className="text-lg font-semibold mb-2">Carbon Market Today</h5>
                <div className="text-sm opacity-90">
                  €881 billion market value (2023)<br/>
                  18+ years of market development<br/>
                  Strong regulatory framework
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h5 className="text-lg font-semibold mb-2">Plastic Credits: Early Stage</h5>
                <div className="text-sm opacity-90">
                  Current: $45M-75M (2024)<br/>
                  Projected: $1.5B-$5B by 2030<br/>
                  Following carbon market's path
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>

      {/* Market Overview */}
      <div id="market-overview">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 rounded-xl p-8 shadow-lg">
            <h4 className="text-xl font-bold text-green-900 mb-6">Market Drivers</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">Increasing emphasis on sustainability and environmental responsibility</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">Rising awareness of plastic pollution</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">Implementation of corporate sustainability programs</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">Integration of blockchain and digital technology</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-xl p-8 shadow-lg">
            <h4 className="text-xl font-bold text-blue-900 mb-6">Market Characteristics</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Growing dedication to achieving plastic neutrality</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Alignment with circular economy principles</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Enhanced traceability and transparency</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-blue-600 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Strong ecosystem member confidence</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Market Potential Section */}
      <div id="market-potential">
        <div className="py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                  Beyond Bitcoin: The Future Value of CSR Credits
                </h2>
                <div className="text-xl text-gray-600">
                  With increasing international regulations on plastic waste and a robust buyback program, 
                  CSR Credits are positioned to potentially surpass Bitcoin's growth trajectory.
                </div>
                
                {/* CoinGecko Widget */}
                <div className="max-w-2xl mx-auto mt-8">
                  <div className="bg-white shadow-lg rounded-lg p-4">
                    <div className="space-y-2">
                      <coingecko-coin-price-marquee-widget 
                        coin-ids="csr" 
                        currency="usd" 
                        background-color="#ffffff" 
                        locale="en">
                      </coingecko-coin-price-marquee-widget>
                      <coingecko-coin-price-chart-widget 
                        coin-id="csr" 
                        currency="usd" 
                        height="200" 
                        locale="en">
                      </coingecko-coin-price-chart-widget>
                    </div>
                  </div>
                  <div className="mt-4 text-lg font-semibold text-red-600 text-center">
                    Current CSR price is undervalued by 20-50x its actual value - This opportunity won't last long
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative bg-white rounded-2xl shadow-xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Unlimited Growth Potential</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 text-green-600">
                      <CheckCircleIcon className="h-6 w-6" />
                    </span>
                    <span className="ml-3">
                      <b>International Regulations:</b> Growing global pressure for plastic waste management
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 text-green-600">
                      <CheckCircleIcon className="h-6 w-6" />
                    </span>
                    <span className="ml-3">
                      <b>Industrial Backing:</b> Value tied to Corsair Group's industrial growth
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 text-green-600">
                      <CheckCircleIcon className="h-6 w-6" />
                    </span>
                    <span className="ml-3">
                      <b>Limited Supply:</b> Original CSR program ends December 2024
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Buyback Program Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative bg-white rounded-2xl shadow-xl p-8 text-center"
              >
                <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-green-600 flex items-center justify-center transform rotate-12">
                  <span className="text-white text-sm font-bold text-center px-2">
                    Projected<br/>2025
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Corsair Buyback Program</h3>
                <div className="space-y-4">
                  <div className="font-medium text-lg text-green-700">
                    Starting from January 2025, 10% of Corsair's pyrolysis oil sales will be funneled towards a CSR buyback program.
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-xl font-semibold text-green-800">
                      $250,000 - $500,000
                    </div>
                    <div className="text-sm text-green-700">Monthly buyback projection by end of 2025</div>
                  </div>
                  <div className="italic">
                    This will create a continuous buying pressure that will keep for increasing for decades to come,
                    as Corsair's plastic waste recycling capabilities expand globally and plastic producing companies need to offset their plastic footprint, year after year.
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      </Layout>
  );
}