import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CrisisStats } from "./crisis-stats";
import { TreatySection } from "./treaty-section";
import { WeAreSolutionSection } from "./we-are-solution";
import { useTranslation } from "react-i18next";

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
              {t('title')}
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="block text-3xl md:text-4xl mt-4 text-green-400 glow-green"
            >
              {t('minds')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="block text-4xl md:text-5xl mt-2 text-blue-400 glow-blue"
            >
              {t('bodies')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="block text-5xl md:text-6xl mt-2 text-yellow-400 glow-yellow"
            >
              {t('planet')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
              className="block mt-4 now-text leading-none tracking-tight whitespace-nowrap text-[clamp(5rem,10vw,11rem)] md:text-[clamp(7rem,12vw,13rem)]"
            >
              {t('now')}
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
              {t('presentationTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('presentationDescription')}
            </p>
          </div>

          <div className="flex justify-center">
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
