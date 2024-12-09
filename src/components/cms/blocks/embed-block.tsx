import { useForm } from 'react-hook-form';
import { BlockWrapper } from './block-wrapper';

interface EmbedBlockProps {
  block: any;
  onUpdate: (block: any) => void;
  onDelete: () => void;
  preview?: boolean;
}

export function EmbedBlock({ block, onUpdate, onDelete, preview }: EmbedBlockProps) {
  const { register, watch } = useForm({
    defaultValues: {
      code: block.content.code || '',
      height: block.content.height || '400',
    },
  });

  const code = watch('code');
  const height = watch('height');

  if (preview) {
    return (
      <div
        style={{ height: `${height}px` }}
        dangerouslySetInnerHTML={{ __html: block.content.code }}
        className="w-full"
      />
    );
  }

  return (
    <BlockWrapper id={block.id} onDelete={onDelete}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Embed Code</label>
          <textarea
            {...register('code', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    code: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            rows={4}
            placeholder="<iframe> or other embed code"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Height (px)</label>
          <input
            type="number"
            {...register('height', {
              onChange: (e) => {
                onUpdate({
                  ...block,
                  content: {
                    ...block.content,
                    height: e.target.value,
                  },
                });
              },
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
          />
        </div>
        {code && (
          <div
            style={{ height: `${height}px` }}
            dangerouslySetInnerHTML={{ __html: code }}
            className="w-full mt-4"
          />
        )}
      </div>
    </BlockWrapper>
  );
}