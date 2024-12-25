import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { useAuth } from '../auth/auth-provider';
import { signOut } from '../../lib/firebase/auth';
import { toast } from 'sonner';

export function Navbar() {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on an auth page
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const navigation = [
    { name: 'The Problem', href: '/' },
    { name: 'The Opportunity', href: '/opportunity' },
    { 
      name: 'Go Plastic Neutral!', 
      href: '/pnp/packages',
      className: 'bg-green-50 text-green-700 rounded-full px-4 py-2 flex items-center gap-2 hover:bg-green-100',
      icon: <ShoppingCart className="w-4 h-4" />
    },
    { name: 'CSR Original', href: '/csr-original' },
    { name: 'YouTube', href: '/youtube' },
    { name: 'Weekly Meetings', href: '/meetings' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  return (
    <nav 
      className={`fixed top-5 left-0 right-0 z-40 transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between max-w-[1920px] 2xl:px-8">
        {isAuthPage ? (
          // Show only home button on auth pages
          <div className="w-full flex justify-start">
            <Link 
              to="/" 
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-green-500/20"
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Return Home</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Logo */}
            <div className="flex-1 flex justify-start lg:justify-center lg:max-w-[200px] lg:mr-8">
              <Link to="/" className="flex items-center">
                <img src="/images/depollute-logo-512.png" alt="DepolluteNow" className="h-16 w-auto" />
              </Link>
            </div>

            <div className="flex items-center space-x-8">
              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-sm font-medium transition-colors ${
                      item.className || (
                        location.pathname === item.href
                          ? 'text-green-600'
                          : 'text-gray-600 hover:text-green-600'
                      )
                    }`}
                  >
                    {item.icon && item.icon}
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Auth Buttons or User Menu */}
              {user ? (
                <div className="relative">
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    className="text-gray-600 hover:text-green-600"
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login">
                    <Button variant="ghost" className="text-gray-600 hover:text-green-600">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-green-600 hover:bg-gray-100"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === item.href
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}