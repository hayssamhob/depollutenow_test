import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Depollute Now - Fight Pollution Together',
  description: 'Join the global movement to combat pollution and create a sustainable future',
  keywords: ['pollution', 'environment', 'sustainability', 'climate change', 'community'],
  authors: [{ name: 'Depollute Now' }],
  openGraph: {
    title: 'Depollute Now',
    description: 'Join the global movement to combat pollution',
    type: 'website',
    locale: 'en_US',
    siteName: 'Depollute Now',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Depollute Now',
    description: 'Join the global movement to combat pollution',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
