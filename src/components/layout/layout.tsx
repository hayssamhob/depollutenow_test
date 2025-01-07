import { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './navbar';
import Footer from './footer';
import { BonusBanner } from '../shared/bonus-banner';
import { CMSToggle } from '../cms/cms-toggle';
import { CMSProvider } from '@/contexts/cms-context';
import { CMSSidebar } from '../cms/cms-sidebar';
import { useCMS } from '@/contexts/cms-context';

interface LayoutProps {
  children: React.ReactNode;
}

function LayoutContent({ children }: LayoutProps) {
  const { isEditMode } = useCMS();
  
  return (
    <div className={`min-h-screen flex flex-col ${isEditMode ? 'mr-64' : ''}`}>
      <BonusBanner />
      <Navbar />
      <main className="flex-grow mt-[80px]">
        <div className="mx-auto">
          {children || <Outlet />}
        </div>
      </main>
      <Footer />
      <CMSSidebar />
      <CMSToggle />
    </div>
  );
}

export function Layout({ children }: LayoutProps) {
  return (
    <CMSProvider>
      <LayoutContent>{children}</LayoutContent>
    </CMSProvider>
  );
}
