import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export function PresentationSection() {
  // Use the 'hero' namespace to keep hero-related copy consistent
  const { t } = useTranslation('hero');
  return (
    <section id="presentation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('presentationTitle')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('presentationDescription')}
          </p>
        </motion.div>

        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="aspect-w-16 aspect-h-9 w-full">
            <iframe
              src="https://lu.ma/embed-checkout/evt-XXXXXXXXXXXX"
              width="100%"
              height="600"
              frameBorder="0"
              style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem' }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
              title="Depollute Now Presentation Registration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
