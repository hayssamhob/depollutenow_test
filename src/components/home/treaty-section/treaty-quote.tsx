import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function TreatyQuote() {
  const { t } = useTranslation();

  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative max-w-3xl mx-auto text-center"
    >
      <p className="text-xl italic text-gray-900 mb-4">
        {t('treaty.quote.text')}
      </p>
      <cite className="block text-gray-600">
        {t('treaty.quote.author')}
      </cite>
    </motion.blockquote>
  );
}