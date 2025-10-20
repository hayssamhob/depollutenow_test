'use client';

import { ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';

interface TranslationProviderProps {
  children: ReactNode;
}

export function TranslationProvider({ children }: TranslationProviderProps) {
  useEffect(() => {
    // Set initial direction and language
    document.documentElement.dir = i18n.dir();
    document.documentElement.lang = i18n.language;

    // Listen for language changes
    const handleLanguageChange = (lng: string) => {
      document.documentElement.dir = i18n.dir();
      document.documentElement.lang = lng;
      document.documentElement.classList.toggle('rtl', i18n.dir() === 'rtl');
    };

    i18n.on('languageChanged', handleLanguageChange);
    
    // Set initial RTL class if needed
    document.documentElement.classList.toggle('rtl', i18n.dir() === 'rtl');

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
}