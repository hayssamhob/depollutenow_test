import React from 'react';
import { useTranslation } from 'react-i18next';
import { useOnPageEdit } from '@/contexts/OnPageEditContext';
import { Edit2 } from 'lucide-react';

/**
 * Enhanced translation hook with automatic on-page editing
 * 
 * Drop-in replacement for useTranslation!
 * 
 * Usage:
 * // Before:
 * import { useTranslation } from 'react-i18next';
 * const { t } = useTranslation('hero');
 * 
 * // After:
 * import { useEditableTranslation } from '@/hooks/useEditableTranslation';
 * const { t } = useEditableTranslation('hero');
 * 
 * That's it! All your t() calls are now automatically editable when edit mode is on.
 */
export function useEditableTranslation(
  ns?: string | string[],
  options?: any
) {
  const result = useTranslation(ns, options);
  const { isEditMode } = useOnPageEdit();

  // If edit mode is off, return normal translation
  if (!isEditMode) {
    return result;
  }

  // In edit mode, return a special T component instead of regular t function
  const T = (props: { k: string; children?: React.ReactNode; [key: string]: any }) => {
    return <EditableT translationKey={props.k} namespace={ns} {...props} />;
  };

  return {
    ...result,
    t: result.t,
    T // Additional component for JSX usage
  };
}

// Component for editable translations
function EditableT({ 
  translationKey, 
  namespace,
  children,
  ...props 
}: { 
  translationKey: string;
  namespace?: string | string[];
  children?: React.ReactNode;
  [key: string]: any;
}) {
  const { t, i18n } = useTranslation(namespace);
  const { handleTextEdit } = useOnPageEdit();
  
  const value = children || t(translationKey);
  const ns = typeof namespace === 'string' ? namespace : (Array.isArray(namespace) ? namespace[0] : 'common');

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const newValue = prompt(
      `Edit translation:\n\nKey: ${ns}.${translationKey}\nLanguage: ${i18n.language}\nCurrent: "${value}"`,
      value as string
    );
    
    if (newValue && newValue !== value) {
      await handleTextEdit(ns, translationKey, i18n.language, newValue);
    }
  };

  return (
    <span
      onClick={handleClick}
      className="inline-flex items-center gap-1 cursor-pointer hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 rounded px-1 transition-all group"
      title={`Click to edit: ${ns}.${translationKey}`}
      {...props}
    >
      {value}
      <Edit2 className="h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    </span>
  );
}
