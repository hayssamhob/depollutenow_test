'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X, Bell, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/auth-provider';
import { signOut } from '@/lib/firebase/auth';
import { toast } from 'sonner';

export function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      router.push('/');
      toast.success(t('auth.success.logout'));
    } catch (error) {
      toast.error(t('auth.error.logout'));
    }
  };

  const displayName = user?.displayName 
    ? user.displayName.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')
    : '';

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <img 
                src="https://www.hayssamhoballah.com/depollute/depollute-logo.png"
                alt="Depollute Now Logo" 
                className="h-16 w-auto"
              />
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                href="/about"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                {t('nav.about')}
              </Link>
              <Link
                href="/investment/packages"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                {t('nav.packages')}
              </Link>
              <Link
                href="/community"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                {t('nav.community')}
              </Link>
              <Link
                href="/resources"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-green-600"
              >
                {t('nav.resources')}
              </Link>
            </div>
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
                          href="/dashboard"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          role="menuitem"
                          onClick={() => setShowUserMenu(false)}
                        >
                          {t('nav.dashboard')}
                        </Link>
                        <Link
                          href="/dashboard/settings"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          role="menuitem"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Settings className="h-4 w-4 inline-block mr-2" />
                          {t('nav.settings')}
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          role="menuitem"
                        >
                          <LogOut className="h-4 w-4 inline-block mr-2" />
                          {t('nav.signOut')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="ghost" className="text-gray-900 hover:text-green-600">
                    {t('nav.signIn')}
                  </Button>
                </Link>
                <Link href="/auth?mode=register">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    {t('nav.getStarted')}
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
              href="/about"
              className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
            >
              {t('nav.about')}
            </Link>
            <Link
              href="/investment/packages"
              className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
            >
              {t('nav.packages')}
            </Link>
            <Link
              href="/community"
              className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
            >
              {t('nav.community')}
            </Link>
            <Link
              href="/resources"
              className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
            >
              {t('nav.resources')}
            </Link>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            {user ? (
              <div className="space-y-1">
                <Link
                  href="/dashboard"
                  className="block pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
                >
                  {t('nav.dashboard')}
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
                >
                  {t('nav.signOut')}
                </button>
              </div>
            ) : (
              <div className="space-y-1 px-3">
                <Link href="/auth">
                  <Button variant="ghost" className="w-full justify-center text-gray-900">
                    {t('nav.signIn')}
                  </Button>
                </Link>
                <Link href="/auth?mode=register">
                  <Button className="w-full justify-center bg-green-600 hover:bg-green-700 text-white">
                    {t('nav.getStarted')}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}