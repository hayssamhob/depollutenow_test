import { useEffect, useRef } from 'react';
import { useCMS } from '@/contexts/cms-context';
import { Edit2, Save, X, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { useSectionContent } from '@/hooks/use-section-content';
import { toast } from 'sonner';

interface EditableSectionProps {
  id: string;
  title: string;
  level?: number;
  children: React.ReactNode;
}

export function EditableSection({ 
  id, 
  title,
  level = 0,
  children,
}: EditableSectionProps) {
  const { isEditMode } = useCMS();
  const contentRef = useRef<HTMLDivElement>(null);
  const initialContent = typeof children === 'string' ? children : '';
  
  const {
    content,
    setContent,
    saveContent,
    isLoading,
    error
  } = useSectionContent({
    sectionId: id,
    initialContent
  });

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.innerHTML = content;
    }
  }, [content]);

  const handleEdit = () => {
    if (contentRef.current) {
      setContent(contentRef.current.innerHTML);
    }
  };

  const handleSave = async () => {
    if (!contentRef.current) return;
    
    try {
      await saveContent(contentRef.current.innerHTML);
      toast.success('Content saved successfully');
    } catch (error) {
      toast.error('Failed to save content');
      console.error('Save error:', error);
    }
  };

  const handleCancel = () => {
    if (contentRef.current) {
      contentRef.current.innerHTML = content;
    }
  };

  return (
    <section
      id={id}
      data-section-id={id}
      data-section-title={title}
      data-section-level={level}
      className="relative group"
    >
      {isEditMode && (
        <div className="absolute -left-12 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex flex-col gap-2">
            {!isLoading ? (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleEdit}
                  className="p-2"
                  disabled={isLoading}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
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
      )}
      
      <div
        ref={contentRef}
        contentEditable={isEditMode && !isLoading}
        suppressContentEditableWarning={true}
        className={`outline-none ${isEditMode ? 'ring-2 ring-blue-500 rounded p-2' : ''}`}
        onInput={(e) => setContent(e.currentTarget.innerHTML)}
      >
        {children}
      </div>

      {error && (
        <div className="mt-2 text-sm text-red-600">
          {error}
        </div>
      )}
    </section>
  );
}
