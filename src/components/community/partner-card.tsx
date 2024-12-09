import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Partner {
  id: string;
  name: string;
  logo: string;
  description: string;
  impactMetrics: {
    label: string;
    value: string;
  }[];
  website: string;
}

interface PartnerCardProps {
  partner: Partner;
}

export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <img
          src={partner.logo}
          alt={partner.name}
          className="h-12 object-contain"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(partner.website, '_blank')}
        >
          <span>Visit Website</span>
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {partner.name}
      </h3>
      <p className="text-gray-600 mb-6">{partner.description}</p>

      <div className="grid grid-cols-2 gap-4">
        {partner.impactMetrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <p className="text-2xl font-bold text-green-600">{metric.value}</p>
            <p className="text-sm text-gray-500">{metric.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}