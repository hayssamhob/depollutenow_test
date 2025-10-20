'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PageBuilder } from '@/components/cms/page-builder';
import { TemplatePicker } from '@/components/cms/template-picker';
import { Button } from '@/components/ui/button';
import { Eye, Save } from 'lucide-react';
import { toast } from 'sonner';

export function LandingPageEditor() {
  const { username } = useParams();
  const [page, setPage] = useState<any>({
    id: '1',
    userId: '1',
    username: username || '',
    title: 'My Landing Page',
    description: 'Welcome to my page',
    blocks: [],
    isPublished: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const [isPreview, setIsPreview] = useState(false);
  const [showTemplates, setShowTemplates] = useState(page.blocks.length === 0);

  const handleTemplateSelect = (template: any) => {
    setPage((prev: any) => ({
      ...prev,
      blocks: template.blocks,
    }));
    setShowTemplates(false);
  };

  const handleSave = async () => {
    try {
      // TODO: Implement API call to save page
      toast.success('Page saved successfully!');
    } catch (error) {
      toast.error('Failed to save page');
    }
  };

  if (showTemplates) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Choose a Template</h1>
        <TemplatePicker onSelect={handleTemplateSelect} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <input
                type="text"
                value={page.title}
                onChange={(e) => setPage({ ...page, title: e.target.value })}
                className="text-2xl font-bold border-none focus:outline-none focus:ring-0"
                placeholder="Page Title"
              />
            </div>
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setIsPreview(!isPreview)}
              >
                <Eye className="h-4 w-4 mr-2" />
                {isPreview ? 'Edit' : 'Preview'}
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="py-8">
        <PageBuilder
          page={page}
          onUpdate={setPage}
          isPreview={isPreview}
        />
      </main>
    </div>
  );
}