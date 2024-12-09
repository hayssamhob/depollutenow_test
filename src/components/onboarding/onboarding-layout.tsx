import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OnboardingLayoutProps {
  children: ReactNode;
  step: number;
  totalSteps: number;
  onBack?: () => void;
}

export function OnboardingLayout({ children, step, totalSteps, onBack }: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="mb-8">
            {step > 1 && onBack && (
              <Button
                variant="ghost"
                className="mb-4 text-gray-600 hover:text-gray-900"
                onClick={onBack}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <div className="relative">
              <div className="overflow-hidden h-2 flex rounded bg-gray-200">
                <motion.div
                  className="bg-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / totalSteps) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="mt-2 text-sm text-gray-500 text-right">
                Step {step} of {totalSteps}
              </div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}