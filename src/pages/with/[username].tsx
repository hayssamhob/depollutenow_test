import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getReferralLink, trackReferralClick } from '@/lib/firebase/referral';
import { ReferralLink } from '@/types/referral';
import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Users, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

function ReferralPage() {
  const { username } = useParams();
  const navigate = useNavigate();
  const [referralLink, setReferralLink] = useState<ReferralLink | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReferralLink() {
      if (!username) {
        setLoading(false);
        return;
      }
      
      try {
        const link = await getReferralLink(username);
        if (link) {
          setReferralLink(link);
          await trackReferralClick(link.id);
        }
      } catch (error) {
        console.error('Error loading referral link:', error);
        toast.error('Failed to load referral data');
      } finally {
        setLoading(false);
      }
    }

    loadReferralLink();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!referralLink) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600 mb-8">This referral link is not valid.</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Join {referralLink.username} in Making a Difference
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Together, we can create a cleaner, more sustainable future. Join our movement to combat plastic pollution while building financial freedom.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Environmental Impact</h3>
              <p className="text-gray-600">
                Help remove tons of plastic waste from the environment
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Financial Growth</h3>
              <p className="text-gray-600">
                Benefit from the emerging plastic credit market
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Join Our Community</h3>
              <p className="text-gray-600">
                Connect with others passionate about positive change
              </p>
            </motion.div>
          </div>

          <div className="space-y-4">
            <Button
              size="lg"
              onClick={() => navigate('/auth?mode=register&ref=' + referralLink.username)}
              className="w-full sm:w-auto"
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <a
                href="/auth"
                className="text-green-600 hover:text-green-700 font-medium"
              >
                Sign in
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ReferralPage;