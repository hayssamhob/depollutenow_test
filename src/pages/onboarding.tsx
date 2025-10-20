'use client';

import { useState, useEffect } from 'react';
import { Navigate } from 'next/navigation';
import { OnboardingLayout } from '@/components/onboarding/onboarding-layout';
import { WelcomeStep } from '@/components/onboarding/steps/welcome';
import { ProfileStep } from '@/components/onboarding/steps/profile';
import { useAuth } from '@/components/auth/auth-provider';
import { getOnboardingProgress, updateOnboardingProgress } from '@/lib/firebase/onboarding';
import { toast } from 'sonner';

const TOTAL_STEPS = 3;

export function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [onboardingData, setOnboardingData] = useState<any>(null);
  const { user } = useAuth();

  useEffect(() => {
    async function loadOnboardingProgress() {
      if (!user) return;
      
      try {
        const progress = await getOnboardingProgress(user.uid);
        if (progress) {
          setCurrentStep(progress.currentStep);
          setOnboardingData(progress);
        }
      } catch (error) {
        console.error('Error loading onboarding progress:', error);
        toast.error('Failed to load your progress');
      } finally {
        setLoading(false);
      }
    }

    loadOnboardingProgress();
  }, [user]);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const handleNext = async () => {
    const nextStep = Math.min(currentStep + 1, TOTAL_STEPS);
    setCurrentStep(nextStep);
    
    if (user) {
      try {
        await updateOnboardingProgress(user.uid, {
          currentStep: nextStep,
          isCompleted: nextStep === TOTAL_STEPS
        });
      } catch (error) {
        console.error('Error saving progress:', error);
        toast.error('Failed to save your progress');
      }
    }
  };

  const handleBack = async () => {
    const prevStep = Math.max(currentStep - 1, 1);
    setCurrentStep(prevStep);
    
    if (user) {
      try {
        await updateOnboardingProgress(user.uid, {
          currentStep: prevStep
        });
      } catch (error) {
        console.error('Error saving progress:', error);
        toast.error('Failed to save your progress');
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <WelcomeStep
            onNext={handleNext}
            userName={user.displayName || 'there'}
          />
        );
      case 2:
        return (
          <ProfileStep
            onNext={handleNext}
            initialData={onboardingData?.profile}
          />
        );
      default:
        return null;
    }
  };

  return (
    <OnboardingLayout
      step={currentStep}
      totalSteps={TOTAL_STEPS}
      onBack={currentStep > 1 ? handleBack : undefined}
    >
      {renderStep()}
    </OnboardingLayout>
  );
}