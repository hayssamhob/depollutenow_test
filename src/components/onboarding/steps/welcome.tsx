import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeStepProps {
  onNext: () => void;
  userName: string;
}

export function WelcomeStep({ onNext, userName }: WelcomeStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Welcome, {userName}!
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Let's get you started on your journey to make a positive impact on our planet.
      </p>
      
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">What's next?</h3>
          <ul className="text-left space-y-4">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-500 rounded-full flex items-center justify-center mr-3">1</span>
              <span>Complete your profile</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-500 rounded-full flex items-center justify-center mr-3">2</span>
              <span>Choose your impact package</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-500 rounded-full flex items-center justify-center mr-3">3</span>
              <span>Start sharing and earning</span>
            </li>
          </ul>
        </div>

        <Button onClick={onNext} className="w-full">
          Let's Begin
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}