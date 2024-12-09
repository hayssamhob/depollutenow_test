import { useForm } from 'react-hook-form';
import { BlockWrapper } from './block-wrapper';
import { Button } from '@/components/ui/button';

interface ImageBlockProps {
  block: any;
  onUpdate: (block: any) => void;
  onDelete: () => void;
  preview?: boolean;
}

export function ImageBlock({ block, onUpdate, onDelete, preview }: ImageBlockProps) {
  const { register, watch } = useForm({
    defaultValues: {
      url: block.content.url || '',
      alt: block.content.alt || '',
    },
  });

  const url = watch('url');
  const alt = watch('alt');

  if (preview) {
    return (
      <img
        src={block.content.url}
        alt={block.content.alt}
        className="w-full h-auto rounded-lg"
      />
    );
  }

  return (
    <BlockWrapper id={block.id} onDelete={onDelete}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Image URL</label>
          <input
            type="url"
            {...register('url', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    url: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Alt Text</label>
          <input
            type="text"
            {...register('alt', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    alt: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            placeholder="Image description"
          />
        </div>
        {url && (
          <div className="mt-4">
            <img
              src={url}
              alt={alt}
              className="max-w-full h-auto rounded-lg"
            />
          </div>
        )}
      </div>
    </BlockWrapper>
  );
}