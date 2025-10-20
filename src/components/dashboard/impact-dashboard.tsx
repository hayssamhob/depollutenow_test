'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useImpactStore } from '@/lib/store/impact';
import { formatCurrency } from '@/lib/utils';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export function ImpactDashboard() {
  const { metrics, history } = useImpactStore();

  const chartData = {
    labels: history.map((entry) => 
      new Date(entry.lastUpdated).toLocaleDateString()
    ),
    datasets: [
      {
        label: 'Financial Growth (EUR)',
        data: history.map((entry) => entry.financialGrowth),
        borderColor: 'rgb(34, 197, 94)',
        tension: 0.4,
      },
      {
        label: 'Plastic Neutralized (kg)',
        data: history.map((entry) => entry.plasticNeutralized),
        borderColor: 'rgb(59, 130, 246)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Financial Impact
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {formatCurrency(metrics.financialGrowth)}
          </p>
          <p className="text-sm text-gray-500 mt-1">Total earnings</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Environmental Impact
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            {metrics.plasticNeutralized.toLocaleString()}kg
          </p>
          <p className="text-sm text-gray-500 mt-1">Plastic neutralized</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Community Impact
          </h3>
          <p className="text-3xl font-bold text-purple-600">
            {metrics.communityEngagement}
          </p>
          <p className="text-sm text-gray-500 mt-1">Activities completed</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Growth Overview
        </h3>
        <div className="h-[300px]">
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'top' as const,
                },
              },
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}