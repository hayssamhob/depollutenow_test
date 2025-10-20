'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function SecuritySettings() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handlePasswordChange = () => {
    // Implement password change logic
    toast.info('Password change functionality will be implemented soon');
  };

  const handleTwoFactorToggle = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    toast.success(`Two-factor authentication ${!twoFactorEnabled ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Security Settings</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-900">Change Password</h3>
            <p className="text-sm text-gray-500 mt-1">
              Update your password to maintain account security
            </p>
            <Button
              onClick={handlePasswordChange}
              variant="outline"
              className="mt-4"
            >
              Change Password
            </Button>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Add an extra layer of security to your account
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={handleTwoFactorToggle}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900">Login History</h3>
            <p className="text-sm text-gray-500 mt-1">
              Recent login activity on your account
            </p>
            <div className="mt-4 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <div>
                  <p className="font-medium text-gray-900">Chrome on Windows</p>
                  <p className="text-gray-500">Los Angeles, USA</p>
                </div>
                <p className="text-gray-500">2 hours ago</p>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div>
                  <p className="font-medium text-gray-900">Safari on iPhone</p>
                  <p className="text-gray-500">Los Angeles, USA</p>
                </div>
                <p className="text-gray-500">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}