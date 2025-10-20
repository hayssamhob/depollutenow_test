'use client';

import { Routes, Route, useNavigate } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileSettings } from './profile-settings';
import { AccountSettings } from './account-settings';
import { NotificationSettings } from './notification-settings';
import { PrivacySettings } from './privacy-settings';
import { SecuritySettings } from './security-settings';
import { useEffect } from 'react';

export function SettingsPage() {
  const router = useRouter();

  const handleTabChange = (value: string) => {
    router.push(`/dashboard/settings/${value}`);
  };

  // Set default tab to profile
  useEffect(() => {
    router.push('/dashboard/settings/profile', { replace: true });
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

      <Tabs defaultValue="profile" onValueChange={handleTabChange}>
        <TabsList className="mb-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <Routes>
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="account" element={<AccountSettings />} />
          <Route path="notifications" element={<NotificationSettings />} />
          <Route path="privacy" element={<PrivacySettings />} />
          <Route path="security" element={<SecuritySettings />} />
        </Routes>
      </Tabs>
    </div>
  );
}