import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function TreatySection() {
  const { t } = useTranslation();

  const objs: any = t('treaty.objectives.list', { returnObjects: true })

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose max-w-none"
          >
            <p className="text-lg text-gray-700">{t('treaty.description')}</p>
            <h3 className="text-2xl font-bold mt-8 mb-4">{t('treaty.objectives.title')}</h3>
            <ul className="space-y-2">
              {objs.map((objective: string, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-6 h-6 bg-green-500 rounded-full text-white text-center leading-6 mr-3 flex-shrink-0">
                    {index + 1}
                  </span>
                  {objective}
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
              <h3 className="text-xl font-bold mb-4">{t('treaty.sources.title')}</h3>
              <div className="space-y-4">
                <a
                  href="https://www.unep.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {t('treaty.sources.unep.title')}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {t('treaty.sources.unep.description')}
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.science.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {t('treaty.sources.science.title')}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {t('treaty.sources.science.description')}
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.who.int"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {t('treaty.sources.who.title')}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {t('treaty.sources.who.description')}
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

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
      </div>
    </section>
  );
}