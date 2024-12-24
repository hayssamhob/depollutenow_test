import { Link, useLocation } from 'react-router-dom';
import { Home, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DashboardSidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Home, path: '/dashboard' },
    { id: 'community', label: 'Community', icon: Users, path: '/dashboard/community' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <aside className="w-48 low-res:w-36 bg-white shadow-sm h-[calc(100vh-4rem)] low-res:h-auto pt-4 low-res:pt-1">
      <nav className="px-1 low-res:px-0">
        <ul className="space-y-0.5 low-res:space-y-0">
          {menuItems.map(({ id, label, icon: Icon, path }) => (
            <li key={id}>
              <Link
                to={path}
                className={cn(
                  'w-full flex items-center space-x-1.5 low-res:space-x-1 px-2 low-res:px-1.5 py-1 low-res:py-0.5 text-xs low-res:text-[0.5rem] rounded',
                  currentPath === path
                    ? 'bg-green-50 text-green-600'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
              >
                <Icon className="h-3 w-3 low-res:h-2 low-res:w-2" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}