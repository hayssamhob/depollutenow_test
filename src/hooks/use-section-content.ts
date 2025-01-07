import { useState, useCallback, useEffect } from 'react';
import { useCMS } from '@/contexts/cms-context';
import { toast } from 'sonner';
import { StackbitContentAdapter } from '@/lib/cms/stackbit-content-adapter';

interface UseSectionContentProps {
  sectionId: string;
  pageId: string;
  initialContent: string;
}

interface UseSectionContentResult {
  content: string;
  setContent: (content: string) => void;
  saveContent: (content: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useSectionContent({
  sectionId,
  pageId,
  initialContent
}: UseSectionContentProps): UseSectionContentResult {
  const [content, setContent] = useState(initialContent);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { updateContent } = useCMS();
  const contentAdapter = StackbitContentAdapter.getInstance();

  // Load initial content
  useEffect(() => {
    const loadContent = async () => {
      try {
        const loadedContent = await contentAdapter.loadContent(pageId, sectionId);
        if (loadedContent !== null) {
          setContent(loadedContent);
          updateContent(sectionId, loadedContent);
        }
      } catch (error) {
        console.error('Error loading content:', error);
        toast.error('Failed to load content');
      }
    };

    loadContent();
  }, [pageId, sectionId, contentAdapter, updateContent]);

  const saveContent = useCallback(async (newContent: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await contentAdapter.saveContent(pageId, sectionId, newContent);
      
      // Update local state
      updateContent(sectionId, newContent);
      setContent(newContent);
      
      toast.success('Content saved successfully');
    } catch (error) {
      console.error('Error saving content:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to save content';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [sectionId, pageId, updateContent, contentAdapter]);

  return {
    content,
    setContent,
    saveContent,
    isLoading,
    error
  };
}
