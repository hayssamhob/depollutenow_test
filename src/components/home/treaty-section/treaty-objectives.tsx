import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function TreatyObjectives() {
  const { t } = useTranslation();
  const objectives = t('treaty.objectives.list', { returnObjects: true }) as string[];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="prose max-w-none"
    >
      <p className="text-lg text-gray-700">{t('treaty.description')}</p>
      <h3 className="text-2xl font-bold mt-8 mb-4">{t('treaty.objectives.title')}</h3>
      <ul className="space-y-2">
        {Array.isArray(objectives) ? objectives.map((objective: string, index: number) => (
          <li key={index} className="flex items-start">
            <span className="inline-block w-6 h-6 bg-green-500 rounded-full text-white text-center leading-6 mr-3 flex-shrink-0">
              {index + 1}
            </span>
            {objective}
          </li>
        )) : null}
      </ul>
    </motion.div>
  );
}