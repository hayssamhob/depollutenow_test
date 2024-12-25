import React from 'react';
import { useCMS } from '../../contexts/CMSContext';
import { useAuth } from '../auth/auth-provider';
import { Loader2 } from 'lucide-react';

export function AdminToggle() {
  const { state, toggleEditMode, saveChanges } = useCMS();
  const { isAdmin } = useAuth();
  const [isSaving, setIsSaving] = React.useState(false);

  // Don't render anything if user is not admin
  if (!isAdmin) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveChanges();
    } catch (error) {
      console.error('Failed to save changes:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 flex gap-2 z-50">
      <button
        onClick={toggleEditMode}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          state.isEditMode
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        {state.isEditMode ? 'Exit Edit Mode' : 'Edit Mode'}
      </button>
      {state.isEditMode && (
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isSaving
              ? 'bg-green-400 text-white cursor-not-allowed'
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {isSaving ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </span>
          ) : (
            'Save Changes'
          )}
        </button>
      )}
    </div>
  );
}
