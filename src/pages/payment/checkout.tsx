import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/lib/firebase/auth';
import { Button } from '@/components/ui/button';
import { Package } from '@/types/impact';
import { formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Mail, Loader2 } from 'lucide-react';
import { PACKAGES } from '@/pages/investment/packages';
import { ExtendedUser } from '@/types/user';
import { PayPalCheckoutButton } from '@/components/payment/paypal-checkout-button';

// Composant Loader avec backdrop
function LoaderOverlay() {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-lg flex items-center gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
        <span className="text-gray-900">Redirecting...</span>
      </div>
    </div>
  );
}

export function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [package_, setPackage] = useState<Package | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Calculate fees - 10% by default unless hasLowFees is explicitly set to false
  const baseFees = (user as ExtendedUser)?.userData?.hasLowFees === false ? 0.15 : 0.10;
  const feesAmount = package_ ? package_.price * baseFees : 0;
  const total = package_ ? package_.price + feesAmount : 0;
  const feeType = baseFees === 0.15 ? 'std' : 'rdc';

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
    if (!package_ || !user?.email) return;
    
    setLoading(true);
    try {
      // Déterminer quel prix utiliser en fonction des frais de l'utilisateur
      const hasLowFees = (user as ExtendedUser)?.userData?.hasLowFees !== false;
      const priceId = hasLowFees ? package_.stripePriceIds.reduced : package_.stripePriceIds.standard;

      const response = await fetch(`${import.meta.env.VITE_WORKER_URL}/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          customerEmail: user.email,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create checkout session');
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error('Payment failed:', error);
      // TODO: Afficher une notification d'erreur à l'utilisateur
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
                Ready to Make an Impact? 🌱
              </h2>
              <p className="text-gray-600">
                Almost there! Your exclusive Gift Code will be emailed to you within minutes after payment. 
                Get ready to join our community and start your environmental journey right away!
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

        {/* Payment Methods */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 space-y-8">
          <h3 className="text-lg font-semibold text-gray-900">Payment Method</h3>
          
          {/* PayPal Checkout Button */}
          <div className="w-full max-w-md mx-auto">
            <PayPalCheckoutButton
              amount={total}
              productId={package_.id}
              feeType={feeType}
              accountEmail={user?.email || ''}
              onSuccess={(orderId) => {
                setIsRedirecting(true);
                // Forcer la navigation après un court délai
                setTimeout(() => {
                  window.location.href = `/payment/success?orderId=${orderId}`;
                }, 10);
              }}
              onError={(error) => {
                console.error('PayPal payment failed:', error);
                // TODO: Afficher une notification d'erreur à l'utilisateur
              }}
            />
          </div>
        </div>
      </motion.div>
      {isRedirecting && <LoaderOverlay />}
    </div>
  );
}
