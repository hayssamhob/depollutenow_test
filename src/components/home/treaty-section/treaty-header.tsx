import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function TreatyHeader() {
  const { t } = useTranslation();

  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-gray-900 mb-4"
      >
        {t('treaty.title')}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-xl text-gray-600 max-w-3xl mx-auto"
      >
        {t('treaty.subtitle')}
      </motion.p>
    </div>
  );
}