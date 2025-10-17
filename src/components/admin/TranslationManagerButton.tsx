import React, { useState } from 'react';
import { Globe, Settings } from 'lucide-react';
import { TranslationManager } from './TranslationManager';

export function TranslationManagerButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  if (import.meta.env.PROD && !import.meta.env.VITE_ENABLE_TRANSLATION_UI) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
        title="Open Translation Manager"
      >
        <div className="relative">
          <Globe className="h-6 w-6" />
          <Settings className="h-3 w-3 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </button>

      {isOpen && (
        <TranslationManager onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
