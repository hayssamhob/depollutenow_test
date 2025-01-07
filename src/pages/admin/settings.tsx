import React from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { toast } from 'sonner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface AdminSettings {
  adminUsernames: string[];
  maintenanceMode: boolean;
  allowRegistration: boolean;
}

export default function AdminSettings() {
  const [settings, setSettings] = React.useState<AdminSettings>({
    adminUsernames: ['hayssam', 'matthieu'],
    maintenanceMode: false,
    allowRegistration: true,
  });
  const [newAdmin, setNewAdmin] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const settingsDoc = await getDoc(doc(db, 'settings', 'admin'));
      if (settingsDoc.exists()) {
        setSettings(settingsDoc.data() as AdminSettings);
      } else {
        // Initialize settings if they don't exist
        await updateDoc(doc(db, 'settings', 'admin'), settings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('Failed to fetch admin settings');
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async (updates: Partial<AdminSettings>) => {
    try {
      await updateDoc(doc(db, 'settings', 'admin'), updates);
      setSettings(prev => ({ ...prev, ...updates }));
      toast.success('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error('Failed to update settings');
    }
  };

  const addAdmin = async () => {
    if (!newAdmin) return;
    
    try {
      const updatedAdmins = [...settings.adminUsernames, newAdmin];
      await saveSettings({ adminUsernames: updatedAdmins });
      setNewAdmin('');
    } catch (error) {
      console.error('Error adding admin:', error);
      toast.error('Failed to add admin');
    }
  };

  const removeAdmin = async (username: string) => {
    try {
      const updatedAdmins = settings.adminUsernames.filter(admin => admin !== username);
      await saveSettings({ adminUsernames: updatedAdmins });
    } catch (error) {
      console.error('Error removing admin:', error);
      toast.error('Failed to remove admin');
    }
  };

  if (loading) {
    return <div>Loading settings...</div>;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Admin Users</CardTitle>
          <CardDescription>Manage users with administrative access</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {settings.adminUsernames.map(admin => (
                <Badge key={admin} variant="secondary" className="text-sm py-1 px-2">
                  {admin}
                  <button
                    onClick={() => removeAdmin(admin)}
                    className="ml-2 hover:text-red-500"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add new admin username"
                value={newAdmin}
                onChange={e => setNewAdmin(e.target.value)}
              />
              <Button onClick={addAdmin}>Add Admin</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>Configure global system settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Maintenance Mode</h3>
                <p className="text-sm text-gray-500">
                  Enable to restrict access to admins only
                </p>
              </div>
              <Button
                variant={settings.maintenanceMode ? 'default' : 'outline'}
                onClick={() => saveSettings({ maintenanceMode: !settings.maintenanceMode })}
              >
                {settings.maintenanceMode ? 'Enabled' : 'Disabled'}
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">User Registration</h3>
                <p className="text-sm text-gray-500">
                  Allow new users to register
                </p>
              </div>
              <Button
                variant={settings.allowRegistration ? 'default' : 'outline'}
                onClick={() => saveSettings({ allowRegistration: !settings.allowRegistration })}
              >
                {settings.allowRegistration ? 'Enabled' : 'Disabled'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
