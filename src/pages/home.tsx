import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Recycle, Users, DollarSign, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

// Use direct path to logo in public directory
const logoPath = '/images/depollute-logo-512.png';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-50"
            poster="https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80"
          >
            <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-1080.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black bg-opacity-60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <img
              src={logoPath}
              alt="Depollute Now Logo"
              className="mx-auto h-32 w-32 md:h-40 md:w-40 rounded-full shadow-xl border-4 border-white/20"
              onError={(e) => {
                console.error('Failed to load logo from path:', logoPath);
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200/10B981/FFFFFF?text=DN';
              }}
            />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-8"
          >
            <span className="block text-white text-shadow-lg glow-white">
              {t('hero.title')}
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="block text-3xl md:text-4xl mt-4 text-green-400 glow-green"
            >
              {t('hero.minds')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="block text-4xl md:text-5xl mt-2 text-blue-400 glow-blue"
            >
              {t('hero.bodies')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="block text-5xl md:text-6xl mt-2 text-yellow-400 glow-yellow"
            >
              {t('hero.planet')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
              className="block mt-4 now-text"
            >
              {t('hero.now')}
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="min-w-[200px] bg-green-600 hover:bg-green-700 text-white"
              onClick={() => window.location.href = '/auth?mode=register'}
            >
              {t('hero.joinMovement')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="min-w-[200px] border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-900"
              onClick={() => document.getElementById('learn-more')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('hero.learnMore')}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="learn-more" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">
              Transform Your Impact
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Join a movement that combines environmental action with financial growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Environmental Impact</h3>
              <p className="text-gray-600">
                Make a real difference in plastic pollution reduction and environmental conservation
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Financial Growth</h3>
              <p className="text-gray-600">
                Benefit from the emerging plastic credit market while making a positive impact
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Power</h3>
              <p className="text-gray-600">
                Connect with like-minded individuals committed to positive change
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section id="presentation" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('presentation.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('presentation.description')}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden mb-12"
          >
            <div className="p-2 flex justify-center">
              <iframe
                src="https://luma.com/embed/calendar/cal-Lvm6i0MtX7U73m1/events?lt=light"
                width="600"
                height="450"
                frameBorder={0}
                style={{ border: '1px solid #bfcbda88', borderRadius: '4px' }}
                allowFullScreen
                aria-hidden="false"
                tabIndex={0}
                title="Depollute Now Event Calendar"
                className="w-full max-w-4xl mx-auto"
              />
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
              <a
                href="https://luma.com/depollutenow"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                {t('presentation.viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* WhatsApp CTA Section - Enhanced Visibility */}
          <div className="w-full py-12 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-2xl p-8 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-green-100 rounded-full -mr-20 -mt-20 opacity-30"></div>
                <div className="relative z-10">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white border-4 border-green-100 mb-6 shadow-md">
                      <MessageCircle className="h-12 w-12 text-green-600" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                      {t('events.whatsapp.title')}
                    </h3>
                    <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                      {t('events.whatsapp.subtitle')}
                    </p>
                    <Button
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 text-white text-lg px-10 py-7 rounded-full inline-flex items-center shadow-lg hover:shadow-xl transform transition-all hover:-translate-y-1 hover:scale-105"
                      onClick={() => window.open('https://wa.me/212605625519?text=Hi%20Depollute%20Now!%20I%20am%20interested%20and%20would%20love%20to%20chat%20about%20the%20project.', '_blank')}
                    >
                      <MessageCircle className="mr-3 h-6 w-6" />
                      <span className="text-lg font-semibold">{t('events.whatsapp.button')}</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Want to host your own event?
            </h3>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-green-600 text-green-600 hover:bg-green-50 text-lg px-8 py-6 rounded-full transition-all duration-300 hover:shadow-md"
              onClick={() => window.open('mailto:events@depollutenow.org?subject=Event Hosting Inquiry')}
            >
              Get in touch with our team
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            Ready to Make a Difference?
          </h2>
          <Button 
            size="lg"
            className="bg-white text-green-600 hover:bg-gray-100"
            onClick={() => window.location.href = '/auth?mode=register'}
          >
            Join the Movement
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}