import React from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface Settings {
  maintenanceMode: boolean;
  allowUserRegistration: boolean;
  adminEmails: string[];
}

export function Settings() {
  const [settings, setSettings] = React.useState<Settings>({
    maintenanceMode: false,
    allowUserRegistration: true,
    adminEmails: [],
  });
  const [newAdminEmail, setNewAdminEmail] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  const fetchSettings = React.useCallback(async () => {
    try {
      const settingsDoc = await getDoc(doc(db, 'settings', 'global'));
      if (settingsDoc.exists()) {
        setSettings(settingsDoc.data() as Settings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (updates: Partial<Settings>) => {
    try {
      await updateDoc(doc(db, 'settings', 'global'), updates);
      setSettings(prev => ({ ...prev, ...updates }));
      toast.success('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error('Failed to update settings');
    }
  };

  const addAdminEmail = async () => {
    if (!newAdminEmail) return;
    
    try {
      const updatedEmails = [...settings.adminEmails, newAdminEmail];
      await updateSettings({ adminEmails: updatedEmails });
      setNewAdminEmail('');
    } catch (error) {
      console.error('Error adding admin email:', error);
      toast.error('Failed to add admin email');
    }
  };

  const removeAdminEmail = async (email: string) => {
    try {
      const updatedEmails = settings.adminEmails.filter(e => e !== email);
      await updateSettings({ adminEmails: updatedEmails });
    } catch (error) {
      console.error('Error removing admin email:', error);
      toast.error('Failed to remove admin email');
    }
  };

  if (loading) {
    return <div>Loading settings...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Global Settings</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="maintenance">Maintenance Mode</Label>
              <p className="text-sm text-gray-500">
                Enable to show maintenance page to all non-admin users
              </p>
            </div>
            <Switch
              id="maintenance"
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => 
                updateSettings({ maintenanceMode: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="registration">Allow User Registration</Label>
              <p className="text-sm text-gray-500">
                Enable to allow new users to register
              </p>
            </div>
            <Switch
              id="registration"
              checked={settings.allowUserRegistration}
              onCheckedChange={(checked) => 
                updateSettings({ allowUserRegistration: checked })
              }
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">Admin Emails</h3>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter admin email"
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
            />
            <Button onClick={addAdminEmail}>Add Admin</Button>
          </div>

          <div className="space-y-2">
            {settings.adminEmails.map((email) => (
              <div key={email} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span>{email}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeAdminEmail(email)}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
