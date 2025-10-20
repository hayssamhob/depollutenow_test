import { Routes, Route } from 'next/navigation';
import { DashboardHeader } from './components/header';
import { DashboardSidebar } from './components/sidebar';
import { SettingsPage } from './settings';
import { CommunityFeed } from './community';
import { Overview } from './overview';
import { LandingPageEditor } from '@/page-components/landing-page-editor';

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <div className="flex pt-16">
        <DashboardSidebar />
        <main className="flex-1 p-8">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="community" element={<CommunityFeed />} />
            <Route path="settings/*" element={<SettingsPage />} />
            <Route path="landing" element={<LandingPageEditor />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}