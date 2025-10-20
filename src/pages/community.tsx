'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ForumPost } from '@/components/community/forum-post';
import { PartnerCard } from '@/components/community/partner-card';
import { Button } from '@/components/ui/button';
import { Users, Building2, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const SAMPLE_POSTS = [
  {
    id: '1',
    author: {
      id: 'user1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    content: 'Just completed my first beach cleanup! Found over 50kg of plastic waste. Every small action counts! 🌊♻️',
    likes: 24,
    comments: 8,
    createdAt: new Date('2024-02-20T10:00:00'),
    tags: ['BeachCleanup', 'PlasticFree', 'OceanConservation']
  },
  {
    id: '2',
    author: {
      id: 'user2',
      name: 'Michael Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
    },
    content: 'Excited to share that our local community has pledged to go plastic-free by 2025! Join us in this initiative! 🌱',
    likes: 42,
    comments: 15,
    createdAt: new Date('2024-02-19T15:30:00'),
    tags: ['PlasticFree', 'CommunityAction', 'Sustainability']
  }
];

const PARTNERS = [
  {
    id: '1',
    name: 'OceanClean Technologies',
    logo: 'https://www.hayssamhoballah.com/depollute/partner1-logo.png',
    description: 'Developing innovative solutions for ocean plastic removal',
    impactMetrics: [
      { label: 'Plastic Removed', value: '500K kg' },
      { label: 'Ocean Area Cleaned', value: '250 km²' }
    ],
    website: 'https://example.com/oceanclean'
  },
  {
    id: '2',
    name: 'Green Future Initiative',
    logo: 'https://www.hayssamhoballah.com/depollute/partner2-logo.png',
    description: 'Empowering communities for sustainable development',
    impactMetrics: [
      { label: 'Trees Planted', value: '1M+' },
      { label: 'Communities Helped', value: '500+' }
    ],
    website: 'https://example.com/greenfuture'
  }
];

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'forum' | 'partners'>('forum');

  const handleLike = (postId: string) => {
    toast.success('Post liked!');
  };

  const handleComment = (postId: string) => {
    toast.info('Comments coming soon!');
  };

  const handleShare = (postId: string) => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900">Community</h1>
        <p className="mt-2 text-gray-600">
          Connect with fellow environmental enthusiasts and our partner organizations
        </p>
      </motion.div>

      <div className="flex space-x-4 mb-8">
        <Button
          variant={activeTab === 'forum' ? 'primary' : 'outline'}
          onClick={() => setActiveTab('forum')}
        >
          <MessageCircle className="h-5 w-5 mr-2" />
          Discussion Forum
        </Button>
        <Button
          variant={activeTab === 'partners' ? 'primary' : 'outline'}
          onClick={() => setActiveTab('partners')}
        >
          <Building2 className="h-5 w-5 mr-2" />
          Partners
        </Button>
      </div>

      {activeTab === 'forum' ? (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <textarea
              placeholder="Share your thoughts or initiatives..."
              className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={3}
            />
            <div className="mt-4 flex justify-end">
              <Button>
                <MessageCircle className="h-4 w-4 mr-2" />
                Post
              </Button>
            </div>
          </div>

          {SAMPLE_POSTS.map((post) => (
            <ForumPost
              key={post.id}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PARTNERS.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      )}
    </div>
  );
}