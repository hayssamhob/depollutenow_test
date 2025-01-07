import React from 'react';
import { Save, X } from 'lucide-react';
import { Button } from '../ui/button';
import { useCMS } from '@/contexts/cms-context';
import { motion, AnimatePresence } from 'framer-motion';

export function CMSSaveButton() {
  const { 
    isEditMode, 
    hasUnsavedChanges, 
    saveChanges, 
    discardChanges 
  } = useCMS();

  if (!isEditMode) return null;

  return (
    <AnimatePresence>
      {hasUnsavedChanges && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 right-6 flex gap-2 z-50"
        >
          <Button
            size="lg"
            variant="outline"
            className="bg-white hover:bg-gray-100 text-gray-900"
            onClick={discardChanges}
          >
            <X className="mr-2 h-4 w-4" />
            Discard
          </Button>
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={saveChanges}
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
