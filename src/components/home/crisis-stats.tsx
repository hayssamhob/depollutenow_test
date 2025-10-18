import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { EditableTranslation } from '@/components/i18n/EditableTranslation';
import { 
  Factory,
  Recycle,
  Waves,
  Fish,
  Scale,
  Timer,
  ShoppingBag,
  Droplets,
  Thermometer
} from 'lucide-react';

interface StatProps {
  value: string;
  label: string;
  delay: number;
  icon: React.ReactNode;
  source: string;
}

function Stat({ value, label, delay, icon, source }: StatProps) {
  const { t } = useTranslation('crisis');
  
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
        className="text-xs text-gray-400 hover:text-white transition-colors"
      >
        {t('source')}
      </a>
    </motion.div>
  );
}

export function CrisisStats() {
  const { t } = useTranslation('crisis');

  const stats = [
    {
      value: t('stats.production.value'),
      label: t('stats.production.label'),
      icon: <Factory className="h-6 w-6" />,
      source: "https://www.unep.org/plastic-pollution"
    },
    {
      value: t('stats.recycling.value'),
      label: t('stats.recycling.label'),
      icon: <Recycle className="h-6 w-6" />,
      source: "https://www.science.org/doi/10.1126/science.1252114"
    },
    {
      value: t('stats.oceans.value'),
      label: t('stats.oceans.label'),
      icon: <Waves className="h-6 w-6" />,
      source: "https://www.iucn.org/resources/issues-brief/marine-plastic-pollution"
    },
    {
      value: t('stats.fish.value'),
      label: t('stats.fish.label'),
      icon: <Fish className="h-6 w-6" />,
      source: "https://www3.weforum.org/docs/WEF_The_New_Plastics_Economy.pdf"
    },
    {
      value: t('stats.microplastics.value'),
      label: t('stats.microplastics.label'),
      icon: <Scale className="h-6 w-6" />,
      source: "https://www.nature.com/articles/s41598-019-44117-2"
    },
    {
      value: t('stats.bags.value'),
      label: t('stats.bags.label'),
      icon: <Timer className="h-6 w-6" />,
      source: "https://www.un.org/sustainabledevelopment/blog/2019/06/plastic-bags"
    },
    {
      value: t('stats.annual.value'),
      label: t('stats.annual.label'),
      icon: <ShoppingBag className="h-6 w-6" />,
      source: "https://www.worldbank.org/en/news/feature/2019/03/06/convening-for-action-making-the-case-for-zero-plastic-waste"
    },
    {
      value: t('stats.marine.value'),
      label: t('stats.marine.label'),
      icon: <Droplets className="h-6 w-6" />,
      source: "https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-pollution"
    },
    {
      value: t('stats.temperature.value'),
      label: t('stats.temperature.label'),
      icon: <Thermometer className="h-6 w-6" />,
      source: "https://www.ciel.org/plasticandclimate/"
    }
  ];

  return (
    <section id="crisis-section" className="relative py-24 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&q=80"
          alt="Ocean pollution"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-white mb-2"
          >
            <EditableTranslation translationKey="title" namespace="crisis">
              {t('title')}
            </EditableTranslation>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl text-white/60 -mb-4"
          >
            <EditableTranslation translationKey="is" namespace="crisis">
              {t('is')}
            </EditableTranslation>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="font-black text-[8rem] md:text-[12rem] leading-none tracking-tighter text-white opacity-10"
          >
            <EditableTranslation translationKey="big" namespace="crisis">
              {t('big')}
            </EditableTranslation>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 max-w-2xl mx-auto mb-8"
            dangerouslySetInnerHTML={{ __html: t('description') }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-white mb-12 text-center">
            {t('numbersTitle')}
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
  );
}