'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/components/auth/auth-provider';
import { TranslationProvider } from '@/components/i18n/translation-provider';
import { Toaster } from 'sonner';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <TranslationProvider>
      <AuthProvider>
        {children}
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </TranslationProvider>
  );
}
