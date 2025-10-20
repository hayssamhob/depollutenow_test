import { ImpactDashboard } from '@/components/dashboard/impact-dashboard';
import { motion } from 'framer-motion';

export function ImpactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900">Your Impact</h1>
        <p className="mt-2 text-gray-600">
          Track your environmental and financial impact in real-time
        </p>
      </motion.div>

      <ImpactDashboard />
    </div>
  );
}