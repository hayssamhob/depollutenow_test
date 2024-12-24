import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Bell, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { signOut } from '@/lib/firebase/auth';
import { toast } from 'sonner';
import { BonusBanner } from '@/components/shared/bonus-banner';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  const displayName = user?.displayName 
    ? user.displayName.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')
    : '';

  const navigation = [
    { name: 'The Problem', href: '/' },
    { name: 'The Opportunity', href: '/opportunity' },
    { name: 'Plastic Neutrality', href: '/pnp/packages' },
    { name: 'CSR Credits', href: '/about/csr-credits' },
    { name: 'YouTube', href: '/youtube' },
    { name: 'Weekly Meetings', href: '/meetings' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Urgent Banner */}
      <BonusBanner />

      {/* Banner */}
      <div className="h-10 bg-gradient-to-r from-purple-600 to-purple-400 text-white">
        <div className="h-full flex items-center justify-center text-sm px-4">
          <span>
            Limited Time Offer - Week 4: Get 235-210% CSR Bonus • TODAY'S BONUS: 225% • TOMORROW: 220% • Ends December 31st
          </span>
          <button className="ml-2 px-2 py-0.5 bg-white/20 rounded text-xs hover:bg-white/30">
            Click for details
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="h-20 bg-white border-b border-gray-200">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex-shrink-0">
            <img
              src="/images/depollute-logo-512.png"
              alt="Depollute Now"
              className="h-16 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium ${
                  location.pathname === item.href
                    ? 'text-green-600 border-b-2 border-green-600'
                    : 'text-gray-900 hover:text-green-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 focus:outline-none"
                >
                  <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center">
                    <span className="text-white font-medium">
                      {displayName ? displayName.charAt(0) : 'U'}
                    </span>
                  </div>
                </button>
                {/* User menu dropdown */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <div className="flex items-center">
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign out
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/get-started"
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}