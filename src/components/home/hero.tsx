import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CrisisStats } from "./crisis-stats";
import { TreatySection } from "./treaty-section";
import { WeAreSolutionSection } from "./we-are-solution";
import { useTranslation } from "react-i18next";
import { EditableTranslation } from "@/components/i18n/EditableTranslation";

export function Hero() {
  // Use the 'hero' namespace so keys resolve from that bundle (Sanity-backed)
  const { t } = useTranslation('hero');
  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-black">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-50"
            poster="https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80"
          >
            <source
              src="https://www.hayssamhoballah.com/depollute/plastic-wave-1080.mp4"
              type="video/mp4"
            />
            <source
              src="https://www.hayssamhoballah.com/depollute/plastic-wave-720.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black bg-opacity-60" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <img
              src="/images/depollute-logo-512.png"
              alt="Depollute Now Logo"
              className="mx-auto h-48 w-48 md:h-64 md:w-64"
              onError={(e) => {
                console.error("Failed to load logo");
                (e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/200/10B981/FFFFFF?text=DN";
              }}
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-8"
          >
            <span className="block text-white text-shadow-lg glow-white">
              <EditableTranslation translationKey="title" namespace="hero">
                {t('title')}
              </EditableTranslation>
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="block text-3xl md:text-4xl mt-4 text-green-400 glow-green"
            >
              <EditableTranslation translationKey="minds" namespace="hero">
                {t('minds')}
              </EditableTranslation>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="block text-4xl md:text-5xl mt-2 text-blue-400 glow-blue"
            >
              <EditableTranslation translationKey="bodies" namespace="hero">
                {t('bodies')}
              </EditableTranslation>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="block text-5xl md:text-6xl mt-2 text-yellow-400 glow-yellow"
            >
              <EditableTranslation translationKey="planet" namespace="hero">
                {t('planet')}
              </EditableTranslation>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
              className="block mt-4 now-text leading-none tracking-tight whitespace-nowrap text-[clamp(5rem,10vw,11rem)] md:text-[clamp(7rem,12vw,13rem)]"
            >
              <EditableTranslation translationKey="now" namespace="hero">
                {t('now')}
              </EditableTranslation>
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#presentation" className="inline-block">
              <Button
                size="lg"
                className="min-w-[200px] bg-green-600 hover:bg-green-700 text-white"
              >
                {t('joinMovement')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#crisis-section" className="inline-block">
              <Button
                variant="outline"
                size="lg"
                className="min-w-[200px] border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-900 transition-all duration-200"
              >
                {t('learnMore')}
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
      <div id="presentation" className="py-16 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <EditableTranslation translationKey="presentationTitle" namespace="hero">
                {t('presentationTitle')}
              </EditableTranslation>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              <EditableTranslation translationKey="presentationDescription" namespace="hero">
                {t('presentationDescription')}
              </EditableTranslation>
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <iframe
              src="https://luma.com/embed/calendar/cal-Lvm6i0MtX7U73m1/events?lt=light"
              width="100%"
              height="600"
              frameBorder="0"
              style={{
                border: "1px solid #bfcbda88",
                borderRadius: "4px",
                maxWidth: "1000px",
              }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
              title="Depollute Now Presentation Calendar"
              className="w-full max-w-4xl mx-auto"
            />
          </div>

          {/* WhatsApp CTA Section - Compact Horizontal */}
          <div className="w-full py-8 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-6 shadow-md">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 bg-white p-3 rounded-full border-2 border-green-100 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-green-600">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{t('whatsapp.title')}</h3>
                      <p className="text-gray-700">{t('whatsapp.description')}</p>
                    </div>
                  </div>
                  <a 
                    href="https://wa.me/212605625519?text=Hi%20Depollute%20Now!%20I%20am%20interested%20and%20would%20love%20to%20chat%20about%20the%20project." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="whitespace-nowrap inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:shadow transform transition-all hover:-translate-y-0.5"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-5 w-5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                    {t('whatsapp.button')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CrisisStats />
      <TreatySection />
      {/* Divider between Treaty and Manifesto */}
      <div aria-hidden className="relative h-16">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        <div className="absolute left-1/2 -translate-x-1/2 top-2 h-10 w-[70%] max-w-4xl rounded-full bg-emerald-200/30 blur-2xl" />
      </div>
      <WeAreSolutionSection />
    </>
  );
}
