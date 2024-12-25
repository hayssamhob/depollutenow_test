import { motion } from 'framer-motion';
import { Globe2, LineChart, Users } from 'lucide-react';

interface StatsSectionProps {
  content: {
    title: string;
    stats: Array<{
      title: string;
      value: string;
      description: string;
    }>;
  };
  onUpdate?: (content: any) => void;
}

const icons = {
  'Global Market Size': Globe2,
  'Growth Rate': LineChart,
  'Market Adoption': Users,
};

export function StatsSection({ content, onUpdate }: StatsSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">
              {content.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.stats.map((stat) => {
                const Icon = icons[stat.title as keyof typeof icons] || Globe2;
                return (
                  <div key={stat.title} className="p-6 bg-gray-50 rounded-lg">
                    <div className="text-green-600 mb-4">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{stat.title}</h3>
                    <p className="text-gray-600">{stat.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
