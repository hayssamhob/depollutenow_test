import React, { createContext, useContext, useState, ReactNode } from 'react';

interface OnPageEditContextType {
  isEditMode: boolean;
  setEditMode: (enabled: boolean) => void;
  handleTextEdit: (namespace: string, key: string, lang: string, value: string) => Promise<void>;
}

const OnPageEditContext = createContext<OnPageEditContextType | undefined>(undefined);

export function OnPageEditProvider({ children }: { children: ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);

  const setEditMode = (enabled: boolean) => {
    setIsEditMode(enabled);
    if (enabled) {
      document.body.classList.add('on-page-edit-mode');
    } else {
      document.body.classList.remove('on-page-edit-mode');
    }
  };

  const handleTextEdit = async (namespace: string, key: string, lang: string, value: string) => {
    try {
      // Update local JSON
      const response = await fetch('/api/translations/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ namespace, key, lang, value })
      });

      if (!response.ok) {
        throw new Error('Failed to update translation');
      }

      // Sync to Sanity
      await fetch('/api/translations/sync-to-sanity', { method: 'POST' });

      // Trigger i18n reload
      window.location.reload();
    } catch (error) {
      console.error('Error updating translation:', error);
      alert('Failed to update translation. Please try again.');
    }
  };

  return (
    <OnPageEditContext.Provider value={{ isEditMode, setEditMode, handleTextEdit }}>
      {children}
    </OnPageEditContext.Provider>
  );
}

export function useOnPageEdit() {
  const context = useContext(OnPageEditContext);
  if (!context) {
    throw new Error('useOnPageEdit must be used within OnPageEditProvider');
  }
  return context;
}
