import { useForm } from 'react-hook-form';
import { BlockWrapper } from './block-wrapper';

interface HeroBlockProps {
  block: any;
  onUpdate: (block: any) => void;
  onDelete: () => void;
  preview?: boolean;
}

export function HeroBlock({ block, onUpdate, onDelete, preview }: HeroBlockProps) {
  const { register, watch } = useForm({
    defaultValues: {
      title: block.content.title || '',
      subtitle: block.content.subtitle || '',
      image: block.content.image || '',
    },
  });

  const image = watch('image');

  if (preview) {
    return (
      <div className="relative h-[600px] overflow-hidden rounded-lg">
        <img
          src={block.content.image}
          alt={block.content.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
          <h1 className="text-5xl font-bold text-center mb-4">{block.content.title}</h1>
          <p className="text-xl text-center max-w-2xl">{block.content.subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <BlockWrapper id={block.id} onDelete={onDelete}>
      <div className="space-y-4">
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
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Subtitle</label>
          <input
            type="text"
            {...register('subtitle', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    subtitle: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Background Image URL</label>
          <input
            type="url"
            {...register('image', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    image: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
          />
        </div>
        {image && (
          <div className="relative h-[400px] overflow-hidden rounded-lg mt-4">
            <img
              src={image}
              alt="Hero preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
              <h1 className="text-4xl font-bold text-center mb-4">{watch('title')}</h1>
              <p className="text-xl text-center max-w-2xl">{watch('subtitle')}</p>
            </div>
          </div>
        )}
      </div>
    </BlockWrapper>
  );
}