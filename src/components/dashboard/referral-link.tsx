'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { createReferralLink, getReferralLink } from '@/lib/firebase/referral';
import { ReferralLink } from '@/types/referral';
import { toast } from 'sonner';

export function ReferralLinkCard() {
  const { user } = useAuth();
  const [referralLink, setReferralLink] = useState<ReferralLink | null>(null);

  useEffect(() => {
    async function loadReferralLink() {
      if (!user?.displayName) return;

      try {
        const username = user.displayName.toLowerCase().replace(/\s+/g, '-');
        let link = await getReferralLink(username);

        if (!link) {
          link = await createReferralLink(user.uid, username);
        }

        setReferralLink(link);
      } catch (error) {
        console.error('Error loading referral link:', error);
        toast.error('Failed to load referral link');
      }
    }

    loadReferralLink();
  }, [user]);

  const copyToClipboard = async () => {
    if (!referralLink) return;

    try {
      await navigator.clipboard.writeText(referralLink.url);
      toast.success('Referral link copied to clipboard');
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  const shareLink = async () => {
    if (!referralLink) return;

    try {
      await navigator.share({
        title: 'Join me on Depollute Now!',
        text: 'Help make our planet cleaner while earning rewards.',
        url: referralLink.url,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  if (!referralLink) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Your Referral Link
      </h2>

      <div className="flex items-center space-x-4">
        <input
          type="text"
          value={referralLink.url}
          readOnly
          className="flex-1 px-4 py-2 border rounded-lg bg-gray-50 text-gray-600"
        />
        <Button variant="outline" onClick={copyToClipboard}>
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
        <Button variant="outline" onClick={shareLink}>
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>{referralLink.clicks} clicks</span>
        <span>{referralLink.conversions} conversions</span>
      </div>
    </motion.div>
  );
}