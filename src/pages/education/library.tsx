'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LibraryCard } from '@/components/education/library-card';
import { motion } from 'framer-motion';

const RESOURCES = [
  {
    id: '1',
    title: 'Understanding Plastic Pollution',
    description: 'A comprehensive guide to plastic pollution and its effects on our environment.',
    type: 'article',
    duration: 15,
    thumbnail: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f',
    url: 'https://example.com/article1',
  },
  {
    id: '2',
    title: 'Ocean Cleanup Technologies',
    description: 'Explore innovative technologies being used to clean our oceans.',
    type: 'video',
    duration: 20,
    thumbnail: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f',
    url: 'https://example.com/video1',
  },
  // Add more resources as needed
];

export function EducationalLibrary() {
  const [filter, setFilter] = useState('all');

  const filteredResources = RESOURCES.filter(
    (resource) => filter === 'all' || resource.type === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900">Educational Library</h1>
        <p className="mt-2 text-gray-600">
          Explore our curated collection of environmental resources
        </p>
      </motion.div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setFilter('all')}>
            All Resources
          </TabsTrigger>
          <TabsTrigger value="article" onClick={() => setFilter('article')}>
            Articles
          </TabsTrigger>
          <TabsTrigger value="video" onClick={() => setFilter('video')}>
            Videos
          </TabsTrigger>
          <TabsTrigger value="infographic" onClick={() => setFilter('infographic')}>
            Infographics
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource: any) => (
          <LibraryCard key={resource.id} item={resource} />
        ))}
      </div>
    </div>
  );
}