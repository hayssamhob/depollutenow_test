import React, { useEffect, useRef, useState } from 'react';
import { useCMS } from '@/contexts/cms-context';
import { Edit2, Save, X, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { useSectionContent } from '@/hooks/use-section-content';
import { toast } from 'sonner';
import { EditableContentProps } from '@/types/cms';
import { cn } from '@/lib/utils';

export function EditableContent({
  id,
  title,
  content: initialContent,
  className,
  children,
  onSave,
  pageId
}: EditableContentProps) {
  const { isEditMode, canEdit } = useCMS();
  const contentRef = useRef<HTMLDivElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [localContent, setLocalContent] = useState(initialContent || '');
  
  const {
    content,
    setContent,
    saveContent,
    isLoading,
    error
  } = useSectionContent({
    sectionId: id,
    pageId,
    initialContent: initialContent || (typeof children === 'string' ? children : '')
  });

  // Update local content when external content changes
  useEffect(() => {
    setLocalContent(content || initialContent || '');
  }, [content, initialContent]);

  const handleSave = async () => {
    if (!contentRef.current || !canEdit) return;
    
    try {
      const newContent = contentRef.current.innerHTML;
      if (onSave) {
        await onSave(newContent);
      } else {
        await saveContent(newContent);
      }
      setLocalContent(newContent);
      setIsEditing(false);
      toast.success('Content saved successfully');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to save content');
      }
      console.error('Save error:', error);
    }
  };

  const handleCancel = () => {
    if (contentRef.current) {
      contentRef.current.innerHTML = localContent;
    }
    setIsEditing(false);
  };

  const startEditing = () => {
    if (!canEdit) {
      toast.error('You do not have permission to edit content');
      return;
    }
    setIsEditing(true);
  };

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    if (!target) return;
    
    // Don't update content immediately to preserve cursor position
    requestAnimationFrame(() => {
      setContent(target.innerHTML);
    });
  };

  if (!isEditMode) {
    return (
      <div 
        className={className}
        dangerouslySetInnerHTML={{ __html: localContent }}
      />
    );
  }

  return (
    <div className="group relative" data-section-id={id} data-section-title={title}>
      {!isEditing ? (
        <div 
          className={cn(
            className,
            'cursor-pointer hover:ring-2 hover:ring-blue-500/50 rounded transition-all duration-200'
          )}
          onClick={startEditing}
          dangerouslySetInnerHTML={{ __html: localContent }}
        />
      ) : (
        <>
          <div className="absolute -left-12 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex flex-col gap-2">
              {!isLoading ? (
                <>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleSave}
                    className="p-2 text-green-600 hover:text-green-700"
                    disabled={isLoading}
                  >
                    <Save className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCancel}
                    className="p-2 text-red-600 hover:text-red-700"
                    disabled={isLoading}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <div className="p-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              )}
            </div>
          </div>
          
          <div
            ref={contentRef}
            contentEditable={!isLoading}
            suppressContentEditableWarning={true}
            className={cn(
              className,
              'outline-none ring-2 ring-blue-500 rounded transition-all duration-200'
            )}
            onInput={handleInput}
            dangerouslySetInnerHTML={{ __html: localContent }}
          />
        </>
      )}

      {error && (
        <div className="mt-2 text-sm text-red-600">
          {error}
        </div>
      )}
    </div>
  );
}
