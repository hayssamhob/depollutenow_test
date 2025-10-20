'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface ForumPost {
  id: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  likes: number;
  comments: number;
  createdAt: Date;
  tags: string[];
}

interface ForumPostProps {
  post: ForumPost;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
}

export function ForumPost({ post, onLike, onComment, onShare }: ForumPostProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(post.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 font-medium">
                {post.author.name.charAt(0)}
              </span>
            </div>
          )}
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">
              {post.author.name}
            </p>
            <p className="text-sm text-gray-500">
              {formatDate(post.createdAt)}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>

      <p className="text-gray-600 mb-4">{post.content}</p>

      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-6 text-gray-500">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 hover:text-green-600 ${
            isLiked ? 'text-green-600' : ''
          }`}
        >
          <Heart className="h-5 w-5" />
          <span>{post.likes}</span>
        </button>
        <button
          onClick={() => onComment(post.id)}
          className="flex items-center gap-2 hover:text-green-600"
        >
          <MessageCircle className="h-5 w-5" />
          <span>{post.comments}</span>
        </button>
        <button
          onClick={() => onShare(post.id)}
          className="flex items-center gap-2 hover:text-green-600"
        >
          <Share2 className="h-5 w-5" />
          <span>Share</span>
        </button>
      </div>
    </motion.div>
  );
}