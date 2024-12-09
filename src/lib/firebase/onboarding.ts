import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './config';

interface OnboardingData {
  currentStep: number;
  profile?: {
    username?: string;
    bio?: string;
    interests?: string[];
    photoURL?: string;
  };
  selectedPackage?: string;
  isCompleted: boolean;
  lastUpdated: Date;
}

export async function getOnboardingProgress(userId: string): Promise<OnboardingData | null> {
  try {
    const onboardingRef = doc(db, 'onboarding', userId);
    const onboardingSnap = await getDoc(onboardingRef);
    
    if (onboardingSnap.exists()) {
      return onboardingSnap.data() as OnboardingData;
    }
    
    // Initialize onboarding data if it doesn't exist
    const initialData: OnboardingData = {
      currentStep: 1,
      isCompleted: false,
      lastUpdated: new Date()
    };
    
    await setDoc(onboardingRef, initialData);
    return initialData;
  } catch (error) {
    console.error('Error getting onboarding progress:', error);
    return null;
  }
}

export async function updateOnboardingProgress(
  userId: string,
  data: Partial<OnboardingData>
): Promise<void> {
  try {
    const onboardingRef = doc(db, 'onboarding', userId);
    await updateDoc(onboardingRef, {
      ...data,
      lastUpdated: new Date()
    });
  } catch (error) {
    console.error('Error updating onboarding progress:', error);
    throw error;
  }
}