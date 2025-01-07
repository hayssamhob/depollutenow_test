import { Layout } from '@/components/layout/layout';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { EditableContent } from '@/components/cms/editable-content';
import {
  ArrowRight,
  DollarSign,
  Droplets,
  ExternalLink,
  Factory,
  Fish,
  Leaf,
  Recycle,
  Scale,
  ShoppingBag,
  Thermometer,
  Timer,
  Users,
  Waves
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface StatProps {
  value: string;
  label: string;
  delay: number;
  icon: React.ReactNode;
  source: string;
}

function Stat({ value, label, delay, icon, source }: StatProps) {
  const { t } = useTranslation();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600/20 text-green-500 mb-4">
        {icon}
      </div>
      <div className="text-3xl font-bold text-white mb-2">{value}</div>
      <div className="text-sm text-gray-300 mb-2">{label}</div>
      <a 
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors underline"
      >
        {t('crisis.source')}
      </a>
    </motion.div>
  );
}

export default function HomePage() {
  const { t } = useTranslation();

  const stats = [
    {
      value: t('crisis.stats.production.value'),
      label: t('crisis.stats.production.label'),
      icon: <Factory className="h-6 w-6" />,
      source: "https://www.unep.org/plastic-pollution"
    },
    {
      value: t('crisis.stats.recycling.value'),
      label: t('crisis.stats.recycling.label'),
      icon: <Recycle className="h-6 w-6" />,
      source: "https://www.science.org/doi/10.1126/science.1252114"
    },
    {
      value: t('crisis.stats.oceans.value'),
      label: t('crisis.stats.oceans.label'),
      icon: <Waves className="h-6 w-6" />,
      source: "https://www.iucn.org/resources/issues-brief/marine-plastic-pollution"
    },
    {
      value: t('crisis.stats.fish.value'),
      label: t('crisis.stats.fish.label'),
      icon: <Fish className="h-6 w-6" />,
      source: "https://www3.weforum.org/docs/WEF_The_New_Plastics_Economy.pdf"
    },
    {
      value: t('crisis.stats.microplastics.value'),
      label: t('crisis.stats.microplastics.label'),
      icon: <Scale className="h-6 w-6" />,
      source: "https://www.nature.com/articles/s41598-019-44117-2"
    },
    {
      value: t('crisis.stats.bags.value'),
      label: t('crisis.stats.bags.label'),
      icon: <Timer className="h-6 w-6" />,
      source: "https://www.un.org/sustainabledevelopment/blog/2019/06/plastic-bags"
    },
    {
      value: t('crisis.stats.annual.value'),
      label: t('crisis.stats.annual.label'),
      icon: <ShoppingBag className="h-6 w-6" />,
      source: "https://www.worldbank.org/en/news/feature/2019/03/06/convening-for-action-making-the-case-for-zero-plastic-waste"
    },
    {
      value: t('crisis.stats.marine.value'),
      label: t('crisis.stats.marine.label'),
      icon: <Droplets className="h-6 w-6" />,
      source: "https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-pollution"
    },
    {
      value: t('crisis.stats.temperature.value'),
      label: t('crisis.stats.temperature.label'),
      icon: <Thermometer className="h-6 w-6" />,
      source: "https://www.ciel.org/plasticandclimate/"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-120px)] bg-black">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-50"
          >
            <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-1080.mp4" type="video/mp4" />
            <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-720.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8"
            >
              <EditableContent
                id="hero-heading"
                title="Hero Heading"
                className="block text-white text-shadow-lg glow-white"
              >
                Let's Depollute
              </EditableContent>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="block text-3xl md:text-4xl mt-4 text-green-400 glow-green"
              >
                <EditableContent
                  id="hero-subheading-1"
                  title="Hero Subheading 1"
                  className="block"
                >
                  Our Minds.
                </EditableContent>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="block text-4xl md:text-5xl mt-2 text-blue-400 glow-blue"
              >
                <EditableContent
                  id="hero-subheading-2"
                  title="Hero Subheading 2"
                  className="block"
                >
                  Our Bodies.
                </EditableContent>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="block text-5xl md:text-6xl mt-2 text-yellow-400 glow-yellow"
              >
                <EditableContent
                  id="hero-subheading-3"
                  title="Hero Subheading 3"
                  className="block"
                >
                  Our Planet.
                </EditableContent>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
                className="block mt-4 now-text"
              >
                <EditableContent
                  id="hero-call-to-action"
                  title="Hero Call to Action"
                  className="block"
                >
                  NOW!
                </EditableContent>
              </motion.span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                size="lg" 
                className="min-w-[200px] bg-green-600 hover:bg-green-700 text-white"
                onClick={() => window.location.href = '/register'}
              >
                <EditableContent
                  id="hero-button-text"
                  title="Hero Button Text"
                  className="block"
                >
                  Join the Movement
                </EditableContent>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="min-w-[200px] border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-900 transition-all duration-200"
                onClick={() => document.getElementById('learn-more')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <EditableContent
                  id="hero-button-text-2"
                  title="Hero Button Text 2"
                  className="block"
                >
                  Learn More
                </EditableContent>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="numbers-matter" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&q=80"
            alt="Ocean pollution"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-bold text-white mb-2"
            >
              <EditableContent
                id="stats-heading"
                title="Stats Heading"
                className="block"
              >
                The Global Plastic Crisis
              </EditableContent>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl text-white/60 -mb-4"
            >
              <EditableContent
                id="stats-subheading"
                title="Stats Subheading"
                className="block"
              >
                is
              </EditableContent>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
              className="font-black text-[12rem] md:text-[16rem] leading-none tracking-tighter text-white opacity-25"
            >
              <EditableContent
                id="stats-emphasis"
                title="Stats Emphasis"
                className="block"
              >
                BIG
              </EditableContent>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 max-w-2xl mx-auto mb-8"
            >
              <EditableContent
                id="stats-description"
                title="Stats Description"
                className="block"
              >
                Every minute, the equivalent of one garbage truck of plastic is dumped into our oceans. The time for action is NOW.
              </EditableContent>
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-2xl font-bold text-white mb-12 text-center">
              <EditableContent
                id="stats-subheading-2"
                title="Stats Subheading 2"
                className="block"
              >
                The Numbers that Matter
              </EditableContent>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <Stat
                  key={index}
                  value={stat.value}
                  label={stat.label}
                  delay={0.3 + index * 0.1}
                  icon={stat.icon}
                  source={stat.source}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* UN Treaty Section */}
      <section id="un-treaty" className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              <EditableContent
                id="un-treaty-heading"
                title="UN Treaty Heading"
                className="block"
              >
                Historic UN Plastic Treaty 2024
              </EditableContent>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              <EditableContent
                id="un-treaty-description"
                title="UN Treaty Description"
                className="block"
              >
                A landmark agreement to end plastic pollution worldwide
              </EditableContent>
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="prose max-w-none"
            >
              <p className="text-lg text-gray-700">
                <EditableContent
                  id="un-treaty-content"
                  title="UN Treaty Content"
                  className="block"
                >
                  The United Nations Environment Assembly has made history with a legally binding agreement 
                  to address the full lifecycle of plastic, from production to disposal. This groundbreaking 
                  treaty marks a crucial turning point in our fight against plastic pollution.
                </EditableContent>
              </p>
              <h3 className="text-2xl font-bold mt-8 mb-4">
                <EditableContent
                  id="un-treaty-subheading"
                  title="UN Treaty Subheading"
                  className="block"
                >
                  Key Objectives by 2025:
                </EditableContent>
              </h3>
              <ul className="space-y-4">
                {[
                  "Reduce plastic production by 40% globally",
                  "Eliminate single-use plastics in non-essential applications",
                  "Establish mandatory recycling targets for all member states",
                  "Create a global fund for plastic pollution mitigation"
                ].map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full text-white text-center leading-6 mr-3">
                      {index + 1}
                    </span>
                    <EditableContent
                      id={`un-treaty-objective-${index}`}
                      title={`UN Treaty Objective ${index}`}
                      className="block"
                    >
                      {objective}
                    </EditableContent>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-4">
                  <EditableContent
                    id="un-treaty-sources-heading"
                    title="UN Treaty Sources Heading"
                    className="block"
                  >
                    Authoritative Sources
                  </EditableContent>
                </h3>
                <div className="space-y-4">
                  <a
                    href="https://www.unep.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-purple-400 mr-3 text-xl group-hover:animate-pulse">🔸</span>
                      <EditableContent
                        id="un-treaty-source-1"
                        title="UN Treaty Source 1"
                        className="block"
                      >
                        United Nations Environment Programme
                      </EditableContent>
                      <span className="ml-2">🔗</span>
                    </div>
                    <div className="text-purple-300 ml-8">
                      <EditableContent
                        id="un-treaty-source-1-description"
                        title="UN Treaty Source 1 Description"
                        className="block"
                      >
                        Official resolution details and implementation framework
                      </EditableContent>
                    </div>
                  </a>
                  <a
                    href="https://www.science.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-purple-400 mr-3 text-xl group-hover:animate-pulse">🔸</span>
                      <EditableContent
                        id="un-treaty-source-2"
                        title="UN Treaty Source 2"
                        className="block"
                      >
                        Science Journal
                      </EditableContent>
                      <span className="ml-2">🔗</span>
                    </div>
                    <div className="text-purple-300 ml-8">
                      <EditableContent
                        id="un-treaty-source-2-description"
                        title="UN Treaty Source 2 Description"
                        className="block"
                      >
                        Scientific analysis of treaty impacts and implementation challenges
                      </EditableContent>
                    </div>
                  </a>
                  <a
                    href="https://www.who.int"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-purple-400 mr-3 text-xl group-hover:animate-pulse">🔸</span>
                      <EditableContent
                        id="un-treaty-source-3"
                        title="UN Treaty Source 3"
                        className="block"
                      >
                        World Health Organization
                      </EditableContent>
                      <span className="ml-2">🔗</span>
                    </div>
                    <div className="text-purple-300 ml-8">
                      <EditableContent
                        id="un-treaty-source-3-description"
                        title="UN Treaty Source 3 Description"
                        className="block"
                      >
                        Health implications and public health recommendations
                      </EditableContent>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative max-w-3xl mx-auto"
          >
            <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-lg shadow-lg">
              <div className="w-48 h-48 relative flex-shrink-0 overflow-hidden rounded-full border-4 border-green-500">
                <img
                  src="/images/pollution/Inger-Andersen-Executive-Director-UNEP.png"
                  alt="Inger Andersen, Executive Director, UNEP"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-left">
                <p className="text-xl italic text-gray-900 mb-4">
                  <EditableContent
                    id="un-treaty-quote"
                    title="UN Treaty Quote"
                    className="block"
                  >
                    "This agreement is the most significant environmental multilateral deal since the Paris accord. 
                    It is an insurance policy for this generation and future ones, so they may live with plastic 
                    and not be doomed by it."
                  </EditableContent>
                </p>
                <cite className="block text-gray-600 not-italic">
                  <EditableContent
                    id="un-treaty-quote-author"
                    title="UN Treaty Quote Author"
                    className="block"
                  >
                    - Inger Andersen, Executive Director, UNEP
                  </EditableContent>
                </cite>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom Video Section */}
      <section id="act-now" className="bg-gray-900 py-24">
        <div className="max-w-full px-4 sm:px-6 lg:px-8">
          {/* Video Title */}
          <div className="text-center mb-12 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-4">
              <EditableContent
                id="video-title"
                title="Video Title"
                className="block"
              >
                Don't Wait - Act Now!
              </EditableContent>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              <EditableContent
                id="video-description"
                title="Video Description"
                className="block"
              >
                We don't have to wait for the UN to agree on a global Plastic Treaty to start making a difference locally!
                We are many individuals and organizations already profiting from the unique opportunity to depollute the Planet NOW and shape a sustainable Future.✨🌍
              </EditableContent>
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 gap-12">
            {/* Video Container */}
            <div className="w-full mx-auto overflow-hidden shadow-2xl border-4 border-green-500/20">
              <iframe 
                width="100%" 
                height="600px" 
                src="https://www.youtube.com/embed/mPS8IqjXfaA"
                title="Depollute NOW - Make a Difference Today" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full"
              />
            </div>

            {/* Content Sections */}
            <div className="max-w-6xl mx-auto w-full space-y-8">
              {/* Limited Time Opportunity */}
              <div className="bg-gradient-to-br from-green-900/40 to-green-800/20 p-8 rounded-xl border border-green-500/20 transform hover:scale-[1.02] transition-transform">
                <h3 className="text-2xl font-semibold mb-4">
                  <EditableContent
                    id="limited-time-opportunity-heading"
                    title="Limited Time Opportunity Heading"
                    className="block"
                  >
                    🎁 Limited Time Opportunity
                  </EditableContent>
                </h3>
                <div className="space-y-4 text-lg text-gray-300">
                  <p className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">🪙</span>
                    <EditableContent
                      id="limited-time-opportunity-description-1"
                      title="Limited Time Opportunity Description 1"
                      className="block"
                    >
                      Until December 31st 2024, you can still acquire original CSR credits and make a huge difference for yourself AND the planet. 
                      This asset will no longer be available starting January 2025.
                    </EditableContent>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">💎</span>
                    <EditableContent
                      id="limited-time-opportunity-description-2"
                      title="Limited Time Opportunity Description 2"
                      className="block"
                    >
                      Current Bonus: Get up to 200% extra on your Plastic Neutrality Packages.
                      The bonus is decreasing by 5% daily - act now for maximum impact!
                    </EditableContent>
                  </p>
                </div>
              </div>

              {/* Team Meetings */}
              <div className="bg-gradient-to-br from-green-900/40 to-purple-800/20 p-8 rounded-xl border border-purple-500/20">
                <h3 className="text-2xl font-semibold mb-4">
                  <EditableContent
                    id="team-meetings-heading"
                    title="Team Meetings Heading"
                    className="block"
                  >
                    🤝 Join one of our Weekly Team Meetings
                  </EditableContent>
                </h3>
                <div className="grid sm:grid-cols-2 gap-6 text-lg mb-6">
                  <a 
                    href="https://scheduler.zoom.us/depollute-now/depolluons-nous-hebdo" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-purple-900/30 p-6 rounded-lg hover:bg-purple-900/40 transition-colors group"
                  >
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-purple-400 mr-3 text-xl group-hover:animate-pulse">🔸</span>
                      <EditableContent
                        id="team-meetings-description-1"
                        title="Team Meetings Description 1"
                        className="block"
                      >
                        Every Tuesday
                      </EditableContent>
                      <span className="ml-2">🇫🇷</span>
                    </div>
                    <div className="text-purple-300 ml-8">
                      <div className="font-medium">
                        <EditableContent
                          id="team-meetings-description-2"
                          title="Team Meetings Description 2"
                          className="block"
                        >
                          French Session
                        </EditableContent>
                      </div>
                      <div className="text-sm mt-1">
                        <div className="text-yellow-400">
                          <EditableContent
                            id="team-meetings-description-3"
                            title="Team Meetings Description 3"
                            className="block"
                          >
                            Special NYE Schedule:
                          </EditableContent>
                        </div>
                        <div>
                          <EditableContent
                            id="team-meetings-description-4"
                            title="Team Meetings Description 4"
                            className="block"
                          >
                            December 31st: 12:00 CET
                          </EditableContent>
                        </div>
                        <div className="opacity-75">
                          <EditableContent
                            id="team-meetings-description-5"
                            title="Team Meetings Description 5"
                            className="block"
                          >
                            Regular Time: 20:00 CET / 14:00 EST
                          </EditableContent>
                        </div>
                      </div>
                    </div>
                  </a>
                  <a 
                    href="https://scheduler.zoom.us/depollute-now/depollute-now-weekly" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-green-900/30 p-6 rounded-lg hover:bg-purple-900/40 transition-colors group"
                  >
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-purple-400 mr-3 text-xl group-hover:animate-pulse">🔸</span>
                      <EditableContent
                        id="team-meetings-description-6"
                        title="Team Meetings Description 6"
                        className="block"
                      >
                        Every Thursday
                      </EditableContent>
                      <span className="ml-2">🇬🇧</span>
                    </div>
                    <div className="text-purple-300 ml-8">
                      <div className="font-medium">
                        <EditableContent
                          id="team-meetings-description-7"
                          title="Team Meetings Description 7"
                          className="block"
                        >
                          English Session
                        </EditableContent>
                      </div>
                      <div className="text-sm mt-1">
                        <EditableContent
                          id="team-meetings-description-8"
                          title="Team Meetings Description 8"
                          className="block"
                        >
                          20:00 CET / 14:00 EST
                        </EditableContent>
                      </div>
                    </div>
                  </a>
                </div>
                <p className="text-gray-300 text-center">
                  <EditableContent
                    id="team-meetings-description-9"
                    title="Team Meetings Description 9"
                    className="block"
                  >
                    Join us to learn everything about CSR credits, PNPs, and how to take immediate action!
                  </EditableContent>
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white text-lg py-6 px-8 transform hover:scale-105 transition-all duration-200"
                  onClick={() => window.open('https://scheduler.zoom.us/depollute-now/depollute-now-weekly', '_blank')}
                >
                  <EditableContent
                    id="cta-button-text-1"
                    title="CTA Button Text 1"
                    className="block"
                  >
                    Join Next Meeting
                  </EditableContent>
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg py-6 px-8 transform hover:scale-105 transition-all duration-200"
                  onClick={() => window.location.href = '/register'}
                >
                  <EditableContent
                    id="cta-button-text-2"
                    title="CTA Button Text 2"
                    className="block"
                  >
                    Register Now
                  </EditableContent>
                  <ExternalLink className="ml-2 h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-green-900 via-green-800 to-green-900">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          {/* Features Grid */}
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              <EditableContent
                id="cta-section-heading"
                title="CTA Section Heading"
                className="block"
              >
                Transform Your Impact Today
              </EditableContent>
            </h2>
            <p className="text-xl text-green-100 mb-12">
              <EditableContent
                id="cta-section-description"
                title="CTA Section Description"
                className="block"
              >
                Join a movement that combines environmental action with financial growth
              </EditableContent>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Leaf className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  <EditableContent
                    id="cta-section-feature-1-heading"
                    title="CTA Section Feature 1 Heading"
                    className="block"
                  >
                    Environmental Impact
                  </EditableContent>
                </h3>
                <p className="text-green-100">
                  <EditableContent
                    id="cta-section-feature-1-description"
                    title="CTA Section Feature 1 Description"
                    className="block"
                  >
                    Make a real difference in plastic pollution reduction and environmental conservation without having to wait for the UN
                  </EditableContent>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <DollarSign className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  <EditableContent
                    id="cta-section-feature-2-heading"
                    title="CTA Section Feature 2 Heading"
                    className="block"
                  >
                    Financial Growth
                  </EditableContent>
                </h3>
                <p className="text-green-100">
                  <EditableContent
                    id="cta-section-feature-2-description"
                    title="CTA Section Feature 2 Description"
                    className="block"
                  >
                    Benefit from the emerging plastic credit market while making a positive impact on the Planet
                  </EditableContent>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Users className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  <EditableContent
                    id="cta-section-feature-3-heading"
                    title="CTA Section Feature 3 Heading"
                    className="block"
                  >
                    Community Power
                  </EditableContent>
                </h3>
                <p className="text-green-100">
                  <EditableContent
                    id="cta-section-feature-3-description"
                    title="CTA Section Feature 3 Description"
                    className="block"
                  >
                    Connect with an incredible community of Change-Makers committed to positive change around the world
                  </EditableContent>
                </p>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="xlg"
                className="bg-white text-green-800 hover:bg-green-50 px-8 py-6 text-xl font-semibold shadow-xl hover:shadow-green-500/20 w-full sm:w-auto"
                onClick={() => navigate('/register')}
              >
                <EditableContent
                  id="cta-button-text-3"
                  title="CTA Button Text 3"
                  className="block"
                >
                  Join the Movement
                </EditableContent>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}