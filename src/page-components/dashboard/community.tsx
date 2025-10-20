'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export function CommunityFeed() {
  const [posts] = useState<Post[]>([
    {
      id: '1',
      author: {
        name: 'Jane Smith',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
      },
      content: 'Just started my zero-waste journey! Any tips from the community?',
      likes: 24,
      comments: 8,
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      author: {
        name: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      },
      content: 'Check out this amazing beach cleanup initiative in our local community! 🌊♻️',
      likes: 45,
      comments: 12,
      timestamp: '4 hours ago',
    },
  ]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <textarea
          placeholder="Share your thoughts..."
          className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          rows={3}
        />
        <div className="mt-4 flex justify-end">
          <Button>Post</Button>
        </div>
      </div>

      {posts.map((post) => (
        <div key={post.id} className="bg-white shadow-sm rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h3 className="font-medium text-gray-900">{post.author.name}</h3>
              <p className="text-sm text-gray-500">{post.timestamp}</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">{post.content}</p>
          <div className="flex items-center space-x-4 text-gray-500">
            <button className="flex items-center space-x-1 hover:text-green-600">
              <Heart className="h-5 w-5" />
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-green-600">
              <MessageCircle className="h-5 w-5" />
              <span>{post.comments}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-green-600">
              <Share2 className="h-5 w-5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}