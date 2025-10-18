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
      <span className="inline-flex items-center gap-2 bg-blue-50 border-2 border-blue-300 rounded px-2 py-1">
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-white border border-blue-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          style={{ minWidth: '200px' }}
        />
        <button
          onClick={handleSave}
          className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
          title="Save (Enter)"
        >
          <Check className="h-4 w-4" />
        </button>
        <button
          onClick={handleCancel}
          className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
          title="Cancel (Esc)"
        >
          <X className="h-4 w-4" />
        </button>
      </span>
    );
  }

  return (
    <span
      onClick={handleClick}
      className="inline-flex items-center gap-1 cursor-pointer hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 rounded px-1 transition-all group"
      title="Click to edit"
    >
      {currentValue}
      <Edit2 className="h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    </span>
  );
}
