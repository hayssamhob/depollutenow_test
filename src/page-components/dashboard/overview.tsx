import Link from 'next/navigation';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Edit, Share2, Users } from 'lucide-react';

export function Overview() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="bg-white shadow-sm rounded-lg p-6">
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
            <h1 className="text-2xl font-bold text-gray-900">
              {user?.displayName?.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')}
            </h1>
            <p className="text-gray-500">{user?.email}</p>
          </div>
          <Link href="/dashboard/settings/profile" className="ml-auto">
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-sm rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">My Landing Page</h2>
            <Link href="/dashboard/landing">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </Link>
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
            <Link href="/dashboard/community">
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                View All
              </Button>
            </Link>
          </div>
          <p className="text-gray-600">
            Connect with other environmentally conscious individuals.
          </p>
        </div>

        <div className="bg-white shadow-sm rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Onboarding Progress</h2>
          </div>
          <div className="space-y-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }} />
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Profile Completion</span>
              <span>60%</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <span className="w-4 h-4 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-2">✓</span>
                Create Account
              </li>
              <li className="flex items-center">
                <span className="w-4 h-4 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-2">✓</span>
                Set Up Profile
              </li>
              <li className="flex items-center">
                <span className="w-4 h-4 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mr-2">·</span>
                Complete Bio
              </li>
              <li className="flex items-center">
                <span className="w-4 h-4 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mr-2">·</span>
                Join Community
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}