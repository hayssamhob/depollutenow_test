import { Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { signOut } from '../../lib/firebase/auth';
import { useAuth } from '../auth/auth-provider';
import { DropdownMenu } from '../navigation/dropdown-menu';
import { MenuItem } from '../types/navigation';
import { Button } from '../ui/button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAuthPage = location.pathname.includes('/auth/');
  const { user } = useAuth();

  const navigation: MenuItem[] = [
    { 
      name: 'The Problem', 
      href: '/',
      subItems: [
        { name: 'Global Impact', href: '/#global-impact', sectionId: 'global-impact' },
        { name: 'Ocean Crisis', href: '/#ocean-crisis', sectionId: 'ocean-crisis' },
        { name: 'Economic Effects', href: '/#economic-effects', sectionId: 'economic-effects' }
      ]
    },
    { 
      name: 'The Opportunity', 
      href: '/opportunity',
      subItems: [
        { name: 'Corsair x Amplivo', href: '/opportunity#revolution', sectionId: 'corsairxamplivo' },
        { name: 'Corsair x Shell', href: '/opportunity#partners', sectionId: 'corsair-shell' },
        { name: 'Plastic Credits', href: '/opportunity#plasticcredit', sectionId: 'plastic-credit-market' }
      ]
    },
    { 
      name: 'The Original CSR Token', 
      href: '/csr-original',
      subItems: [
        { name: 'Token Economics', href: '/csr-original#economics', sectionId: 'economics' },
        { name: 'Use Cases', href: '/csr-original#use-cases', sectionId: 'use-cases' },
        { name: 'Roadmap', href: '/csr-original#roadmap', sectionId: 'roadmap' }
      ]
    },
    { 
      name: 'Go Plastic Neutral!', 
      href: '/pnp/packages',
      isSpecial: true
    },
    { name: 'The Weekly Meetings', href: '/meetings' },
    { name: 'The YouTube Channel', href: '/youtube' },
    { name: 'The Newsletter', href: '/newsletter' }
  ];

  const getMenuPosition = (itemName: string) => {
    const positions: { [key: string]: string } = {
      'The Problem': 'translate-y-1',
      'The Opportunity': 'translate-y-3',
      'The Original CSR Token': 'translate-y-3.5',
      'The Weekly Meetings': 'translate-y-3.5',
      'The YouTube Channel': 'translate-y-3',
      'The Newsletter': 'translate-y-1'
    };
    return positions[itemName] || '';
  };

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
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  return (
    <nav 
      className={`fixed pb-6 top-5 left-0 right-0 z-40 transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="container mx-auto px-4 h-20 -mb-5 flex items-center justify-between max-w-[1920px] 2xl:px-8">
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
            <div className="flex-1 flex justify-start lg:justify-center lg:max-w-[240px] lg:mr-8">
              <Link to="/" className="flex items-center">
                <img 
                  src="/images/depollute-logo-512.png" 
                  alt="DepolluteNow Logo" 
                  className="h-28 w-auto"
                  style={{ 
                    filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                    transform: 'translateY(15px)'
                  }}
                />
              </Link>
            </div>

            <div className="flex items-center justify-center flex-1 h-16">
              {navigation.map((item) => (
                item.isSpecial ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex flex-col items-center justify-center px-4 py-2 hover:scale-105 transition-transform -translate-y-0"
                  >
                    <div className="relative flex items-center justify-center group">
                      <div className="relative">
                        <img 
                          src="/images/Logo-CSR-Plastic-Credit.png"
                          alt="CSR Logo"
                          className="w-28 h-24 transition-transform duration-300 group-hover:scale-105"
                          style={{
                            filter: `
                              brightness(1) 
                              contrast(1.2)
                              drop-shadow(0 0 10px rgba(202,78,162,0.3))
                              drop-shadow(0 0 20px rgba(0,0,255,0.3))
                              drop-shadow(0 0 30px rgba(202,78,162,0.2))
                            `,
                            transform: 'translateY(8px)',
                            animation: 'glowEdges 4s ease-in-out infinite'
                          }}
                        />
                        <style>
                          {`
                            @keyframes glowEdges {
                              0% {
                                filter: 
                                  brightness(1) 
                                  contrast(1.2)
                                  drop-shadow(0 0 10px rgba(202,78,162,0.3))
                                  drop-shadow(0 0 20px rgba(0,0,255,0.3))
                                  drop-shadow(0 0 30px rgba(202,78,162,0.2));
                              }
                              50% {
                                filter: 
                                  brightness(1.1) 
                                  contrast(1.2)
                                  drop-shadow(0 0 15px rgba(202,78,162,0.4))
                                  drop-shadow(0 0 25px rgba(0,0,255,0.4))
                                  drop-shadow(0 0 35px rgba(202,78,162,0.3));
                              }
                              100% {
                                filter: 
                                  brightness(1) 
                                  contrast(1.2)
                                  drop-shadow(0 0 10px rgba(202,78,162,0.3))
                                  drop-shadow(0 0 20px rgba(0,0,255,0.3))
                                  drop-shadow(0 0 30px rgba(202,78,162,0.2));
                              }
                            }
                            @keyframes pulseText {
                              0% { transform: scale(1); }
                              50% { transform: scale(1.05); }
                              100% { transform: scale(1); }
                            }
                          `}
                        </style>
                        <div 
                          className="absolute bottom-0 left-0 right-0 h-full transition-opacity duration-300 group-hover:opacity-90"
                          style={{
                            background: 'linear-gradient(to bottom, rgba(202,78,162,0.95) 20%, rgba(202,78,162,0.75) 60%, rgba(202,78,162,0) 80%)',
                            opacity: 1
                          }}
                        />
                      </div>
                      <div className="absolute flex items-center justify-center">
                        <div className="flex flex-col items-center leading-[0.7] -space-y-1">
                          <span className="text-base text-white block transform-gpu transition-all duration-300 group-hover:scale-110" style={{ 
                            textShadow: `
                              -1px -1px 0 rgba(202,78,162,0.5),
                              1px -1px 0 rgba(202,78,162,0.5),
                              -1px 1px 0 rgba(202,78,162,0.5),
                              1px 1px 0 rgba(202,78,162,0.5),
                              0 0 8px rgba(202,78,162,0.8)
                            `,
                            animation: 'pulseText 4s ease-in-out infinite'
                          }}>
                            Go
                          </span>
                          <span className="text-base font-bold text-white block -mt-[4px] transform-gpu transition-all duration-300 group-hover:scale-110" style={{ 
                            textShadow: `
                              -1px -1px 0 rgba(202,78,162,0.5),
                              1px -1px 0 rgba(202,78,162,0.5),
                              -1px 1px 0 rgba(202,78,162,0.5),
                              1px 1px 0 rgba(202,78,162,0.5),
                              0 0 8px rgba(202,78,162,0.8)
                            `,
                            animation: 'pulseText 4s ease-in-out infinite',
                            filter: 'contrast(1.2)',
                            animationDelay: '0.1s'
                          }}>
                            Plastic
                          </span>
                          <span className="text-lg font-bold text-white block -mt-[4px] transform-gpu transition-all duration-300 group-hover:scale-110" style={{ 
                            textShadow: `
                              -1px -1px 0 rgba(202,78,162,0.5),
                              1px -1px 0 rgba(202,78,162,0.5),
                              -1px 1px 0 rgba(202,78,162,0.5),
                              1px 1px 0 rgba(202,78,162,0.5),
                              0 0 8px rgba(202,78,162,0.8)
                            `,
                            animation: 'pulseText 4s ease-in-out infinite',
                            filter: 'contrast(1.2)',
                            animationDelay: '0.2s'
                          }}>
                            Neutral
                          </span>
                      
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <DropdownMenu
                    key={item.name}
                    item={item}
                    isActive={location.pathname === item.href}
                  />
                )
              ))}
            </div>

            {/* Auth Buttons or User Menu */}
            {user ? (
              <div className="flex items-center space-x-4">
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