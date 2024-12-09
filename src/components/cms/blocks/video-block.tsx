import { useForm } from 'react-hook-form';
import { BlockWrapper } from './block-wrapper';

interface VideoBlockProps {
  block: any;
  onUpdate: (block: any) => void;
  onDelete: () => void;
  preview?: boolean;
}

export function VideoBlock({ block, onUpdate, onDelete, preview }: VideoBlockProps) {
  const { register, watch } = useForm({
    defaultValues: {
      url: block.content.url || '',
      title: block.content.title || '',
    },
  });

  const url = watch('url');

  const getVideoEmbedUrl = (url: string) => {
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(youtubeRegex);
    
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    
    return url;
  };

  if (preview) {
    return (
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src={getVideoEmbedUrl(block.content.url)}
          title={block.content.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
        />
      </div>
    );
  }

  return (
    <BlockWrapper id={block.id} onDelete={onDelete}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Video URL</label>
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
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            {...register('title', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    title: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            placeholder="Video title"
          />
        </div>
        {url && (
          <div className="aspect-w-16 aspect-h-9 mt-4">
            <iframe
              src={getVideoEmbedUrl(url)}
              title={watch('title')}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            />
          </div>
        )}
      </div>
    </BlockWrapper>
  );
}