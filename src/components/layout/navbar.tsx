import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Bell, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { signOut } from '@/lib/firebase/auth';
import { toast } from 'sonner';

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
    { name: 'About', href: '/about' },
    { name: 'PNP Packages', href: '/investment/packages' },
    { name: 'CSR Credits', href: '/about/csr-credits' },
    { name: 'The Opportunity', href: '/opportunity' },
  ];

  return (
    <>
      {/* Urgent Banner */}
      <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white fixed w-full z-50">
        <div className="container mx-auto px-4 py-2 max-w-[1920px] 2xl:px-8">
          <Link to="/investment/packages" className="block hover:opacity-90 transition-opacity">
            <div className="flex items-center justify-center gap-2">
              <span className="animate-pulse inline-block h-2 w-2 rounded-full bg-white"></span>
              <p className="text-sm font-medium md:text-base">
                Limited Time Offer - Week 4: Get 235-210% CSR Bonus • TODAY'S BONUS: 230% - TOMORROW: 225%
              </p>
              <span className="text-xs bg-white/20 rounded px-2 py-0.5 ml-2">Click for details</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white shadow-sm fixed w-full z-50 top-[4vh]">
        <div className="max-w-[90vw] mx-auto px-[1.5vw] dpi-scale">
          <div className="flex justify-between h-[6vh]">
            <div className="flex flex-shrink-0 items-center">
              <div className="relative">
                <Link to="/" className="block">
                  <img
                    src="/images/depollute-logo-512.png"
                    alt="Depollute Now"
                    className="h-[4vh] w-auto"
                  />
                </Link>
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/about"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                About
              </Link>
              <Link
                to="/investment/packages"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                PNP Packages
              </Link>
              <Link
                to="/about/csr-credits"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                CSR Credits
              </Link>
              <Link
                to="/opportunity"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                The Opportunity
              </Link>
            </div>

            <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
                  </Button>

                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center space-x-2"
                      onClick={() => setShowUserMenu(!showUserMenu)}
                    >
                      {user.photoURL ? (
                        <img 
                          src={user.photoURL}
                          alt={displayName}
                          className="h-8 w-8 rounded-full"
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {displayName.charAt(0)}
                          </span>
                        </div>
                      )}
                      <span className="text-gray-900">{displayName}</span>
                    </Button>

                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                        <div className="py-1" role="menu">
                          <Link
                            to="/dashboard"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            role="menuitem"
                            onClick={() => setShowUserMenu(false)}
                          >
                            Dashboard
                          </Link>
                          <Link
                            to="/dashboard/settings"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            role="menuitem"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <Settings className="h-4 w-4 inline-block mr-2" />
                            Settings
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            role="menuitem"
                          >
                            <LogOut className="h-4 w-4 inline-block mr-2" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <Link to="/auth">
                    <Button variant="ghost" className="text-gray-900 hover:text-green-600">
                      Login
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register">
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>

            <div className="flex items-center sm:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="sm:hidden">
            <div className="pt-2 pb-3 space-y-1">
              <Link
                to="/about"
                className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
              >
                About
              </Link>
              <Link
                to="/investment/packages"
                className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
              >
                PNP Packages
              </Link>
              <Link
                to="/about/csr-credits"
                className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
              >
                CSR Credits
              </Link>
              <Link
                to="/opportunity"
                className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
              >
                The Opportunity
              </Link>
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200">
              {user ? (
                <div className="space-y-1">
                  <Link
                    to="/dashboard"
                    className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="space-y-1 px-3">
                  <Link to="/auth">
                    <Button variant="ghost" className="w-full justify-center text-gray-900">
                      Login
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register">
                    <Button className="w-full justify-center bg-green-600 hover:bg-green-700 text-white">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}