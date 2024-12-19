import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/lib/firebase/auth';
import { Button } from '@/components/ui/button';
import { Package } from '@/types/impact';
import { formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { PACKAGES } from '@/pages/investment/packages';
import { ExtendedUser } from '@/types/user';

export function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [package_, setPackage] = useState<Package | null>(null);

  // Calculate fees - default to higher fees if hasLowFees is not set
  const baseFees = (user as ExtendedUser)?.userData?.hasLowFees === true ? 0.10 : 0.15;
  const feesAmount = package_ ? package_.price * baseFees : 0;
  const total = package_ ? package_.price + feesAmount : 0;

  useEffect(() => {
    const packageId = searchParams.get('package');
    if (!packageId) {
      navigate('/investment/packages');
      return;
    }

    const selectedPackage = PACKAGES.find(p => p.id === packageId);
    if (!selectedPackage) {
      navigate('/investment/packages');
      return;
    }

    setPackage(selectedPackage);
  }, [searchParams, navigate]);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // TODO: Implement Stripe payment
      // For now, just redirect to success page
      navigate('/payment/success?orderId=123');
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!package_) return null;

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Information Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-start space-x-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Your Gift Code is on its way!
              </h2>
              <p className="text-gray-600">
                After completing your payment, you will automatically receive your Gift Code
                via email within a few minutes. This code can be used to activate your
                selected package and start making an impact right away.
              </p>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Package ({package_.name})</span>
              <span className="font-medium">{formatCurrency(package_.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">
                Processing fees ({(baseFees * 100).toFixed(0)}%)
              </span>
              <span className="font-medium">{formatCurrency(feesAmount)}</span>
            </div>
            <div className="h-px bg-gray-200 my-2" />
            <div className="flex justify-between">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-lg font-semibold">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Payment Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handlePayment}
            disabled={loading}
            className="w-full max-w-md"
          >
            {loading ? 'Processing...' : `Pay ${formatCurrency(total)}`}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
