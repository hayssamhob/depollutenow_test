import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useCMS } from '../../contexts/CMSContext';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

interface EditableSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  pageId?: string;
}

export function EditableSection({ id, children, className = '', pageId = 'opportunity' }: EditableSectionProps) {
  const { state, toggleSectionVisibility } = useCMS();
  const isEditMode = state.isEditMode;
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    position: 'relative' as const,
  };

  const section = pageId && state.pages[pageId]?.sections.find(s => s.id === id);
  const isVisible = section?.isVisible ?? true;

  if (!isEditMode) {
    return isVisible ? <div className={className}>{children}</div> : null;
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${className} relative group ${!isVisible ? 'opacity-50' : ''}`}
      {...attributes}
    >
      <div className="absolute -top-2 left-0 w-full h-8 bg-blue-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-between px-4">
        <div
          {...listeners}
          className="cursor-move text-xs text-blue-600"
        >
          Drag to reorder
        </div>
        <button
          onClick={() => toggleSectionVisibility(pageId, id)}
          className="p-1 rounded hover:bg-blue-100"
        >
          {isVisible ? (
            <EyeIcon className="h-4 w-4 text-blue-600" />
          ) : (
            <EyeOffIcon className="h-4 w-4 text-blue-600" />
          )}
        </button>
      </div>
      {children}
    </div>
  );
}
