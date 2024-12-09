import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CrisisStats } from './crisis-stats';
import { TreatySection } from './treaty-section';

export function Hero() {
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
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-8"
          >
            <span className="block text-white text-shadow-lg glow-white">
              Let's Depollute
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="block text-3xl md:text-4xl mt-4 text-green-400 glow-green"
            >
              Our Minds.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="block text-4xl md:text-5xl mt-2 text-blue-400 glow-blue"
            >
              Our Bodies.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="block text-5xl md:text-6xl mt-2 text-yellow-400 glow-yellow"
            >
              Our Planet.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
              className="block mt-4 now-text"
            >
              NOW!
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="min-w-[200px] bg-green-600 hover:bg-green-700 text-white">
              Join the Movement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="min-w-[200px] border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
      <CrisisStats />
      <TreatySection />
    </>
  );
}