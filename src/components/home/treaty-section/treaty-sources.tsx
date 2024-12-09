import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SourceLinkProps {
  href: string;
  titleKey: string;
  descriptionKey: string;
}

function SourceLink({ href, titleKey, descriptionKey }: SourceLinkProps) {
  const { t } = useTranslation();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900">{t(titleKey)}</h4>
          <p className="text-sm text-gray-500">{t(descriptionKey)}</p>
        </div>
        <ExternalLink className="h-5 w-5 text-gray-400" />
      </div>
    </a>
  );
}

export function TreatySources() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4">{t('treaty.sources.title')}</h3>
        <div className="space-y-4">
          <SourceLink
            href="https://www.unep.org"
            titleKey="treaty.sources.unep.title"
            descriptionKey="treaty.sources.unep.description"
          />
          <SourceLink
            href="https://www.science.org"
            titleKey="treaty.sources.science.title"
            descriptionKey="treaty.sources.science.description"
          />
          <SourceLink
            href="https://www.who.int"
            titleKey="treaty.sources.who.title"
            descriptionKey="treaty.sources.who.description"
          />
        </div>
      </div>
    </motion.div>
  );
}