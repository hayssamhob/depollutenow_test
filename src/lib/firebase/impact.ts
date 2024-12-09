import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  Timestamp,
  limitToLast,
} from 'firebase/firestore';
import { db } from './config';
import { ImpactMetrics, UserImpact } from '@/types/impact';

export async function getUserImpact(userId: string): Promise<UserImpact | null> {
  try {
    const impactRef = doc(db, 'userImpact', userId);
    const impactDoc = await getDoc(impactRef);
    
    if (impactDoc.exists()) {
      return { id: impactDoc.id, ...impactDoc.data() } as any;
    }
    
    // Initialize impact data if it doesn't exist
    const initialImpact: UserImpact = {
      userId,
      plasticNeutralized: 0,
      treesPlanted: 0,
      co2Reduced: 0,
      communityEngagement: 0,
      financialGrowth: 0,
      lastUpdated: new Date(),
      streak: 0,
      level: 1,
      points: 0,
      badges: []
    };
    
    await setDoc(impactRef, initialImpact);
    return initialImpact;
  } catch (error) {
    console.error('Error getting user impact:', error);
    return null;
  }
}

export async function updateUserImpact(
  userId: string,
  metrics: Partial<ImpactMetrics>
): Promise<void> {
  try {
    const impactRef = doc(db, 'userImpact', userId);
    await updateDoc(impactRef, {
      ...metrics,
      lastUpdated: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating user impact:', error);
    throw error;
  }
}

export async function getImpactHistory(
  userId: string,
  limit = 30
): Promise<UserImpact[]> {
  try {
    const historyRef = collection(db, 'impactHistory');
    const q = query(
      historyRef,
      where('userId', '==', userId),
      orderBy('lastUpdated', 'desc'),
      limitToLast(limit)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
  } catch (error) {
    console.error('Error getting impact history:', error);
    return [];
  }
}

export async function addImpactHistoryEntry(
  userId: string,
  metrics: ImpactMetrics
): Promise<void> {
  try {
    const historyRef = collection(db, 'impactHistory');
    await setDoc(doc(historyRef), {
      userId,
      ...metrics,
      lastUpdated: Timestamp.now()
    });
  } catch (error) {
    console.error('Error adding impact history entry:', error);
    throw error;
  }
}

export async function calculateLevel(points: number): Promise<number> {
  // Simple level calculation: level = floor(sqrt(points/100)) + 1
  return Math.floor(Math.sqrt(points / 100)) + 1;
}

export async function updateBadges(userId: string): Promise<string[]> {
  try {
    const impact = await getUserImpact(userId);
    if (!impact) return [];

    const newBadges: string[] = [];

    // Define badge thresholds
    const badgeRules = [
      {
        id: 'plastic-warrior',
        condition: impact.plasticNeutralized >= 100,
        name: 'Plastic Warrior'
      },
      {
        id: 'tree-guardian',
        condition: impact.treesPlanted >= 10,
        name: 'Tree Guardian'
      },
      {
        id: 'climate-champion',
        condition: impact.co2Reduced >= 1000,
        name: 'Climate Champion'
      },
      {
        id: 'community-leader',
        condition: impact.communityEngagement >= 50,
        name: 'Community Leader'
      }
    ];

    // Check for new badges
    for (const rule of badgeRules) {
      if (rule.condition && !impact.badges.includes(rule.id)) {
        newBadges.push(rule.id);
      }
    }

    // Update user badges if new ones earned
    if (newBadges.length > 0) {
      const impactRef = doc(db, 'userImpact', userId);
      await updateDoc(impactRef, {
        badges: [...impact.badges, ...newBadges]
      });
    }

    return newBadges;
  } catch (error) {
    console.error('Error updating badges:', error);
    return [];
  }
}