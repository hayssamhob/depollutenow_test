'use client';

import { Hero } from '@/components/home/hero';
import { Navbar } from '@/components/layout/navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
    </div>
  );
}
