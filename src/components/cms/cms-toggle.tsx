import { useCMS } from '@/contexts/cms-context';
import { Pencil } from 'lucide-react';

export function CMSToggle() {
  const { isEditMode, toggleEditMode, canEdit } = useCMS();

  if (!canEdit) return null;

  return (
    <button
      onClick={toggleEditMode}
      className={`fixed bottom-4 right-4 p-3 rounded-full shadow-lg transition-all transform hover:scale-110 z-50 ${
        isEditMode 
          ? 'bg-green-500 hover:bg-green-600' 
          : 'bg-gray-500 hover:bg-gray-600'
      }`}
      title={isEditMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
    >
      <Pencil className="h-5 w-5 text-white" />
    </button>
  );
}
