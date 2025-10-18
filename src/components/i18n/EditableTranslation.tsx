import React, { useState, useRef, useEffect } from 'react';
import { useOnPageEdit } from '@/contexts/OnPageEditContext';
import { useTranslation } from 'react-i18next';
import { Edit2, Check, X } from 'lucide-react';

interface EditableTranslationProps {
  translationKey: string;
  namespace?: string;
  defaultValue?: string;
  children?: string;
}

export function EditableTranslation({ 
  translationKey, 
  namespace = 'common',
  defaultValue = '',
  children 
}: EditableTranslationProps) {
  const { isEditMode, handleTextEdit } = useOnPageEdit();
  const { t, i18n } = useTranslation(namespace);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const currentValue = children || t(translationKey, { defaultValue });
  const currentLang = i18n.language;

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (!isEditMode) return;
    setEditValue(currentValue);
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (editValue.trim() === '') {
      alert('Translation cannot be empty');
      return;
    }

    await handleTextEdit(namespace, translationKey, currentLang, editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (!isEditMode) {
    return <>{currentValue}</>;
  }

  if (isEditing) {
    return (
      <span className="inline-flex items-center gap-2 bg-blue-100 border-2 border-blue-500 rounded px-3 py-2 shadow-lg">
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-white border-2 border-blue-400 rounded px-3 py-2 text-base font-medium text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
          style={{ minWidth: '300px', color: '#111827' }}
        />
        <button
          onClick={handleSave}
          className="p-2 text-white bg-green-600 hover:bg-green-700 rounded transition-colors shadow-md"
          title="Save (Enter)"
        >
          <Check className="h-5 w-5" />
        </button>
        <button
          onClick={handleCancel}
          className="p-2 text-white bg-red-600 hover:bg-red-700 rounded transition-colors shadow-md"
          title="Cancel (Esc)"
        >
          <X className="h-5 w-5" />
        </button>
      </span>
    );
  }

  return (
    <span
      onClick={(e) => {
        e.stopPropagation(); // Prevent button click when editing
        handleClick();
      }}
      className="inline-flex items-center gap-1 cursor-pointer hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 rounded px-1 transition-all group"
      title="Click to edit"
    >
      {currentValue}
      <Edit2 className="h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    </span>
  );
}
