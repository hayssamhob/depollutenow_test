import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ImpactMetrics, UserImpact } from '@/types/impact';

interface ImpactState {
  metrics: ImpactMetrics;
  history: UserImpact[];
  updateMetrics: (newMetrics: Partial<ImpactMetrics>) => void;
  addHistoryEntry: (entry: UserImpact) => void;
  resetMetrics: () => void;
}

const initialMetrics: ImpactMetrics = {
  plasticNeutralized: 0,
  treesPlanted: 0,
  co2Reduced: 0,
  communityEngagement: 0,
  financialGrowth: 0,
};

export const useImpactStore = create<ImpactState>()(
  persist(
    (set) => ({
      metrics: initialMetrics,
      history: [],
      updateMetrics: (newMetrics) =>
        set((state) => ({
          metrics: {
            ...state.metrics,
            ...newMetrics,
          },
        })),
      addHistoryEntry: (entry) =>
        set((state) => ({
          history: [...state.history, entry],
        })),
      resetMetrics: () => set({ metrics: initialMetrics, history: [] }),
    }),
    {
      name: 'impact-storage',
    }
  )
);