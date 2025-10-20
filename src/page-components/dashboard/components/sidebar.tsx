'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DashboardSidebar() {
  const pathname = usePathname();
  const currentPath = pathname;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Home, path: '/dashboard' },
    { id: 'community', label: 'Community', icon: Users, path: '/dashboard/community' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <aside className="w-64 bg-white shadow-sm min-h-screen pt-16">
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {menuItems.map(({ id, label, icon: Icon, path }) => (
            <li key={id}>
              <Link
                href={path}
                className={cn(
                  'w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-md',
                  currentPath === path
                    ? 'bg-green-50 text-green-600'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}