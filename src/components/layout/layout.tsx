import { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './navbar';
import Footer from './footer';
import { BonusBanner } from '../shared/bonus-banner';

interface LayoutProps {
  children?: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <BonusBanner />
      <Navbar />
      <main className="mt-[80px]">
        <div className="mx-auto">
          {children || <Outlet />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
