import React, { createContext, useContext, useState, useCallback } from 'react';
import { useUser } from '@/lib/context/user-context';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { toast } from 'sonner';

interface PageSection {
  id: string;
  title: string;
  content: string;
  order: number;
  parentId?: string;
}

interface CMSContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  canEdit: boolean;
  isDragging: boolean;
  setIsDragging: (dragging: boolean) => void;
  hasUnsavedChanges: boolean;
  pendingChanges: Map<string, string>;
  updateContent: (sectionId: string, content: string) => void;
  saveChanges: () => Promise<void>;
  discardChanges: () => void;
  reorderSections: (pageId: string, sections: PageSection[]) => Promise<void>;
}

const CMSContext = createContext<CMSContextType>({
  isEditMode: false,
  toggleEditMode: () => {},
  canEdit: false,
  isDragging: false,
  setIsDragging: () => {},
  hasUnsavedChanges: false,
  pendingChanges: new Map(),
  updateContent: () => {},
  saveChanges: async () => {},
  discardChanges: () => {},
  reorderSections: async () => {},
});

export function CMSProvider({ children }: { children: React.ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingChanges, setPendingChanges] = useState<Map<string, string>>(new Map());
  const { hasPermission } = useUser();
  const canEdit = hasPermission('cms.full');

  const toggleEditMode = useCallback(() => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content.');
      return;
    }

    if (pendingChanges.size > 0) {
      const confirmExit = window.confirm('You have unsaved changes. Do you want to discard them?');
      if (!confirmExit) return;
      setPendingChanges(new Map());
    }
    setIsEditMode(prev => !prev);
  }, [pendingChanges, canEdit]);

  const updateContent = useCallback((sectionId: string, content: string) => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content.');
      return;
    }
    setPendingChanges(prev => new Map(prev).set(sectionId, content));
  }, [canEdit]);

  const saveChanges = useCallback(async () => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content.');
      return;
    }

    try {
      const batch = [];
      for (const [sectionId, content] of pendingChanges.entries()) {
        const sectionRef = doc(db, 'sections', sectionId);
        batch.push(updateDoc(sectionRef, {
          content,
          updatedAt: new Date().toISOString()
        }));
      }
      
      await Promise.all(batch);
      setPendingChanges(new Map());
      toast.success('Changes saved successfully');
    } catch (error) {
      console.error('Error saving changes:', error);
      toast.error('Failed to save changes');
    }
  }, [pendingChanges, canEdit]);

  const discardChanges = useCallback(() => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content.');
      return;
    }
    setPendingChanges(new Map());
    toast.info('Changes discarded');
  }, [canEdit]);

  const reorderSections = useCallback(async (pageId: string, sections: PageSection[]) => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content.');
      return;
    }

    try {
      const pageRef = doc(db, 'pages', pageId);
      const pageDoc = await getDoc(pageRef);
      
      if (!pageDoc.exists()) {
        throw new Error('Page not found');
      }

      await updateDoc(pageRef, {
        sections: sections.map((section, index) => ({
          ...section,
          order: index
        })),
        updatedAt: new Date().toISOString()
      });

      toast.success('Section order updated');
    } catch (error) {
      console.error('Error reordering sections:', error);
      toast.error('Failed to update section order');
    }
  }, [canEdit]);

  return (
    <CMSContext.Provider value={{ 
      isEditMode, 
      toggleEditMode,
      canEdit,
      isDragging,
      setIsDragging,
      hasUnsavedChanges: pendingChanges.size > 0,
      pendingChanges,
      updateContent,
      saveChanges,
      discardChanges,
      reorderSections
    }}>
      {children}
    </CMSContext.Provider>
  );
}

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
