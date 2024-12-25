import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/firebase/auth';

function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (!orderId) {
      navigate('/investment/packages');
    }
  }, [orderId, navigate]);

  return (
    <div className="container max-w-2xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-green-100 rounded-full">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Thank you for your purchase!
        </h1>
        
        <p className="text-gray-600 mb-6">
          Your order #{orderId} has been confirmed. You will receive your Gift Code
          via email at {user?.email} within a few minutes.
        </p>

        <div className="bg-blue-50 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-center space-x-2 text-blue-700">
            <Mail className="h-5 w-5" />
            <span>Check your inbox for the Gift Code</span>
          </div>
        </div>

        <div className="space-x-4">
          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard
          </Button>
          <Button
            onClick={() => navigate('/investment/packages')}
          >
            View More Packages
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default PaymentSuccessPage;
