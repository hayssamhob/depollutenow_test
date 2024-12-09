import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import {
  getUserImpact,
  updateUserImpact,
  getImpactHistory,
  addImpactHistoryEntry,
} from '@/lib/firebase/impact';
import { ImpactMetrics, UserImpact } from '@/types/impact';
import { toast } from 'sonner';

export function useImpact() {
  const { user } = useAuth();
  const [impact, setImpact] = useState<UserImpact | null>(null);
  const [history, setHistory] = useState<UserImpact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadImpactData() {
      if (!user) return;

      try {
        const [userImpact, impactHistory] = await Promise.all([
          getUserImpact(user.uid),
          getImpactHistory(user.uid)
        ]);

        setImpact(userImpact);
        setHistory(impactHistory);
      } catch (error) {
        console.error('Error loading impact data:', error);
        toast.error('Failed to load impact data');
      } finally {
        setLoading(false);
      }
    }

    loadImpactData();
  }, [user]);

  const updateImpact = async (metrics: Partial<ImpactMetrics>) => {
    if (!user || !impact) return;

    try {
      await updateUserImpact(user.uid, metrics);
      
      // Update local state
      const updatedImpact = {
        ...impact,
        ...metrics,
        lastUpdated: new Date()
      };
      setImpact(updatedImpact);

      // Add history entry
      await addImpactHistoryEntry(user.uid, updatedImpact);
      
      // Update history state
      const updatedHistory = [updatedImpact, ...history];
      setHistory(updatedHistory);

      toast.success('Impact updated successfully');
    } catch (error) {
      console.error('Error updating impact:', error);
      toast.error('Failed to update impact');
    }
  };

  return {
    impact,
    history,
    loading,
    updateImpact
  };
}