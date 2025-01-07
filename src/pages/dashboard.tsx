import { useAuth } from '@/components/auth/auth-provider';
import { useUser } from '@/lib/context/user-context';
import { Button } from '@/components/ui/button';
import { Edit, Settings, Share2, Users, FileText, Globe, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

export default function DashboardPage() {
  const { user } = useAuth();
  const { isAdmin } = useUser();

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              {user?.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || 'Profile'} 
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || '?')}&size=64`;
                  }}
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white">
                  <span className="text-2xl font-semibold">
                    {getInitials(user?.displayName)}
                  </span>
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user?.displayName}</h1>
                <p className="text-gray-500">{user?.email}</p>
              </div>
              <Link to="/settings/profile" className="ml-auto">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Landing Page Card */}
          <Link to="/landing-page-editor" className="block">
            <Card className="h-full hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">My Landing Page</h2>
                  <Edit className="h-4 w-4 text-gray-500" />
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
              </CardContent>
            </Card>
          </Link>

          {/* Community Card */}
          <Link to="/community" className="block">
            <Card className="h-full hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Community</h2>
                  <Users className="h-4 w-4 text-gray-500" />
                </div>
                <p className="text-gray-500 text-sm">
                  Connect with other environmentally conscious individuals.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Settings Card */}
          <Link to="/settings" className="block">
            <Card className="h-full hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
                  <Settings className="h-4 w-4 text-gray-500" />
                </div>
                <p className="text-gray-500 text-sm">
                  Configure your account preferences and notifications.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Admin Section */}
          {isAdmin && (
            <>
              <Link to="/admin/cms" className="block">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">CMS Management</h2>
                      <FileText className="h-4 w-4 text-gray-500" />
                    </div>
                    <p className="text-gray-500 text-sm">
                      Manage website content, pages, and sections.
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/admin/pages" className="block">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">Page Builder</h2>
                      <Layout className="h-4 w-4 text-gray-500" />
                    </div>
                    <p className="text-gray-500 text-sm">
                      Create and customize website pages.
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/admin/domains" className="block">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">Domain Settings</h2>
                      <Globe className="h-4 w-4 text-gray-500" />
                    </div>
                    <p className="text-gray-500 text-sm">
                      Manage domains and SSL certificates.
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}