import React from 'react';
import { useOnPageEdit } from '@/contexts/OnPageEditContext';
import { useTranslation } from 'react-i18next';
import { Edit2 } from 'lucide-react';

/**
 * EditableText - Automatically injected by Vite plugin
 * 
 * This component wraps ALL t() translation calls automatically.
 * You never need to use it directly - the build system handles it!
 * 
 * When edit mode is OFF: Returns plain text (zero overhead)
 * When edit mode is ON: Makes text clickable and editable
 */
interface EditableTextProps {
  ns: string;  // namespace
  k: string;   // translation key
  children: React.ReactNode;
}

export function EditableText({ ns, k, children }: EditableTextProps) {
  const { isEditMode, handleTextEdit } = useOnPageEdit();
  const { i18n } = useTranslation();

  // If edit mode is off, just return the children (no wrapper, no overhead)
  if (!isEditMode) {
    return <>{children}</>;
  }

  // In edit mode, make it clickable and editable
  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const currentValue = typeof children === 'string' ? children : String(children);
    const newValue = prompt(
      `✏️ Edit Translation\n\nNamespace: ${ns}\nKey: ${k}\nLanguage: ${i18n.language}\n\nCurrent value:`,
      currentValue
    );
    
    if (newValue && newValue !== currentValue) {
      await handleTextEdit(ns, k, i18n.language, newValue);
    }
  };

  return (
    <span
      onClick={handleClick}
      className="inline-flex items-center gap-1 cursor-pointer hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 rounded px-1 transition-all group"
      title={`Click to edit: ${ns}.${k}`}
      style={{ display: 'inline-flex', alignItems: 'center' }}
    >
      {children}
      <Edit2 className="h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
    </span>
  );
}
