'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

  const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

export function FloatingLanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];
  const otherLanguages = languages.filter(l => l.code !== currentLanguage.code);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
    setIsVisible(false);
  };

  // Toggle visibility with keyboard shortcut (Ctrl+Shift+L / Cmd+Shift+L)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setIsVisible(!isVisible);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isVisible && !target.closest('.language-switcher-container')) {
        setIsVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isVisible]);

  const handleMouseEnter = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    openTimer.current = window.setTimeout(() => setIsVisible(true), 120);
  };

  const handleMouseLeave = () => {
    if (openTimer.current) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    closeTimer.current = window.setTimeout(() => setIsVisible(false), 180);
  };

  return (
    <div
      className="fixed top-4 right-4 z-50 language-switcher-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        {isVisible && (
          <div className="absolute top-full right-0 mt-2 w-56 rounded-xl shadow-xl overflow-hidden border border-blue-100/40 backdrop-blur bg-white/95 dark:bg-slate-900/90 dark:border-slate-700/60">
            <div className="p-3 border-b border-gray-200/60 dark:border-slate-700/60">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {i18n.t('language.select')}
              </p>
            </div>
            <div className="py-1">
              {otherLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => changeLanguage(language.code)}
                  className={cn(
                    'w-full text-left px-4 py-2 text-sm flex items-center gap-3',
                    'hover:bg-blue-50/40 dark:hover:bg-blue-900/40',
                    currentLanguage.code === language.code
                      ? 'bg-blue-50/60 dark:bg-blue-900/40'
                      : 'bg-transparent',
                    'text-slate-900 dark:text-white transition-colors duration-200'
                  )}
                >
                  <span className="text-lg">{language.flag}</span>
                  <span className="text-slate-900 dark:text-white">{language.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <Button
          onClick={() => setIsVisible(!isVisible)}
          variant="primary"
          size="sm"
          className={cn(
            'h-12 rounded-full shadow-lg transition-all duration-300',
            'bg-blue-600 hover:bg-blue-700 text-white',
            'flex items-center justify-center gap-2 px-4',
            'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
            isVisible ? 'rotate-180' : 'rotate-0'
          )}
          aria-label="Change language"
        >
          <span className="text-lg leading-none">
            {currentLanguage.flag}
          </span>
          <span className="text-sm font-medium">
            {currentLanguage.name}
          </span>
        </Button>
      </div>
    </div>
  );
}
