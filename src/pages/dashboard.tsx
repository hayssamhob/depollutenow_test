import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Edit, Settings, Share2, Users } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt={user.displayName || 'Profile'} 
                className="w-16 h-16 rounded-full"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-2xl text-gray-500">
                  {user?.displayName?.charAt(0) || '?'}
                </span>
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user?.displayName}</h1>
              <p className="text-gray-500">{user?.email}</p>
            </div>
            <Button variant="outline" className="ml-auto">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow-sm rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">My Landing Page</h2>
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Views</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Interactions</span>
                <span className="font-medium">0</span>
              </div>
              <Button className="w-full" variant="outline">
                <Share2 className="h-4 w-4 mr-2" />
                Share Page
              </Button>
            </div>
          </div>

          <div className="bg-white shadow-sm rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Community</h2>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>
            <p className="text-gray-500 text-sm">
              Connect with other environmentally conscious individuals.
            </p>
          </div>

          <div className="bg-white shadow-sm rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Manage
              </Button>
            </div>
            <p className="text-gray-500 text-sm">
              Configure your account preferences and notifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}